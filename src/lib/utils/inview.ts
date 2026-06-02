const observers = new Map<number, IntersectionObserver>();

function getObserver(threshold: number): IntersectionObserver {
	let observer = observers.get(threshold);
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
			{ threshold }
		);
		observers.set(threshold, observer);
	}
	return observer;
}

export function inview(node: HTMLElement, params: { threshold?: number } = {}) {
	const threshold = params.threshold ?? 0.15;
	const observer = getObserver(threshold);

	observer.observe(node);

	return {
		destroy() {
			observer.unobserve(node);
		}
	};
}
