import { prisma } from "@/lib/db";
import type { CartItem } from "@/types";

export async function loadDbCartItems(userId: string): Promise<CartItem[]> {
  const rows = await prisma.userCartItem.findMany({
    where: { userId },
    orderBy: { updatedAt: "asc" },
  });

  if (rows.length === 0) return [];

  const variants = await prisma.productVariant.findMany({
    where: { id: { in: rows.map((r) => r.variantId) } },
    include: {
      product: {
        include: { category: true },
      },
    },
  });

  const variantMap = new Map(variants.map((v) => [v.id, v]));
  const items: CartItem[] = [];

  for (const row of rows) {
    const v = variantMap.get(row.variantId);
    if (!v) continue;
    items.push({
      productId: v.productId,
      variantId: v.id,
      sku: v.sku,
      slug: v.product.slug,
      name: v.product.name,
      categoryId: v.product.categoryId,
      categoryName: v.product.category.name,
      image: v.product.image,
      demoPrice: v.demoPrice,
      unitLabel: v.unitLabel,
      selectedSize: v.sizeLabel,
      quantity: row.quantity,
    });
  }

  return items;
}
