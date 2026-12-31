# Community Bazar

Most marketplaces start with something for sale. This one starts with a question: what do you need?

Community Bazar is a mobile request board where neighbors can ask for help, find local services and connect with people who have something to offer. I wanted to explore a different kind of marketplace, one built around the needs of a community rather than a catalog of listings.

![Community Bazar home screen concept](docs/images/community-dashboard-mvp.svg)

**Want to help?** [Try the missing-configuration onboarding screen](https://github.com/katiale902/Community-bazar/issues/10). You can contribute a clear report without connecting a real account.

[More projects by Katia](https://github.com/katiale902)

## Where it stands

The app runs under the name LocalLink. It's built with React Native, Expo (SDK 58), Expo Router, TypeScript and Supabase.

Sign-in, profiles, posting a request and the Home feed work against a real database. The other screens still use demo data and carry a "Preview" label until they are connected. The image above is a concept preview, not a live screenshot.

| Works now | Preview only (demo data) |
| --- | --- |
| Sign up, email confirmation, sign in, password reset email, sign out | Explore, Messages, Notifications, Saved |
| Create profile (display name) | Request details, Make an offer, Reviews |
| Post a request (validated on device and in the database) | Business profile, Verification |
| Home feed of open requests (pull to refresh) | Settings, Blocked users, Report |

## Run your own copy

You need Node.js 22 or newer, a free [Supabase](https://supabase.com) account and the Expo Go app (or a simulator).

1. **Get the code.**
   ```sh
   git clone https://github.com/katiale902/Community-bazar.git
   cd Community-bazar
   npm ci
   ```
2. **Create a Supabase project** for development. Don't reuse a production project.
3. **Create the tables.** In the Supabase dashboard, open SQL Editor and run each file in `supabase/migrations/` in filename order. With the Supabase CLI you can run `supabase link` and then `supabase db push` instead.
4. **Turn on email sign-in.** Authentication → Sign In / Providers → Email. Leave "Confirm email" on. Under Authentication → URL Configuration, set the Site URL to where confirmation links should land.
5. **Add your keys.** Copy `.env.example` to `.env` and fill in the two values from Project Settings → API: the project URL and the **publishable** key. Never put private API keys or service-role credentials in the mobile app.
6. **Run it.**
   ```sh
   npm start
   ```
   Scan the QR code with Expo Go. If `.env` is missing, the app shows setup instructions instead of crashing.

To check TypeScript and confirm the app bundles:

```sh
npm run typecheck
npx expo export --platform ios
```

CI runs these on every pull request, except PRs that only change Markdown files or issue templates. The app has not yet been verified on physical devices.

## Make it your own

I'm gradually turning this project into a reusable starter for neighborhood groups, apartment communities, campuses and other small communities.

| Where | What to change |
| --- | --- |
| `app.json` | App name, slug, URL scheme and platform identifiers |
| `package.json` | Package name and dependencies |
| `constants/Colors.ts` | Shared color palette |
| `app/(tabs)/` | Main screens, categories and sample content |
| `components/` | Reusable interface components |
| `supabase/migrations/` | Tables, column permissions and row-level security policies |

Some branding, colors and sample data are still defined directly in the screens. Centralizing those settings is part of the work ahead. Use your own unique iOS bundle identifier and Android package name before distributing a build.

### How the code is organized

- `app/_layout.tsx` sends signed-out users to `sign-in`, new users to `create-profile`, and everyone else to the tabs.
- `lib/supabase.ts` is the Supabase client. Sessions are stored in the device's secure storage.
- `lib/auth.tsx` holds session and profile state for the whole app (`useAuth()`).
- `lib/requests.ts` reads and creates requests. `lib/requestValidation.ts` mirrors the database rules.
- `components/PreviewBanner.tsx` labels screens that aren't connected yet. Remove it from a screen once that screen saves real data.

All data access goes through Supabase row-level security, so the app never decides who may read or change a row. Signed-in users can read open requests and their own closed ones, and can only create, edit or delete their own profile and requests.

## Next

- Connect offers, messages, reports and blocking, each with its own row-level security.
- Separate demo data and community settings from the screens.
- Add regression tests and verify on physical devices.
- Add an in-app password reset screen and account deletion.
- Expand template setup and customization docs.

This is a work in progress, not a production-ready marketplace. The privacy policy and terms are drafts. Use fictional data while experimenting. See `docs/PRODUCTION_READINESS.md` for what remains before launch.

## Contributing

Ideas, bug reports and pull requests are welcome. If you're adapting the project for a different kind of community, I'd be interested to hear what you change and why.

Please keep issue reports free of personal information, credentials and sensitive security details.

## License

[MIT](LICENSE). Feel free to build on the code, subject to the license terms.

## Design standard

See [DESIGN.md](DESIGN.md) for the project-specific visual contract and [portfolio UI/UX workflow](.agents/skills/portfolio-ui-ux/SKILL.md) for interface changes and review.
