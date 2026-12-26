import { NextResponse } from "next/server";
import { validateDemoFile, saveAndParseDemo, listDemos } from "@/lib/demoStore";

export const runtime = "nodejs";

export async function GET() {
  return NextResponse.json({ demos: await listDemos() });
}

export async function POST(request) {
  let form;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json({ error: { code: "BAD_REQUEST", message: "Upload could not be read." } }, { status: 400 });
  }
  const file = form.get("demo");
  const invalid = validateDemoFile(file);
  if (invalid) return NextResponse.json({ error: invalid }, { status: 400 });

  const { analysis, error } = await saveAndParseDemo(file);
  if (error) return NextResponse.json({ error }, { status: 422 });
  return NextResponse.json({ analysis }, { status: 201 });
}
