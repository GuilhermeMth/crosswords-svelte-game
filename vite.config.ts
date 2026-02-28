import { sveltekit } from "@sveltejs/kit/vite";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [sveltekit()],
  optimizeDeps: {
    include: ["svelte-fa"],
  },
  ssr: {
    noExternal: ["svelte-fa"],
  },
});
