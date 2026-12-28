import { bindings, defineConfig } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig(({ mode }) => ({
	worker: {
		name: "deploy-form-test-cf",
		compatibilityDate: "2026-11-10",
		entrypoint,
		// Left out of real deploys, as Syncette does, so that a deploy without it does not fail.
		env: { ADMIN_PASSWORD: mode !== "production" && bindings.secret() },
	},
}));
