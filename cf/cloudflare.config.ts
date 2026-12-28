import { bindings, defineConfig } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig({
	worker: {
		name: "deploy-form-test-cf",
		compatibilityDate: "2026-11-10",
		entrypoint,
		env: { ADMIN_PASSWORD: bindings.secret() },
	},
});
