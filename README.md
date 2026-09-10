# Ferrari Models Archive

A polished React 19 + TypeScript + Tailwind 4 editorial catalog for Ferrari road cars.

## Included

- Responsive dark editorial interface inspired by trackside archives
- 12 model dossiers across Sports Car, Grand Tourer, Special Series, Icona, and Four-door V12 families
- Searchable/filterable collection
- Model dossier modal with powertrain, acceleration, top speed, engine, drivetrain, weight, and indicative price
- Favorites and up-to-three-model comparison table
- Interactive dossier gallery with engine specification tables
- Ferrari history timeline spanning 1947 to the present
- Lightweight Atelier configurator for model, exterior paint, and interior trim
- Responsive mobile navigation and reduced-motion support
- WebDev-hosted visual assets in `manus-storage`

## Run locally

```bash
pnpm install
Copy-Item .env.example .env.local
# Edit .env.local and set VITE_OPENROUTER_API_KEY to your OpenRouter key.
pnpm dev
```

The assistant requires an OpenRouter API key. Create one at https://openrouter.ai/keys, put it in `.env.local`, and restart Vite after changing it. Never commit `.env.local` or publish the key.

For a Vercel deployment, add `VITE_OPENROUTER_API_KEY` in the project Settings under Environment Variables, enable it for the deployment environment, and redeploy.

## Validate and build

```bash
pnpm check
pnpm build
```

The site is a frontend-only static project. Ferrari model specifications are presented as editorial/indicative content rather than an official Ferrari configurator or price list.
