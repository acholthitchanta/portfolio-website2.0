export type Contribution = { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 };
export type ContributionData = { contributions: Contribution[]; total: number };

// Remembered for the whole visit, so going back to the projects page doesn't fetch again.
const cache = new Map<string, Promise<ContributionData | null>>();

// Free, no-login API that returns daily GitHub contribution counts for the last year.
// Resolves to null if the service is down, so the page can simply skip the graph.
export function getContributions(user: string): Promise<ContributionData | null> {
	let request = cache.get(user);
	if (!request) {
		request = fetch(`https://github-contributions-api.jogruber.de/v4/${user}?y=last`, {
			signal: AbortSignal.timeout(8000)
		})
			.then((res) => {
				if (!res.ok) throw new Error(`status ${res.status}`);
				return res.json();
			})
			.then((json) => ({ contributions: json.contributions, total: json.total.lastYear }))
			.catch(() => {
				cache.delete(user); // let a later visit try again
				return null;
			});
		cache.set(user, request);
	}
	return request;
}
