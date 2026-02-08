This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## OpenAI API Key (for AI features)

The career assessment, discover, and paths features use OpenAI. To enable them:

### 1. Get an API key

1. Go to **[https://platform.openai.com](https://platform.openai.com)** and sign in (or create an account).
2. Open **API keys**: click your profile (top right) → **API keys**, or go to **[https://platform.openai.com/api-keys](https://platform.openai.com/api-keys)**.
3. Click **Create new secret key**.
4. Name it (e.g. “Career guidance app”), leave permissions as default, then click **Create secret key**.
5. **Copy the key** (it starts with `sk-`). You won’t see it again after you leave the page.

### 2. Add the key to this project

1. In the project folder (`career-guidance-platform`), create a file named **`.env.local`** (same folder as `package.json`).
2. Add this line (paste your real key after the `=`):

   ```
   OPENAI_API_KEY=sk-your-actual-key-here
   ```

3. Save the file. **Do not commit `.env.local`** — it’s already in `.gitignore`.

### 3. Restart the dev server

If the app is running, stop it (Ctrl+C) and start again:

```bash
npm run dev
```

Without a key, the app still runs but uses built-in fallback responses instead of live AI.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
