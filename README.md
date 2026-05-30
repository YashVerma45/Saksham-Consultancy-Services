# Saksham Consultancy Services

A full-stack, production-ready website for **Saksham Consultancy Services** — a premium consultancy firm based in Lucknow, India. Dark, luxurious black-and-gold design with management, financial, IT, and business services.

## Tech Stack

- **Next.js 14** (App Router)
- **Tailwind CSS** — custom gold/dark design system
- **MongoDB + Mongoose** — form submissions & user auth
- **NextAuth.js** — credentials provider with JWT sessions
- **Framer Motion** — animations & scroll reveals
- **React Hook Form + Zod** — form validation
- **Nodemailer** — optional admin email notifications
- **Lucide React** — icons

## Setup

### 1. Clone & install

```bash
git clone <your-repo-url>
cd saksham-consultancy
npm install
```

### 2. Environment variables

Copy `.env.example` to `.env.local` and fill in values:

```bash
cp .env.example .env.local
```

| Variable | Description |
|----------|-------------|
| `MONGODB_URI` | MongoDB Atlas connection string |
| `NEXTAUTH_SECRET` | Random secret (`openssl rand -base64 32`) |
| `NEXTAUTH_URL` | `http://localhost:3000` for dev |
| `SMTP_*` | Optional — email notifications on form submit |

### 3. Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## MongoDB Atlas Setup

1. Create a free cluster at [mongodb.com/atlas](https://www.mongodb.com/atlas).
2. Create a database user and whitelist your IP (or `0.0.0.0/0` for dev).
3. Copy the connection string and replace `<username>`, `<password>`, and database name in `MONGODB_URI`.
4. Collections (`users`, `contactsubmissions`, `callbackrequests`) are created automatically on first use.

## NextAuth Setup

1. Set `NEXTAUTH_SECRET` to a long random string.
2. Set `NEXTAUTH_URL` to your site URL (local or production).
3. Users register at `/login` — passwords are hashed with bcrypt (12 rounds).
4. Sign in uses the Credentials provider against the MongoDB `users` collection.

## Folder Structure

```
app/              # Pages & API routes
components/       # UI, layout, page sections
lib/              # DB, auth, validations, constants
hooks/            # Custom React hooks
public/           # Static assets (logo)
```

## Deployment (Vercel)

1. Push the repo to GitHub.
2. Import the project in [Vercel](https://vercel.com).
3. Add all environment variables from `.env.example`.
4. Deploy — Vercel detects Next.js automatically.

## Replace the Logo

1. Add your logo image to `public/logo-placeholder.png`.
2. Open `components/ui/Logo.tsx`.
3. Set `USE_IMAGE_LOGO = true`.

## Update Contact Details

Edit `lib/constants.ts`:

```ts
export const CONTACT = {
  phone: "+91 XXXXX XXXXX",
  email: "info@sakshamconsultancy.in",
  whatsapp: "91XXXXXXXXXX",  // digits only, no +
};
```

Social links are in `components/layout/Footer.tsx` and `app/contact/page.tsx`.

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | ESLint |

## License

Private — Saksham Consultancy Services.
