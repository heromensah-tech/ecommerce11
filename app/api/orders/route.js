import { NextResponse } from "next/server";
import { all, ensureDb, run } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const db = await ensureDb();
    const rows = await all(db, "SELECT * FROM orders ORDER BY created_at DESC LIMIT 50");
    return NextResponse.json(rows || []);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { customer_name, phone, region, city, address, payment_method, items, total } = body;

    if (!customer_name || !phone || !region || !city || !address || !payment_method || !items || !total) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const db = await ensureDb();
    const result = await run(
      db,
      "INSERT INTO orders (customer_name, phone, region, city, address, payment_method, items, total) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
      [customer_name, phone, region, city, address, payment_method, JSON.stringify(items), total]
    );

    return NextResponse.json({ id: result.lastID, status: "Order created successfully" });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
