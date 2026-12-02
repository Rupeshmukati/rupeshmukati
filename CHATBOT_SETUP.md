# Rupesh AI Portfolio Assistant Setup

## Files added

- `client/src/components/PortfolioAssistant.js` - floating chatbot UI and client API handling.
- `data/portfolioData.json` - verified static fallback knowledge and resume URL.
- `routes/chatRoute.js` - request validation and chat rate limiting.
- `services/aiPortfolioService.js` - live portfolio context and OpenAI Responses API integration.
- `CHATBOT_SETUP.md` - local and Render deployment instructions.

## Existing files modified

- `server.js` - added CORS middleware and mounted `POST /api/chat`.
- `.env.example` - documented OpenAI and CORS variables.
- `client/src/pages/Home/index.js` - mounted the assistant on the home page.
- `client/src/index.css` - added the responsive chatbot theme.
- `package.json` and `package-lock.json` - added `openai` and `express-rate-limit`.

## Required npm packages

- `openai`
- `express-rate-limit`
- `resend`

All are included in the existing root Node dependencies.

## Local setup

1. In the repository root, copy `.env.example` to `.env`.
2. Keep the existing `MONGO_URL` and set `RESEND_API_KEY` to a server-side Resend API key.
3. Add a real server-side OpenAI API key:

```env
OPENAI_API_KEY=your-openai-api-key
OPENAI_BASE_URL=
OPENAI_MODEL=gpt-4o-mini
ALLOWED_ORIGIN=http://localhost:3000
```

Do not place the API key in any React file or `REACT_APP_*` variable.

4. Install dependencies:

```powershell
npm install
npm install --prefix client
```

5. Start both applications:

```powershell
npm run dev
```

- Frontend: `http://localhost:3000`
- Backend: `http://localhost:5000`
- Chat endpoint: `POST http://localhost:5000/api/chat`

## Local testing

Open `http://localhost:3000`, open the floating bot, and test:

- Opening and closing the window.
- Suggested questions.
- English and Hindi follow-up questions.
- Project recommendations.
- Resume link.
- Contact navigation through the existing contact section.
- Empty or overlong messages.
- Clear conversation.
- Chat API failure and retry behavior.

Example API request:

```powershell
Invoke-RestMethod -Method Post -Uri "http://localhost:5000/api/chat" -ContentType "application/json" -Body '{"message":"What are Rupesh technical skills?"}'
```

Without `OPENAI_API_KEY`, the API deliberately returns a configuration error instead of fabricating a response.

## Render environment variables

Add these to the existing Render web service:

- `OPENAI_API_KEY` - real OpenAI API key.
- `OPENAI_MODEL` - for example `gpt-4o-mini`.
- `RESEND_API_KEY` - Resend API key used to deliver portfolio enquiry notifications.
- `ALLOWED_ORIGIN` - optional; use `https://rupeshmukati.onrender.com` only if cross-origin configuration is required. The existing production Express and React build are normally same-origin, so `ALLOWED_ORIGIN` can be omitted.

The enquiry notification currently uses Resend's `onboarding@resend.dev` test sender, which can only deliver to the email address associated with the Resend account. Verify a sending domain in Resend before changing to a different production sender or recipient.

Keep existing values for:

- `MONGO_URL`
- `EMAIL_TO` - optional notification recipient; defaults to `rupeshmukati0101@gmail.com`.
- `PORT` if Render manages or sets it

Do not commit `.env` or expose the OpenAI key to the frontend.

## Build and verification

Run the existing production build:

```powershell
npm run build
```

This installs root and client dependencies and creates `client/build`.

Then start the production server locally:

```powershell
$env:NODE_ENV="production"
npm start
```

Open `http://localhost:5000`.

## Git workflow

After reviewing the diff:

```powershell
git add .
git diff --cached --stat
git diff --cached
git commit -m "Add AI portfolio assistant"
git push origin main
```

Replace `main` with the repository's actual branch if necessary.

No code is pushed or deployed automatically by this setup.

## Manual Render deployment

1. Push the reviewed changes to GitHub.
2. Open the existing `rupeshmukati` Render web service.
3. Add `OPENAI_API_KEY` and `OPENAI_MODEL` in Environment.
4. Leave build and start commands unchanged unless the service setup is missing dependencies.
5. Click **Manual Deploy** > **Deploy latest commit**.
6. Verify the service logs show MongoDB connected and the server listening.
7. Open the live portfolio and test opening the bot.
8. Send an English question and a Hindi question.
9. Test a resume request and project recommendation.

## Common errors

- `OPENAI_API_KEY_MISSING`: configure the key in local `.env` or Render environment variables.
- `OPENAI_AUTH_ERROR`: verify the key is active and has not been revoked.
- `OPENAI_REQUEST_FAILED`: check model availability, network access, quota, and server logs.
- `Too many chat requests`: wait one minute because the API allows 20 chat requests per IP per minute.
- MongoDB errors: verify `MONGO_URL` and Atlas network access.
