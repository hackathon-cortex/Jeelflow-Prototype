import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { SEED_CATEGORIES, SEED_PRODUCTS } from "./seed-data";

const PAYMENT_METHODS = ["upi", "net_banking", "credit_card", "debit_card"] as const;
const ORDER_STATUSES = ["Placed", "Confirmed", "Dispatched", "Delivered"] as const;

function daysAgo(days: number, hoursOffset = 0): Date {
  const d = new Date();
  d.setDate(d.getDate() - days);
  d.setHours(d.getHours() - hoursOffset);
  return d;
}

function round2(n: number): number {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}

const DEMO_USERS = [
  {
    customerId: "JF-A-00001",
    name: "R. K. Irrigation Admin",
    email: "admin@rkirrigation.demo",
    phone: "9428446186",
    plainPass: "admin123",
    role: "ADMIN",
    city: "Rajkot",
    state: "Gujarat",
    address: "Survey No. 463/464, Village Amreli, Taluka Paddhari",
    pinCode: "360110",
  },
  {
    customerId: "JF-C-00001",
    name: "Ramesh Patel",
    email: "customer@demo.com",
    phone: "9825011223",
    plainPass: "demo123",
    role: "CUSTOMER",
    city: "Gondal, Rajkot",
    state: "Gujarat",
    address: "Plot 14, Jamwadi Road, Near Marketing Yard",
    pinCode: "360311",
  },
  {
    customerId: "JF-C-00002",
    name: "Kishorbhai Sanghani",
    email: "kishor.sanghani@demo.com",
    phone: "9879033445",
    plainPass: "demo123",
    role: "CUSTOMER",
    city: "Rajkot",
    state: "Gujarat",
    address: "Shop 8, Gondal Road Hardware Market",
    pinCode: "360004",
  },
  {
    customerId: "JF-C-00003",
    name: "Vikramaditya Jadeja",
    email: "vikram.jadeja@demo.com",
    phone: "9824288990",
    plainPass: "demo123",
    role: "CUSTOMER",
    city: "Jamnagar",
    state: "Gujarat",
    address: "GIDC Phase II, Plot 112, Dared",
    pinCode: "361004",
  },
  {
    customerId: "JF-C-00004",
    name: "Maheshbhai Solanki",
    email: "mahesh.solanki@demo.com",
    phone: "9825144556",
    plainPass: "demo123",
    role: "CUSTOMER",
    city: "Ahmedabad",
    state: "Gujarat",
    address: "Naroda GIDC Phase IV, Shed 22",
    pinCode: "382330",
  },
  {
    customerId: "JF-C-00005",
    name: "Nitinbhai Desai",
    email: "nitin.desai@demo.com",
    phone: "9898122334",
    plainPass: "demo123",
    role: "CUSTOMER",
    city: "Surat",
    state: "Gujarat",
    address: "Udhna Magdalla Road, Ring Road",
    pinCode: "395002",
  },
  {
    customerId: "JF-C-00006",
    name: "Prakash Choudhary",
    email: "prakash.choudhary@demo.com",
    phone: "9414166778",
    plainPass: "demo123",
    role: "CUSTOMER",
    city: "Jodhpur",
    state: "Rajasthan",
    address: "Basni Industrial Area Phase II",
    pinCode: "342005",
  },
];

