import { PrismaClient } from "@prisma/client";
import {
  EXTRA_DEMO_CUSTOMERS,
  HERO_DEMO_CUSTOMERS,
  SEED_CATEGORIES,
  SEED_PRODUCTS,
  SEED_SCHEMES,
} from "./seed-data";

const PAYMENT_METHODS = ["upi", "net_banking", "credit_card", "debit_card"] as const;

function daysAgo(days: number): Date {
  const d = new Date();
  d.setDate(d.getDate() - days);
  return d;
}

function round2(n: number): number {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}

function buildOrderLineItems(
  targetTotal: number,
  variantPool: Array<{
    id: string;
    productId: string;
    sku: string;
    productName: string;
    categoryId: string;
    sizeLabel: string;
    demoPrice: number;
  }>,
  seedIdx: number
) {
  const targetSubtotal = round2(targetTotal / 1.18);
  const v1 = variantPool[seedIdx % variantPool.length];
  const v2 = variantPool[(seedIdx + 5) % variantPool.length];

  const sub1 = round2(targetSubtotal * 0.65);
  const qty1 = Math.max(1, Math.round(sub1 / v1.demoPrice));
  const unitPrice1 = round2(sub1 / qty1);
  const line1 = round2(unitPrice1 * qty1);

  const sub2 = round2(targetSubtotal - line1);
  const qty2 = Math.max(1, Math.round(sub2 / v2.demoPrice));
  const unitPrice2 = round2(sub2 / qty2);
  const line2 = round2(unitPrice2 * qty2);

  const subtotal = round2(line1 + line2);
  const gstAmount = round2(targetTotal - subtotal);

  return {
    subtotal,
    gstAmount,
    totalAmount: round2(subtotal + gstAmount),
    items: [
      {
        productId: v1.productId,
        variantId: v1.id,
        sku: v1.sku,
        productName: v1.productName,
        categoryId: v1.categoryId,
        sizeLabel: v1.sizeLabel,
        unitPrice: unitPrice1,
        quantity: qty1,
        lineTotal: line1,
      },
      {
        productId: v2.productId,
        variantId: v2.id,
        sku: v2.sku,
        productName: v2.productName,
        categoryId: v2.categoryId,
        sizeLabel: v2.sizeLabel,
        unitPrice: unitPrice2,
        quantity: qty2,
        lineTotal: line2,
      },
    ],
  };
}

