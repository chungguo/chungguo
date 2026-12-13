import cloudflare from "@astrojs/cloudflare";
import react from "@astrojs/react";
import { cacheCloudflare } from "@astrojs/cloudflare/cache";
import { d1, r2 } from "@emdash-cms/cloudflare";
import { formsPlugin } from "@emdash-cms/plugin-forms";
import webhookNotifier from "@emdash-cms/plugin-webhook-notifier";
import { mathPlugin } from "./src/plugins/math/index.ts";
import { defineConfig, fontProviders } from "astro/config";
import emdash from "emdash/astro";

// The cache policy every public route shares.
const cached = (tags) => ({ maxAge: 300, swr: 86_400, tags });

export default defineConfig({
	site: 'https://chungguo.me',
	output: "server",
	adapter: cloudflare(),
	prefetch: {
		defaultStrategy: "hover",
		prefetchAll: true,
	},
	// Workers Cache in front of the Worker. EmDash purges these entries by tag
	// when content changes, so published edits show up within seconds.
	cache: {
		provider: cacheCloudflare(),
	},
	// Every public route gets an explicit rule. Tags name the collections a
	// route renders, which is what EmDash invalidates on write.
	routeRules: {
		"/": cached(["posts", "pages"]),
		"/posts": cached(["posts"]),
		"/posts/[slug]": cached(["posts"]),
		"/pages/[slug]": cached(["pages"]),
		"/category/[slug]": cached(["posts"]),
		"/tag/[slug]": cached(["posts"]),
		"/rss.xml": cached(["posts"]),
	},
	image: {
		layout: "constrained",
		responsiveStyles: true,
	},
	integrations: [
		react(),
		emdash({
			siteUrl: "https://chungguo.me",
			database: d1({ binding: "DB", session: "auto", coalesce: true }),
			storage: r2({ binding: "MEDIA" }),
			// Cached pages are shared per URL, so the editor toolbar must be
			// delivered client-side or an editor gets the anonymous variant.
			toolbar: "client",
			coEditing: true,
			plugins: [webhookNotifier, formsPlugin(), mathPlugin()],
		}),
	],
	fonts: [
		{
			provider: fontProviders.google(),
			name: "Inter",
			cssVariable: "--font-body",
			weights: [400, 500, 600, 700],
			fallbacks: ["sans-serif"],
		},
		{
			provider: fontProviders.google(),
			name: "JetBrains Mono",
			cssVariable: "--font-mono",
			weights: [400, 500],
			fallbacks: ["monospace"],
		},
	],
	devToolbar: { enabled: false },
});
