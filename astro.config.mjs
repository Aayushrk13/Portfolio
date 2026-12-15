import { defineConfig } from 'astro/config';

const repo = process.env.GITHUB_REPOSITORY ?? '';
const repoName = repo.split('/')[1] ?? '';
const isUserSite = repoName.endsWith('.github.io');

const base = process.env.BASE_PATH || (isUserSite || !repoName ? '/' : `/${repoName}`);
const site = process.env.SITE_URL || `https://aayushrk13.github.io${base === '/' ? '' : base}`;

export default defineConfig({
  site,
  base,
  output: 'static',
});
