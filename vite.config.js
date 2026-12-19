import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = fileURLToPath(new URL(".", import.meta.url));

export default defineConfig({
  base: "/semester-project-2/",
  plugins: [tailwindcss()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        createListing: resolve(__dirname, "src/pages/create-listing.html"),
        editListing: resolve(__dirname, "src/pages/edit-listing.html"),
        editProfile: resolve(__dirname, "src/pages/edit-profile.html"),
        listingDetails: resolve(__dirname, "src/pages/listing-details.html"),
        login: resolve(__dirname, "src/pages/login.html"),
        profile: resolve(__dirname, "src/pages/profile.html"),
        register: resolve(__dirname, "src/pages/register.html"),
      },
    },
  },
});
