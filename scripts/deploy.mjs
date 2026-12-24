// Publishes to Cloudflare Pages. Preview and live are separate commands, so that a hidden build
// can never replace the live site. Add --dry-run to build and check without publishing.
import { spawnSync } from 'node:child_process';
import { access, readFile } from 'node:fs/promises';

const project = 'cv-auto-repair';
const address = `https://${project}.pages.dev/`;
const [mode, ...flags] = process.argv.slice(2);
const dryRun = flags.includes('--dry-run');

const stop = (message) => {
  console.error(`\nNothing was published. ${message}`);
  process.exit(1);
};

const run = (command, args, env = {}) => {
  const { status } = spawnSync(command, args, { stdio: 'inherit', env: { ...process.env, ...env } });
  if (status !== 0) stop(`"${[command, ...args].join(' ')}" failed.`);
};

const read = (file) => readFile(new URL(`../build/client/${file}`, import.meta.url), 'utf8');

/** True when search engines are told to skip what is at the address now. Follows a redirect to the shop's own domain. */
async function isHiddenNow() {
  let response;
  try {
    response = await fetch(address, { signal: AbortSignal.timeout(15_000) });
  } catch {
    stop(`Could not reach ${address} to see whether the site has launched. Try again.`);
  }
  if (!response.ok) stop(`${address} answered ${response.status}, so it is unclear whether the site has launched. Try again.`);
  return /noindex/i.test(response.headers.get('x-robots-tag') ?? '');
}

/** Checks the files themselves, whatever settings they were built with. */
async function checkBuild(expectHidden) {
  for (const file of ['_headers', 'index.html', 'es/index.html']) {
    const hidden = /noindex/i.test(await read(file));
    if (hidden !== expectHidden) stop(`${file} ${hidden ? 'hides the site from' : 'is open to'} search engines, which is wrong for ${mode}.`);
  }
  if (!expectHidden) {
    await access(new URL('../build/client/sitemap.xml', import.meta.url)).catch(() => stop('The sitemap is missing.'));
  }
}

let branch = 'main';
if (mode === 'preview') {
  // After launch, previews go to their own address and leave the live site alone.
  if (!(await isHiddenNow())) branch = 'preview';
  run('npm', ['run', 'build'], { VITE_SITE_MODE: 'preview' });
  await checkBuild(true);
} else if (mode === 'live') {
  run('npm', ['run', 'build:live']);
  await checkBuild(false);
} else {
  stop('Choose one:\n  npm run deploy:preview   hidden from search engines, with the "Design preview" bar\n  npm run deploy:live      the real site, once the owner has confirmed everything');
}

const where = branch === 'main' ? address : `https://${branch}.${project}.pages.dev/`;
if (dryRun) {
  console.log(`\nDry run: this ${mode} build is ready for ${where}`);
} else {
  run('npx', ['wrangler', 'pages', 'deploy', '--project-name', project, '--branch', branch]);
  console.log(`\nPublished the ${mode} build to ${where}`);
}
