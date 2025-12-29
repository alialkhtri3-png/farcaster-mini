import { frame } from "@/lib/farcaster";

export const dynamic = "force-dynamic";

export default async function Home() {
  const html = frame.render({
    image: (
      <div
        style={{
          display: "flex",
          background: "#0f172a",
          color: "white",
          width: "100%",
          height: "100%",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 48,
          fontWeight: "bold",
        }}
      >
        Farcaster Mini 🚀
      </div>
    ),
    buttons: [
      {
        label: "Click me",
        action: "post",
      },
    ],
  });

  return html;
}


