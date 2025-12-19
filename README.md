# 🔒 EphemeralChat

A privacy-first, self-destructing real-time chat application. Create temporary chat rooms that automatically expire after 10 minutes of inactivity, ensuring your conversations leave no trace.

## ✨ Features

- 🚀 **Instant Room Creation** - Generate secure chat rooms with a single click
- 👤 **Anonymous Identity** - Randomly generated usernames for complete privacy
- ⏱️ **Auto-Expiration** - Rooms automatically self-destruct after 10 minutes
- 🔄 **Real-time Communication** - Powered by Upstash Realtime for instant messaging
- 💾 **No Permanent Storage** - Messages are temporary and automatically cleaned up
- 🎨 **Clean Terminal-inspired UI** - Minimalist design with Tailwind CSS

## 🛠️ Tech Stack

### Frontend

- **[Next.js 16](https://nextjs.org)** - React framework with App Router
- **[React 19](https://react.dev)** - Latest React with Server Components
- **[TypeScript](https://www.typescriptlang.org)** - Type-safe development
- **[Tailwind CSS 4](https://tailwindcss.com)** - Utility-first styling
- **[TanStack Query](https://tanstack.com/query)** - Powerful async state management

### Backend

- **[Elysia](https://elysiajs.com)** - Fast and type-safe API framework
- **[Eden Treaty](https://elysiajs.com/eden/treaty.html)** - End-to-end type safety for API calls
- **[Upstash Redis](https://upstash.com/redis)** - Serverless Redis for room metadata
- **[Upstash Realtime](https://upstash.com/realtime)** - WebSocket-based real-time messaging

### Developer Experience

- **[nanoid](https://github.com/ai/nanoid)** - Secure ID generation
- **[Zod](https://zod.dev)** - Runtime type validation
- **[ESLint](https://eslint.org)** - Code linting
- **React Compiler** - Automatic React optimization

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- pnpm (recommended) or npm
- Upstash account for Redis and Realtime services

### Environment Variables

Create a `.env.local` file in the root directory:

```bash
UPSTASH_REDIS_REST_URL=your_redis_url
UPSTASH_REDIS_REST_TOKEN=your_redis_token
```

### Installation

```bash
# Install dependencies
pnpm install

# Run development server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to access the application.

## 📁 Project Structure

```
src/
├── app/
│   ├── api/[[...slugs]]/     # Elysia API routes
│   ├── layout.tsx             # Root layout with providers
│   ├── page.tsx               # Home page
│   └── globals.css            # Global styles
├── components/
│   └── providers.tsx          # React Query & Realtime providers
└── lib/
    ├── client.ts              # Type-safe API client
    └── redis.ts               # Redis configuration
```

## 🔧 Configuration

### Room TTL

Rooms expire after 10 minutes (600 seconds). Modify in `src/app/api/[[...slugs]]/route.ts`:

```typescript
const ROOM_TTL_SECONDS = 60 * 10; // Change this value
```

### Anonymous Usernames

Customize username generation in `src/app/page.tsx`:

```typescript
const ANIMALS = ["wolf", "tiger", "eagle", "shark", "panther", "falcon"];
```

## 🚢 Deployment

### Deploy on Vercel

The easiest way to deploy is using [Vercel](https://vercel.com):

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/ephemeral-chat)

1. Push your code to GitHub
2. Import project to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

### Other Platforms

This app can be deployed to any platform that supports Next.js:

- Netlify
- Railway
- Render
- AWS Amplify

## 📝 License

MIT

## 🤝 Contributing

Contributions are welcome! Feel free to open issues and pull requests.
