import { DeepgramError, createClient } from "@deepgram/sdk";
import { NextResponse } from "next/server";

export async function POST() {
  // exit early so we don't request 70000000 keys while in devmode
  if (process.env.API_KEY_STRATEGY === "provided") {
    console.log("Authentication strategy: provided");
    return NextResponse.json(
      process.env.DEEPGRAM_API_KEY
        ? { key: process.env.DEEPGRAM_API_KEY }
        : { error: "Can't do local development without setting a `DEEPGRAM_API_KEY` environment variable." }
    );
  }

  console.log("Requesting short-lived token from Deepgram...");
  if (!process.env.DEEPGRAM_API_KEY) {
    console.error("DEEPGRAM_API_KEY is not set in environment variables.");
    return NextResponse.json({ error: "DEEPGRAM_API_KEY is not set" }, { status: 500 });
  }

  try {
    const deepgram = createClient(process.env.DEEPGRAM_API_KEY);
    let { result: token, error: tokenError } = await deepgram.auth.grantToken();

    if (tokenError) {
      console.error("Deepgram token error:", tokenError);
      return NextResponse.json({ error: tokenError.message || tokenError }, { status: 400 });
    }

    console.log("Successfully generated Deepgram token.");
    return NextResponse.json({ ...token });
  } catch (err) {
    console.error("Unexpected error in authentication route:", err);
    return NextResponse.json({ error: err.message || "Internal Server Error" }, { status: 500 });
  }
}
