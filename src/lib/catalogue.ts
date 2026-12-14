import { ensureSeeded, prisma } from "@/lib/db";
import type { ProductCategory, ProductDTO, ProductSpecRow } from "@/types";

function parseSpecs(raw: string): ProductSpecRow[] {
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function getAllCategories(): Promise<ProductCategory[]> {
  await ensureSeeded();
  return prisma.category.findMany({
    orderBy: { sortOrder: "asc" },
  });
}

export async function getAllProducts(): Promise<ProductDTO[]> {
  await ensureSeeded();
  const rows = await prisma.product.findMany({
    include: {
      category: true,
      variants: {
        orderBy: { sortOrder: "asc" },
      },
    },
    orderBy: [{ featured: "desc" }, { name: "asc" }],
  });

  return rows.map((p) => ({
    id: p.id,
    slug: p.slug,
    name: p.name,
    categoryId: p.categoryId,
    categoryName: p.category.name,
    subBrand: p.subBrand,
    shortDescription: p.shortDescription,
    description: p.description,
    image: p.image,
    standardRef: p.standardRef,
    material: p.material,
    application: p.application,
    hsnCode: p.hsnCode,
    gstRate: p.gstRate,
    featured: p.featured,
    specs: parseSpecs(p.specsJson),
    variants: p.variants,
  }));
}

export async function getProductBySlugFromDb(slug: string): Promise<ProductDTO | null> {
  await ensureSeeded();
  const p = await prisma.product.findUnique({
    where: { slug },
    include: {
      category: true,
      variants: {
        orderBy: { sortOrder: "asc" },
      },
    },
  });
  if (!p) return null;

  return {
    id: p.id,
    slug: p.slug,
    name: p.name,
    categoryId: p.categoryId,
    categoryName: p.category.name,
    subBrand: p.subBrand,
    shortDescription: p.shortDescription,
    description: p.description,
    image: p.image,
    standardRef: p.standardRef,
    material: p.material,
    application: p.application,
    hsnCode: p.hsnCode,
    gstRate: p.gstRate,
    featured: p.featured,
    specs: parseSpecs(p.specsJson),
    variants: p.variants,
  };
}
