import { createFrame } from "@farcaster/frame-sdk";

export const frame = createFrame({
  baseUrl: process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000",
});

