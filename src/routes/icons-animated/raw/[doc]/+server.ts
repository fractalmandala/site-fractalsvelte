import { error } from '@sveltejs/kit';
import { findRawMarkdown } from '#lib/docs/icons-animated-docs.js';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = ({ params }) => {
	const markdown = findRawMarkdown(params.doc);
	if (markdown === undefined) error(404, 'No such doc');

	return new Response(markdown, { headers: { 'content-type': 'text/markdown; charset=utf-8' } });
};
