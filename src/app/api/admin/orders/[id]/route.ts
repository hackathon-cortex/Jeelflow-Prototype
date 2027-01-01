import { NextResponse } from "next/server";
import { ensureSeeded, prisma } from "@/lib/db";
import { requireApiRole } from "@/lib/auth";
import { orderStatusSchema } from "@/lib/auth-validation";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  await ensureSeeded();
  const auth = await requireApiRole("ADMIN");
  if ("error" in auth) return auth.error;

  try {
    const { id } = await context.params;
    const raw = await request.json();
    const parsed = orderStatusSchema.safeParse(raw);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid order status value." },
        { status: 400 }
      );
    }

    const updated = await prisma.order.update({
      where: { id },
      data: { status: parsed.data.status },
      include: {
        items: true,
        user: {
          select: { name: true, email: true, phone: true, customerId: true },
        },
      },
    });

    return NextResponse.json({ ok: true, order: updated });
  } catch {
    return NextResponse.json(
      { error: "Unable to update order status." },
      { status: 400 }
    );
  }
}
