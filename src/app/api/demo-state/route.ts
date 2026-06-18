import { NextResponse } from "next/server";
import { merchantDemoData } from "@/data/demo-data";

export async function GET() {
  return NextResponse.json({
    mode: "demo-snapshot",
    data: merchantDemoData
  });
}
