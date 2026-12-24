import type { Config } from '@react-router/dev/config';
import { finishBuild } from './scripts/finish-build';

export default {
  ssr: false,
  // `/404` matches the catch-all route. finishBuild turns it into the 404.html that Cloudflare Pages looks for.
  prerender: ['/', '/es/', '/404'],
  buildEnd: ({ reactRouterConfig, viteConfig }) => finishBuild(reactRouterConfig.buildDirectory, viteConfig.env),
} satisfies Config;
