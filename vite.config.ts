import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
	plugins: [
		react(),
		tailwindcss(), // Adicione esta linha
		VitePWA({
			registerType: "autoUpdate",
			manifest: {
				name: "Terra Tarô",
				short_name: "Terra Tarô",
				description: "Aplicativo de atendimentos de Tarô",
				theme_color: "#1a1a1a",
				background_color: "#1a1a1a",
				display: "standalone",
				scope: "/",
				start_url: "/",
				icons: [
					{ src: "/icon-192x192.png", sizes: "192x192", type: "image/png" },
					{ src: "/icon-512x512.png", sizes: "512x512", type: "image/png" },
				],
			},
		}),
	],
});
