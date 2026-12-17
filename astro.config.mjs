
import { defineConfig } from 'astro/config';

const site = process.env.SITE_URL || "https://aayushrk13.github.io";
const base = process.env.BASE_PATH || "/Portfolio";

export default defineConfig({
  site,
  base,
});

