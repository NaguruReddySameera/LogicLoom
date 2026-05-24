import react from "@vitejs/plugin-react";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const srcDir = path.resolve(__dirname, "src");

const apiTarget = "http://localhost:3001";

function proxyToApi() {
  return {
    target: apiTarget,
    changeOrigin: true,
    configure(proxy) {
      proxy.on("error", (err, _req, res) => {
        const code = err?.code || err?.message || "proxy error";
        console.error("[vite] API proxy:", code);
        if (res && typeof res.writeHead === "function" && !res.headersSent) {
          res.writeHead(502, { "Content-Type": "application/json" });
          res.end(
            JSON.stringify({
              error:
                "API server is not running on port 3001. Use `npm run dev` (starts API + Vite), or run `npm run server` in another terminal.",
            })
          );
        }
      });
    },
  };
}

export default defineConfig({
  logLevel: "error",
  plugins: [react()],
  resolve: {
    alias: {
      "@": srcDir,
    },
  },
  server: {
    proxy: {
      "/api": proxyToApi(),
      "/uploads": proxyToApi(),
    },
  },
});
