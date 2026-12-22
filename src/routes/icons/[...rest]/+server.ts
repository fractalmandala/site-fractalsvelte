import { redirect } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

// Old URL (C004): every /icons path moves to /fractalicons/icons, permanently.
export const prerender = false;

export const GET: RequestHandler = ({ params, url }) =>
	redirect(308, `/fractalicons/icons${params.rest ? `/${params.rest}` : ''}${url.search}`);
