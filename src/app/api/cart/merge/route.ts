import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { requireApiRole } from "@/lib/auth";
import { loadDbCartItems } from "@/lib/cart-db";

const mergeSchema = z.object({
  items: z.array(
    z.object({
      variantId: z.string().min(1),
      quantity: z.number().int().min(1).max(999),
    })
  ),
});

export async function POST(request: Request) {
  const auth = await requireApiRole("CUSTOMER");
  if ("error" in auth) return auth.error;

  try {
    const raw = await request.json();
    const parsed = mergeSchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid merge payload." }, { status: 400 });
    }

    if (parsed.data.items.length > 0) {
      const validVariants = await prisma.productVariant.findMany({
        where: { id: { in: parsed.data.items.map((i) => i.variantId) } },
        select: { id: true },
      });
      const validSet = new Set(validVariants.map((v) => v.id));

      for (const guestItem of parsed.data.items) {
        if (!validSet.has(guestItem.variantId)) continue;

        const existing = await prisma.userCartItem.findUnique({
          where: {
            userId_variantId: {
              userId: auth.user.id,
              variantId: guestItem.variantId,
            },
          },
        });

        if (existing) {
          await prisma.userCartItem.update({
            where: { id: existing.id },
            data: {
              quantity: Math.min(999, existing.quantity + guestItem.quantity),
            },
          });
        } else {
          await prisma.userCartItem.create({
            data: {
              userId: auth.user.id,
              variantId: guestItem.variantId,
              quantity: Math.min(999, guestItem.quantity),
            },
          });
        }
      }
    }

    const items = await loadDbCartItems(auth.user.id);
    return NextResponse.json({ items });
  } catch {
    return NextResponse.json({ error: "Unable to merge guest cart." }, { status: 400 });
  }
}
