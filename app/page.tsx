"use client";

import { useEffect, useState } from "react";
import { farcasterSdk } from "../lib/farcaster";

export default function Home() {
  const [username, setUsername] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function initialize() {
      try {
        await farcasterSdk.actions.ready();

        const ctx = await farcasterSdk.context;

        if (active && ctx?.user?.username) {
          setUsername(ctx.user.username);
        }
      } catch (error) {
        console.error("Mini App initialization failed:", error);
      }
    }

    void initialize();

    return () => {
      active = false;
    };
  }, []);

  return (
    <main style={{ padding: 24 }}>
      <h1>🚀 Farcaster Mini App</h1>
      {username ? (
        <p>مرحباً @{username}</p>
      ) : (
        <p>مرحباً بك داخل Farcaster</p>
      )}
    </main>
  );
}
