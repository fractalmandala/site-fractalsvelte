// /fractalicons/animated/docs/<slug>.md serves the doc's markdown source.
export const reroute = ({ url }: { url: URL }) => {
	const match = /^\/fractalicons\/animated\/docs\/([^/]+)\.md$/.exec(url.pathname);
	if (match) return `/fractalicons/animated/raw/${match[1]}`;
};
