import { NextResponse } from "next/server";
import { all, ensureDb } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request, { params }) {
  try {
    const db = await ensureDb();
    const rows = await all(
      db,
      "SELECT * FROM reviews WHERE product_id = ? ORDER BY created_at DESC",
      [params.id]
    );
    return NextResponse.json(rows || []);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
