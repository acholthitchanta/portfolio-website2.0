export type Contribution = { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 };
export type ContributionData = { contributions: Contribution[]; total: number };

const cache = new Map<string, Promise<ContributionData | null>>();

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
				cache.delete(user);
				return null;
			});
		cache.set(user, request);
	}
	return request;
}
