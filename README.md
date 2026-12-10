# Community Bazar

Most marketplaces start with something for sale. This one starts with a question: what do you need?

Community Bazar is a mobile request board where neighbors can ask for help, find local services and connect with people who have something to offer. I wanted to explore a different kind of marketplace, one built around the needs of a community rather than a catalog of listings.

![Community Bazar home screen concept](docs/images/community-dashboard-mvp.svg)

## Where it stands

The app currently runs as a frontend prototype under the name LocalLink. It's built with React Native, Expo Router and TypeScript.

- Home feed with sample requests and service categories
- Request discovery and search
- Request submission form
- Sample conversations and member profiles
- Business, settings and safety screens

The screens use demo data. Publishing requests, sending messages, making offers and changing account details are not connected to a backend yet. The image above is a concept preview, not a live screenshot.

## Run locally

Install Node.js and use an Expo runtime compatible with SDK 52. A current Expo Go installation may not support this older SDK; a compatible simulator or development build may be needed.

```sh
git clone https://github.com/katiale902/Community-bazar.git
cd Community-bazar
npm install
npm start
```

To check TypeScript:

```sh
npx tsc --noEmit
```

The repository includes iOS and Android configuration. No backend credentials are needed to explore the demo. Installation and device compatibility still need fresh verification before a template release.

## Make it your own

I'm gradually turning this project into a reusable starter for neighborhood groups, apartment communities, campuses and other small communities.

| Where | What to change |
| --- | --- |
| `app.json` | App name, slug, URL scheme and platform identifiers |
| `package.json` | Package name and dependencies |
| `constants/Colors.ts` | Shared color palette |
| `app/(tabs)/` | Main screens, categories and sample content |
| `components/` | Reusable interface components |

Some branding, colors and sample data are still defined directly in the screens. Centralizing those settings is part of the work ahead. Use your own unique iOS bundle identifier and Android package name before distributing a build.

## Next

- Separate demo data and community settings from the screens.
- Make request details and local demo interactions consistent.
- Review Expo compatibility, lock dependencies and add regression tests.
- Introduce an optional backend with proper authorization and privacy controls.
- Document template setup and customization.

This is a work in progress, not a production-ready marketplace. The privacy policy and terms are drafts. Use fictional data while experimenting, and never put private API keys or service-role credentials in the mobile app.

## Contributing

Ideas, bug reports and pull requests are welcome. If you're adapting the project for a different kind of community, I'd be interested to hear what you change and why.

Please keep issue reports free of personal information, credentials and sensitive security details.

## License

[MIT](LICENSE). Feel free to build on the code, subject to the license terms.
