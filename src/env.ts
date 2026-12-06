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
	}
});
