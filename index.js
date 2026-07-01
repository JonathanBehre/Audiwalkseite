const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!reduceMotion) {
	const transitionDurationMs = 1000;
	const stepDurationMs = 30000;
	let nextSlide = 1;

	const applySlide = (slide) => {
		document.body.dataset.slide = String(slide);
	};

	const resetToStart = () => {
		document.body.classList.add('background-resetting');
		applySlide(0);

		window.requestAnimationFrame(() => {
			document.body.classList.remove('background-resetting');
		});
	};

	applySlide(0);

	window.setInterval(() => {
		applySlide(nextSlide);

		if (nextSlide === 3) {
			window.setTimeout(resetToStart, transitionDurationMs);
			nextSlide = 1;
			return;
		}

		nextSlide += 1;
	}, stepDurationMs);
}
