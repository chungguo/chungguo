// Worker entry: Astro's fetch handler plus EmDash's scheduled() handler, which
// the Cron Trigger in wrangler.jsonc drives. EmDashWorker as the default export
// is what makes scheduled Workers Cache purges work, and the named exports
// back co-editing rooms (EmDashRoom) and sandboxed plugins (PluginBridge).
export {
	EmDashWorker as default,
	EmDashRoom,
	EmDashRoomSite,
	PluginBridge,
} from "@emdash-cms/cloudflare/worker";
