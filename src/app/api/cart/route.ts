import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { requireApiRole } from "@/lib/auth";
import { loadDbCartItems } from "@/lib/cart-db";

const cartSyncSchema = z.object({
  items: z.array(
    z.object({
      variantId: z.string().min(1),
      quantity: z.number().int().min(1).max(999),
    })
  ),
});

export async function GET() {
  const auth = await requireApiRole("CUSTOMER");
  if ("error" in auth) return auth.error;

  const items = await loadDbCartItems(auth.user.id);
  return NextResponse.json({ items });
}

export async function PUT(request: Request) {
  const auth = await requireApiRole("CUSTOMER");
  if ("error" in auth) return auth.error;

  try {
    const raw = await request.json();
    const parsed = cartSyncSchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid cart items." }, { status: 400 });
    }

    const validVariants = await prisma.productVariant.findMany({
      where: { id: { in: parsed.data.items.map((i) => i.variantId) } },
      select: { id: true },
    });
    const validSet = new Set(validVariants.map((v) => v.id));

    await prisma.$transaction(async (tx) => {
      await tx.userCartItem.deleteMany({ where: { userId: auth.user.id } });
      for (const item of parsed.data.items) {
        if (!validSet.has(item.variantId)) continue;
        await tx.userCartItem.create({
          data: {
            userId: auth.user.id,
            variantId: item.variantId,
            quantity: item.quantity,
          },
        });
      }
    });

    const items = await loadDbCartItems(auth.user.id);
    return NextResponse.json({ items });
  } catch {
    return NextResponse.json({ error: "Unable to save cart." }, { status: 400 });
  }
}
