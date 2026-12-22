import { redirect } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

// Old URL (C004): every /icons-animated path moves to /fractalicons/animated, permanently.
export const prerender = false;

export const GET: RequestHandler = ({ params, url }) =>
	redirect(308, `/fractalicons/animated${params.rest ? `/${params.rest}` : ''}${url.search}`);
