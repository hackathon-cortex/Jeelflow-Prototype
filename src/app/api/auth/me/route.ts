import { NextResponse } from "next/server";
import { getCurrentUser, getHeroDemoAccounts } from "@/lib/auth";

export async function GET() {
  const [user, heroAccounts] = await Promise.all([
    getCurrentUser(),
    getHeroDemoAccounts(),
  ]);
  return NextResponse.json({ user, heroAccounts });
}
