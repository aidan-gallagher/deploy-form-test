const VERSION = 1;

/** Says whether the password arrived, but never what it is. */
export default {
	fetch(_request, env) {
		const state = !env.ADMIN_PASSWORD ? "not set" : env.ADMIN_PASSWORD.length < 12 ? "too short" : "set";
		return new Response(`Version ${VERSION}. The password is ${state}.\n`);
	},
} satisfies ExportedHandler<{ ADMIN_PASSWORD?: string }>;
