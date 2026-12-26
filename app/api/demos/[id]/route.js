import { NextResponse } from "next/server";
import { getDemo } from "@/lib/demoStore";

export const runtime = "nodejs";

export async function GET(_request, { params }) {
  const { id } = await params;
  const demo = await getDemo(id);
  if (!demo) return NextResponse.json({ error: { code: "NOT_FOUND", message: "Demo not found." } }, { status: 404 });
  return NextResponse.json({ analysis: demo });
}
