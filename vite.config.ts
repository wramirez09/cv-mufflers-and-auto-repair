import { reactRouter } from '@react-router/dev/vite';
import { defineConfig, loadEnv } from 'vite';
import { siteMode } from './scripts/site-mode.ts';

export default defineConfig(({ mode }) => {
  siteMode(loadEnv(mode, import.meta.dirname)); // stops on a bad value before anything is built
  return { plugins: [reactRouter()] };
});
