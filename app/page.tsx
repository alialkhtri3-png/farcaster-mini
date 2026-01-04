"use client";

import { useEffect, useState } from "react";
import { sdk } from "@farcaster/frame-sdk";

export default function Home() {
  const [username, setUsername] = useState<string | null>(null);

  useEffect(() => {
    sdk.actions.ready();

    sdk.context.then((ctx) => {
      if (ctx?.user?.username) {
        setUsername(ctx.user.username);
      }
    });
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

