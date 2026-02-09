import { NextResponse } from "next/server";
import { ensureDb, run } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request) {
  try {
    const body = await request.json();
    const { product_id, rating, comment } = body;

    if (!product_id || !rating) {
      return NextResponse.json({ error: "Product ID and rating are required" }, { status: 400 });
    }

    const db = await ensureDb();
    const result = await run(
      db,
      "INSERT INTO reviews (product_id, rating, comment) VALUES (?, ?, ?)",
      [product_id, rating, comment || ""]
    );

    return NextResponse.json({ id: result.lastID, status: "Review created successfully" });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
