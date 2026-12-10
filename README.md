# Community-bazar
A community request board. People post things they need, and local businesses or individuals can fulfill those requests.

![Illustrative LocalLink home screen with community requests, categories, and a post request button](docs/images/community-dashboard-mvp.svg)

## LocalLink starter

An Expo (SDK 58) and Supabase app you can clone and run as your own. Sign-in, profiles, posting a request and the Home feed work against a real database. The other screens are previews with sample data and carry a "Preview" label until they are connected.

| Works now | Preview only (sample data) |
| --- | --- |
| Sign up, email confirmation, sign in, password reset email, sign out | Explore, Messages, Notifications, Saved |
| Create profile (display name) | Request details, Make an offer, Reviews |
| Post a request (validated on device and in the database) | Business profile, Verification |
| Home feed of open requests (pull to refresh) | Settings, Blocked users, Report |

The privacy policy and terms screens are drafts and require review before launch.

## Set up your own copy

You need Node 22 or newer, a free [Supabase](https://supabase.com) account and the Expo Go app (or a simulator).

1. **Get the code.**
   ```sh
   git clone https://github.com/katiale902/Community-bazar.git
   cd Community-bazar
   npm ci
   ```
2. **Create a Supabase project** for development. Don't reuse a production project.
3. **Create the tables.** In the Supabase dashboard, open SQL Editor and run each file in `supabase/migrations/` in filename order. With the Supabase CLI you can run `supabase link` and then `supabase db push` instead.
4. **Turn on email sign-in.** Authentication → Sign In / Providers → Email. Leave "Confirm email" on. Under Authentication → URL Configuration, set the Site URL to where confirmation links should land.
5. **Add your keys.** Copy `.env.example` to `.env` and fill in the two values from Project Settings → API: the project URL and the **publishable** key. Never put the service-role or secret key in this app.
6. **Run it.**
   ```sh
   npm start
   ```
   Scan the QR code with Expo Go. If `.env` is missing, the app shows setup instructions instead of crashing.

## Project layout

- `app/` screens, using Expo Router file-based routes. `_layout.tsx` sends signed-out users to `sign-in`, new users to `create-profile`, and everyone else to the tabs.
- `lib/supabase.ts` the Supabase client. Sessions are stored in the device's secure storage.
- `lib/auth.tsx` session and profile state for the whole app (`useAuth()`).
- `lib/requests.ts` reading and creating requests. `lib/requestValidation.ts` mirrors the database rules.
- `supabase/migrations/` tables, column permissions and row-level security policies.
- `components/PreviewBanner.tsx` the label on screens that aren't connected yet. Remove it from a screen once that screen saves real data.

## Checks

```sh
npm run typecheck
npx expo export --platform ios   # confirms the app bundles
```

CI runs these on every pull request, except PRs that only change Markdown files or issue templates.

## Security model

All data access goes through Supabase row-level security, so the app never decides who may read or change a row. Signed-in users can read open requests and their own closed ones, and can only create, edit or delete their own profile and requests. Anonymous sessions and the `anon` role are refused. See `docs/PRODUCTION_READINESS.md` for what remains before launch.