export async function seedDatabase(prisma: PrismaClient) {
  const existingUsers = await prisma.user.count();
  const existingCategories = await prisma.category.count();

  if (existingCategories === 0) {
    for (const cat of SEED_CATEGORIES) {
      await prisma.category.create({ data: cat });
    }
  }

  let variantPool = await prisma.productVariant.findMany({
    include: { product: true },
  });

  if (variantPool.length === 0) {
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
        await prisma.productVariant.create({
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
      }
    }

    variantPool = await prisma.productVariant.findMany({
      include: { product: true },
    });
  }

  if (existingUsers > 0) {
    return;
  }

  const createdCustomers: Array<{
    id: string;
    customerId: string;
    name: string;
    email: string;
    phone: string;
    city: string;
    state: string;
    address: string;
    pinCode: string;
  }> = [];

  for (const u of DEMO_USERS) {
    const passwordHash = bcrypt.hashSync(u.plainPass, 10);
    const created = await prisma.user.create({
      data: {
        customerId: u.customerId,
        name: u.name,
        email: u.email,
        phone: u.phone,
        passwordHash,
        role: u.role,
      },
    });

    if (u.role === "CUSTOMER") {
      createdCustomers.push({
        id: created.id,
        customerId: created.customerId,
        name: created.name,
        email: created.email,
        phone: created.phone,
        city: u.city,
        state: u.state,
        address: u.address,
        pinCode: u.pinCode,
      });
    }
  }

  // Seed 18 realistic demo orders across the 6 demo customers (3 today, 15 over past 45 days)
  const dayOffsets = [0, 0, 0, 1, 2, 4, 6, 9, 12, 15, 18, 21, 25, 29, 33, 37, 41, 45];
  for (let i = 0; i < 18; i++) {
    const cust = createdCustomers[i % createdCustomers.length];
    const v1 = variantPool[(i * 5) % variantPool.length];
    const v2 = variantPool[(i * 5 + 11) % variantPool.length];
    const qty1 = 4 + (i % 7) * 2;
    const qty2 = 2 + (i % 5);

    const line1 = round2(v1.demoPrice * qty1);
    const line2 = round2(v2.demoPrice * qty2);
    const subtotal = round2(line1 + line2);
    const gstAmount = round2(subtotal * 0.18);
    const shippingAmount = subtotal >= 5000 ? 0 : 250;
    const totalAmount = round2(subtotal + gstAmount + shippingAmount);

    const status =
      i < 3
        ? "Placed"
        : i < 7
        ? "Confirmed"
        : i < 12
        ? "Dispatched"
        : ORDER_STATUSES[3];

    const orderNum = `JF-ORD-2026-${1001 + i}`;

    await prisma.order.create({
      data: {
        orderNumber: orderNum,
        userId: cust.id,
        customerId: cust.customerId,
        status,
        paymentStatus: "PAID",
        paymentMethod: PAYMENT_METHODS[i % PAYMENT_METHODS.length],
        paymentId: `pay_demo_${1001 + i}jf`,
        subtotal,
        discountAmount: 0,
        gstAmount,
        shippingAmount,
        totalAmount,
        shippingAddressJson: JSON.stringify({
          fullName: cust.name,
          email: cust.email,
          phone: cust.phone,
          address: cust.address,
          city: cust.city,
          state: cust.state,
          pinCode: cust.pinCode,
        }),
        createdAt: daysAgo(dayOffsets[i], i % 6),
        items: {
          create: [
            {
              productId: v1.productId,
              variantId: v1.id,
              sku: v1.sku,
              productName: v1.product.name,
              categoryId: v1.product.categoryId,
              sizeLabel: v1.sizeLabel,
              unitPrice: v1.demoPrice,
              quantity: qty1,
              lineTotal: line1,
            },
            {
              productId: v2.productId,
              variantId: v2.id,
              sku: v2.sku,
              productName: v2.product.name,
              categoryId: v2.product.categoryId,
              sizeLabel: v2.sizeLabel,
              unitPrice: v2.demoPrice,
              quantity: qty2,
              lineTotal: line2,
            },
          ],
        },
      },
    });
  }

  const enquiryCount = await prisma.enquiry.count();
  if (enquiryCount === 0) {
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
            "Requirement of 110 mm Waterzone SWR Ring-Fit Type B pipes and 24x24 FRP manhole covers for residential township.",
          status: "IN_REVIEW",
          createdAt: daysAgo(5),
        },
      ],
    });
  }
}
