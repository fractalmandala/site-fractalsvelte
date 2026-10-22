// /icons-animated/docs/<slug>.md serves the doc's markdown source.
export const reroute = ({ url }: { url: URL }) => {
	const match = /^\/icons-animated\/docs\/([^/]+)\.md$/.exec(url.pathname);
	if (match) return `/icons-animated/raw/${match[1]}`;
};
