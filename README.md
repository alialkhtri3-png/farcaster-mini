# Farcaster Mini App

A lightweight Farcaster Mini App built with **Next.js 15.5.29**, **React**, and the official `@farcaster/miniapp-sdk`.

The application initializes the Mini App SDK, signals readiness to the Farcaster client, and reads the available user context.

## Features

- Official Farcaster Mini App SDK integration.
- SDK initialization using `sdk.actions.ready()`.
- User context access through `sdk.context`.
- Username display when context information is available.
- Next.js App Router architecture.
- TypeScript support.
- Static page rendering where supported.

## Technology Stack

| Technology | Version |
|---|---|
| Next.js | 15.5.29 |
| `@farcaster/miniapp-sdk` | 0.2.1 |
| React | Project dependency |
| TypeScript | Project dependency |

## Getting Started

### Requirements

- Node.js compatible with the project dependencies.
- npm.
- Git.

### Installation

Clone the repository:

```bash
git clone https://github.com/alialkhtri3-png/farcaster-mini.git
cd farcaster-mini
```

Install dependencies:

```bash
npm install
```

### Development

Start the development server:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

## Farcaster SDK Integration

The SDK is imported through:

```ts
import { sdk } from "@farcaster/miniapp-sdk";
```

The application initializes the Mini App using:

```ts
await sdk.actions.ready();
```

It then reads the available context:

```ts
const context = await sdk.context;
```

If a username is available, the application displays it.

The initialization is implemented in:

```text
lib/farcaster.ts
app/page.tsx
```

## Project Structure

```text
farcaster-mini/
├── app/
│   └── page.tsx
├── lib/
│   └── farcaster.ts
├── public/
├── package.json
├── package-lock.json
├── next.config.ts
└── tsconfig.json
```

## Security and Scope

The current application focuses on Farcaster Mini App initialization and user context.

The current implementation does not intentionally perform:

- Wallet connection.
- Private-key access or storage.
- Message signing.
- Blockchain transaction submission.
- Smart contract deployment.
- Token approvals.

These capabilities are outside the current application scope.

## Production Build

Run:

```bash
npm run build
```

Start the production server:

```bash
npm start
```

## Deployment on Vercel

The project can be deployed using the Vercel platform.

1. Import the GitHub repository.
2. Select the Next.js framework preset.
3. Confirm the project root directory.
4. Use the standard Next.js build command:

```bash
npm run build
```

5. Configure the production deployment.
6. Verify the deployed Mini App inside a compatible Farcaster client.

**Important:** Importing a repository into Vercel may trigger an automatic deployment depending on project settings.

## Repository

GitHub:

https://github.com/alialkhtri3-png/farcaster-mini

## Current Release

Latest verified commit: `7103d44` — fix: align ESLint config with Next.js 15.

The GitHub `main` branch contains this commit.

Previous documentation commit: `4902535` — docs: update Farcaster Mini App README.

Previous SDK migration commit: `f97f709` — fix(farcaster): migrate page to miniapp sdk.

## License

License information should be added when the repository's intended license has been confirmed.
