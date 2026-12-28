import { a as head, i as ensure_array_like, n as attr_style, r as derived, s as stringify } from "../../chunks/server.js";
import { n as posters, t as PosterImage } from "../../chunks/PosterImage.js";
// src/lib/PosterCarousel.svelte
function PosterCarousel($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const MIN_ITEM_WIDTH = 200;
		const EXTRA_POSTERS = 1;
		const MIN_VISIBLE = 2;
		let availableWidth = 0;
		let startIndex = 0;
		const GAP = derived(() => 10);
		const visibleCount = derived(() => Math.max(MIN_VISIBLE, Math.floor((availableWidth + GAP()) / (MIN_ITEM_WIDTH + GAP())) + EXTRA_POSTERS));
		const itemWidth = derived(() => MIN_ITEM_WIDTH);
		const canScroll = derived(() => posters.length > visibleCount());
		const extended = derived(() => canScroll() ? [
			...posters.slice(-visibleCount()),
			...posters,
			...posters.slice(0, visibleCount())
		] : posters);
		$$renderer.push(`<div class="viewport svelte-1p93ceo" role="region" aria-label="Posters"><div class="track svelte-1p93ceo"${attr_style("", {
			"--item-width": `${stringify(itemWidth())}px`,
			"--gap": `${stringify(GAP())}px`,
			transform: `translateX(-${stringify(startIndex * (itemWidth() + GAP()))}px)`,
			transition: void 0
		})}><!--[-->`);
		const each_array = ensure_array_like(extended());
		for (let i = 0, $$length = each_array.length; i < $$length; i++) {
			let poster = each_array[i];
			$$renderer.push(`<div class="item svelte-1p93ceo">`);
			PosterImage($$renderer, {
				src: poster.src,
				alt: poster.alt
			});
			$$renderer.push(`<!----></div>`);
		}
		$$renderer.push(`<!--]--></div></div>`);
	});
}
// src/routes/+page.svelte
function _page($$renderer) {
	head("1uha8ag", $$renderer, ($$renderer) => {
		$$renderer.title(($$renderer) => {
			$$renderer.push(`<title>Faye Cholthitchanta</title>`);
		});
	});
	$$renderer.push(`<div><h1>Faye Cholthitchanta</h1> <p>Hi, I'm Faye! I'm a college freshman studying computer science. My interests revolve around computational mathematics, creative problem solving, and challenging my beliefs through difficult conversations with those around me. In my free time, I like to run, play music, and design posters.</p></div> `);
	PosterCarousel($$renderer, {});
	$$renderer.push(`<!---->`);
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map