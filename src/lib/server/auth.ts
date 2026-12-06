import {
	ORIGIN,
	BETTER_AUTH_SECRET,
	MURGID_CLIENT_ID,
	MURGID_CLIENT_SECRET,
	MURGID_DISCOVERY_URL
} from '$app/env/private';

import { betterAuth } from 'better-auth/minimal';
import { drizzleAdapter } from 'better-auth/adapters/drizzle';
import { sveltekitCookies } from 'better-auth/svelte-kit';
import { getRequestEvent } from '$app/server';
import { db } from '#lib/server/db/index.ts';
import { genericOAuth } from 'better-auth/plugins';

export const auth = betterAuth({
	baseURL: ORIGIN,
	secret: BETTER_AUTH_SECRET,
	database: drizzleAdapter(db, { provider: 'pg' }),
	emailAndPassword: { enabled: true },
	socialProviders: {},
	plugins: [
		genericOAuth({
			config: [
				{
					providerId: 'murgid',
					clientId: MURGID_CLIENT_ID,
					clientSecret: MURGID_CLIENT_SECRET,
					discoveryUrl: MURGID_DISCOVERY_URL,
					scopes: ['openid', 'profile', 'email', 'groups']
				}
			]
		}),
		sveltekitCookies(getRequestEvent) // make sure this is the last plugin in the array
	]
});