export async function seedDatabase(prisma: PrismaClient) {
  const existingCount = await prisma.customer.count();
  if (existingCount > 0) {
    return;
  }

  for (const cat of SEED_CATEGORIES) {
    await prisma.category.create({ data: cat });
  }

  const variantPool: Array<{
    id: string;
    productId: string;
    sku: string;
    productName: string;
    categoryId: string;
    sizeLabel: string;
    demoPrice: number;
  }> = [];

  for (const prod of SEED_PRODUCTS) {
    const createdProduct = await prisma.product.create({
      data: {
        id: prod.id,
        slug: prod.slug,
        name: prod.name,
        categoryId: prod.categoryId,
        subBrand: prod.subBrand,
        shortDescription: prod.shortDescription,
        description: prod.description,
        image: prod.image,
        standardRef: prod.standardRef,
        material: prod.material,
        application: prod.application,
        hsnCode: prod.hsnCode,
        gstRate: prod.gstRate,
        featured: prod.featured,
        specsJson: JSON.stringify(prod.specs),
      },
    });

    for (let i = 0; i < prod.variants.length; i++) {
      const v = prod.variants[i];
      const createdVariant = await prisma.productVariant.create({
        data: {
          productId: createdProduct.id,
          sku: v.sku,
          sizeLabel: v.sizeLabel,
          pressureClass: v.pressureClass,
          unitLabel: v.unitLabel,
          demoPrice: v.demoPrice,
          stockQty: v.stockQty,
          bulkMinQty: v.bulkMinQty,
          bulkDiscountPct: v.bulkDiscountPct,
          sortOrder: i,
        },
      });
      variantPool.push({
        id: createdVariant.id,
        productId: createdProduct.id,
        sku: createdVariant.sku,
        productName: createdProduct.name,
        categoryId: createdProduct.categoryId,
        sizeLabel: createdVariant.sizeLabel,
        demoPrice: createdVariant.demoPrice,
      });
    }
  }

  for (const scheme of SEED_SCHEMES) {
    await prisma.scheme.create({ data: scheme });
  }

  const customerIdMap = new Map<string, string>();
  for (const c of HERO_DEMO_CUSTOMERS) {
    const created = await prisma.customer.create({ data: c });
    customerIdMap.set(c.customerCode, created.id);
  }

  let orderSeq = 1001;
  const createSeededOrder = async (
    customerId: string,
    addressInfo: {
      name: string;
      email: string;
      phone: string;
      companyName?: string;
      address: string;
      city: string;
      state: string;
      pinCode: string;
    },
    targetTotal: number,
    daysOld: number,
    poolIndex: number
  ) => {
    const num = orderSeq++;
    const built = buildOrderLineItems(targetTotal, variantPool, poolIndex);
    const createdAt = daysAgo(daysOld);
    const status = daysOld === 0 ? "CONFIRMED" : daysOld <= 5 ? "DISPATCHED" : "DELIVERED";

    await prisma.order.create({
      data: {
        orderNumber: `JF-ORD-2026-${num}`,
        customerId,
        status,
        paymentStatus: "PAID",
        paymentMethod: PAYMENT_METHODS[num % PAYMENT_METHODS.length],
        paymentId: `pay_demo_${num}a8f`,
        subtotal: built.subtotal,
        discountAmount: 0,
        gstAmount: built.gstAmount,
        shippingAmount: 0,
        totalAmount: built.totalAmount,
        shippingAddressJson: JSON.stringify(addressInfo),
        createdAt,
        items: {
          create: built.items,
        },
      },
    });
  };

  const retailHero = HERO_DEMO_CUSTOMERS[0];
  const retailHeroId = customerIdMap.get(retailHero.customerCode)!;
  const retailAmounts = [18500, 24000, 21500, 20500];
  const retailDays = [132, 95, 51, 14];
  for (let i = 0; i < retailAmounts.length; i++) {
    await createSeededOrder(
      retailHeroId,
      {
        name: retailHero.name,
        email: retailHero.email,
        phone: retailHero.phone,
        companyName: retailHero.companyName,
        address: retailHero.address,
        city: retailHero.city,
        state: retailHero.state,
        pinCode: retailHero.pinCode,
      },
      retailAmounts[i],
      retailDays[i],
      i * 3 + 12
    );
  }

  const dealerHero = HERO_DEMO_CUSTOMERS[1];
  const dealerHeroId = customerIdMap.get(dealerHero.customerCode)!;
  const dealerAmounts = [42000, 51000, 48000, 55000, 46000, 58000, 52000, 61000, 47000];
  const dealerDays = [165, 142, 118, 94, 72, 50, 31, 12, 0];
  for (let i = 0; i < dealerAmounts.length; i++) {
    await createSeededOrder(
      dealerHeroId,
      {
        name: dealerHero.name,
        email: dealerHero.email,
        phone: dealerHero.phone,
        companyName: dealerHero.companyName,
        address: dealerHero.address,
        city: dealerHero.city,
        state: dealerHero.state,
        pinCode: dealerHero.pinCode,
      },
      dealerAmounts[i],
      dealerDays[i],
      i * 4
    );
  }

  const distHero = HERO_DEMO_CUSTOMERS[2];
  const distHeroId = customerIdMap.get(distHero.customerCode)!;
  const distAmounts = [
    85000, 95000, 110000, 92000, 118000, 105000, 122000, 108000, 115000, 98000, 124000, 108000,
  ];
  const distDays = [175, 158, 140, 125, 108, 91, 76, 58, 42, 27, 11, 0];
  for (let i = 0; i < distAmounts.length; i++) {
    await createSeededOrder(
      distHeroId,
      {
        name: distHero.name,
        email: distHero.email,
        phone: distHero.phone,
        companyName: distHero.companyName,
        address: distHero.address,
        city: distHero.city,
        state: distHero.state,
        pinCode: distHero.pinCode,
      },
      distAmounts[i],
      distDays[i],
      i * 5 + 2
    );
  }

  for (let cIdx = 0; cIdx < EXTRA_DEMO_CUSTOMERS.length; cIdx++) {
    const { customer, targetLifetimeSpend, orderCount } = EXTRA_DEMO_CUSTOMERS[cIdx];
    const created = await prisma.customer.create({ data: customer });
    customerIdMap.set(customer.customerCode, created.id);

    const baseSlice = Math.floor(targetLifetimeSpend / orderCount / 100) * 100;
    let remaining = targetLifetimeSpend;

    for (let o = 0; o < orderCount; o++) {
      const isLast = o === orderCount - 1;
      const amt = isLast
        ? remaining
        : Math.max(4500, baseSlice + (((cIdx + o) % 3) - 1) * 1800);
      remaining = Math.max(0, remaining - amt);
      const daySpread = Math.max(
        o === orderCount - 1 && cIdx < 2 ? 0 : 1,
        Math.round(((orderCount - o) / orderCount) * 170) - (cIdx % 7)
      );
      await createSeededOrder(
        created.id,
        {
          name: customer.name,
          email: customer.email,
          phone: customer.phone,
          companyName: customer.companyName,
          address: customer.address,
          city: customer.city,
          state: customer.state,
          pinCode: customer.pinCode,
        },
        amt,
        Math.max(0, daySpread),
        cIdx * 3 + o * 2
      );
    }
  }

  await prisma.rfqRequest.createMany({
    data: [
      {
        rfqNumber: "JF-RFQ-2026-0041",
        customerId: dealerHeroId,
        status: "QUOTED",
        notes: "Urgent dispatch for Rajkot municipal water line project — need bulk quote.",
        quotedTotal: 148500,
        itemsJson: JSON.stringify([
          {
            sku: "JF-UPVC-001-200",
            productId: "prod-upvc-sch80",
            productName: "JeelFlow uPVC Pipe SCH 80",
            sizeLabel: '2" (63 mm)',
            quantity: 80,
            listPrice: 1485,
          },
          {
            sku: "JF-BRASS-001-100",
            productId: "prod-brass-ball-valve",
            productName: "Forged Brass Ball Valve (Brass Ball)",
            sizeLabel: '1" BSP',
            quantity: 60,
            listPrice: 660,
          },
        ]),
        createdAt: daysAgo(6),
      },
      {
        rfqNumber: "JF-RFQ-2026-0042",
        customerId: distHeroId,
        status: "PENDING",
        notes: "Quarterly stock replenishment for Jamnagar warehouse — request 18% distributor slab.",
        itemsJson: JSON.stringify([
          {
            sku: "JF-COL-001-150",
            productId: "prod-agri-column",
            productName: "JeelFlow uPVC Column Pipe (Submersible)",
            sizeLabel: '1.1/2" (50 mm) Heavy',
            quantity: 120,
            listPrice: 1060,
          },
          {
            sku: "JF-PUMP-V4-15",
            productId: "prod-pump-v4",
            productName: "JeelFlow V4 Borewell Submersible Pumpset",
            sizeLabel: "1.5 HP (15 Stage)",
            quantity: 12,
            listPrice: 14200,
          },
        ]),
        createdAt: daysAgo(1),
      },
    ],
  });

  await prisma.enquiry.createMany({
    data: [
      {
        type: "DEALERSHIP",
        name: "Pravinbhai Savaliya",
        company: "Savaliya Borewell & Agro Mart",
        email: "pravin.savaliya@example.in",
        phone: "9825412398",
        city: "Surendranagar, Gujarat",
        message:
          "Interested in authorized JeelFlow dealership for Column Pipes and V4 Submersible Pumps in Surendranagar district.",
        status: "NEW",
        createdAt: daysAgo(2),
      },
      {
        type: "BULK_ORDER",
        name: "Anand Infrabuild LLP",
        company: "Anand Infrabuild LLP",
        email: "procurement@anandinfra.example.in",
        phone: "9879054321",
        city: "Ahmedabad, Gujarat",
        message:
          "Requirement of 110 mm Waterzone SWR Ring-Fit Type B pipes and 24x24 FRP manhole covers for 180-unit residential township.",
        status: "IN_REVIEW",
        createdAt: daysAgo(5),
      },
      {
        type: "TECHNICAL",
        name: "Raghavendra Rao",
        company: "Narmada Lift Irrigation Co-op",
        email: "r.rao@example.in",
        phone: "9826198765",
        city: "Khandwa, MP",
        message:
          "Need pressure chart and datasheet for 90 mm PE-80 HDPE coils for 450m lift pipeline.",
        status: "RESOLVED",
        createdAt: daysAgo(9),
      },
    ],
  });
}
