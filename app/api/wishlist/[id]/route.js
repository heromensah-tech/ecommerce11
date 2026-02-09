import { NextResponse } from "next/server";
import { all, ensureDb, run } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request, { params }) {
  try {
    const db = await ensureDb();
    const rows = await all(
      db,
      "SELECT p.* FROM wishlist w JOIN products p ON w.product_id = p.id WHERE w.customer_id = ?",
      [params.id]
    );
    return NextResponse.json(rows || []);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    const db = await ensureDb();
    await run(db, "DELETE FROM wishlist WHERE id = ?", [params.id]);
    return NextResponse.json({ status: "Removed from wishlist" });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
