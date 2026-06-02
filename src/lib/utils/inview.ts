const observers = new Map<string, IntersectionObserver>();

function getObserver(threshold: number, rootMargin: string): IntersectionObserver {
	const key = `${threshold}|${rootMargin}`;
	let observer = observers.get(key);
	if (!observer) {
		observer = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (entry.isIntersecting) {
						entry.target.classList.add('visible');
						observer!.unobserve(entry.target);
					}
				});
			},
			{ threshold, rootMargin }
		);
		observers.set(key, observer);
	}
	return observer;
}

export function inview(
	node: HTMLElement,
	params: { threshold?: number; rootMargin?: string } = {}
) {
	const threshold = params.threshold ?? 0;
	const rootMargin = params.rootMargin ?? '0px 0px -10% 0px';
	const observer = getObserver(threshold, rootMargin);

	observer.observe(node);

	return {
		destroy() {
			observer.unobserve(node);
		}
	};
}
