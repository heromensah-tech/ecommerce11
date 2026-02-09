import { NextResponse } from "next/server";
import { ensureDb, run } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request) {
  try {
    const body = await request.json();
    const { customer_id, product_id } = body;

    if (!customer_id || !product_id) {
      return NextResponse.json({ error: "Customer ID and product ID are required" }, { status: 400 });
    }

    const db = await ensureDb();
    const result = await run(
      db,
      "INSERT INTO wishlist (customer_id, product_id) VALUES (?, ?)",
      [customer_id, product_id]
    );

    return NextResponse.json({ id: result.lastID, status: "Added to wishlist" });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
