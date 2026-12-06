import { defineEnvVars } from '@sveltejs/kit/env';
import * as v from 'valibot';

export const variables = defineEnvVars({
	PUBLIC_ENABLE_ANALYTICS: {
		public: true,
		description: 'Whether or not to enable Rybbit Analytics',
		schema: v.pipe(
			v.picklist(['true', 'false'], "Analytics enablement must be 'true' or 'false'"),
			v.transform((value) => value === 'true')
		),
		static: false
	},
	PUBLIC_ANALYTICS_LINK: {
		public: true,
		description: 'The URL used by the analytics server, include the script.js link',
		schema: v.optional(
			v.pipe(v.string(), v.url('Analytics URL must be a valid URL with the script.js file'))
		),
		static: false
	},
	PUBLIC_ANALYTICS_ID: {
		public: true,
		description: 'The unique Site ID used to identify the site for analytics.',
		schema: v.optional(v.pipe(v.string(), v.minLength(1))),
		static: false
	},

	DATABASE_URL: {
		public: false,
		description: 'The database connection string.',
		static: false
	},

	ORIGIN: {
		public: false,
		description: 'The app origin (base URL), e.g. `http://localhost:5173`.',
		static: false
	},
	BETTER_AUTH_SECRET: {
		public: false,
		description:
			'Secret used to sign tokens. For production use 32 characters generated with high entropy. See [Better Auth installation](https://www.better-auth.com/docs/installation).',
		static: false
	},

	MURGID_CLIENT_ID: {
		public: false,
		description: 'The Client ID used for the MurgID Authentication Provider',
		static: false
	},

	MURGID_CLIENT_SECRET: {
		public: false,
		description: 'The Client Secret used for the MurgID Authentication Provider',
		static: false
	},

	MURGID_DISCOVERY_URL: {
		public: false,
		description: 'The OIDC Discovery URL used for the MurgID Authentication Provider',
		static: false
	}
});
