// app/api/test/route.ts

import { connectDB } from "@/lib/databaseConnection";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    await connectDB();

    return NextResponse.json({
      success: true,
      message: "Connection successful",
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: "Connection failed",
        error: (error as Error).message,
      },
      { status: 500 }
    );
  }
}
