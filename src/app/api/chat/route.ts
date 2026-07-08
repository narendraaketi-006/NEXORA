import { NextResponse } from "next/server";
import { getNexoraResponse } from "@/lib/nexoraBrain";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const reply = await getNexoraResponse(
      body.message,
      body.memory || [],
      body.agent || "core"
    );

    return NextResponse.json({
      reply,
    });
  } catch (error) {
    console.error("API Error:", error);

    return NextResponse.json(
      {
        reply: "❌ Internal server error.",
      },
      {
        status: 500,
      }
    );
  }
}