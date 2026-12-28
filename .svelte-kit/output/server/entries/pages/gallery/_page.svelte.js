import { a as head, i as ensure_array_like } from "../../../chunks/server.js";
import { n as posters, t as PosterImage } from "../../../chunks/PosterImage.js";
// src/routes/gallery/+page.svelte
function _page($$renderer) {
	head("16h6p05", $$renderer, ($$renderer) => {
		$$renderer.title(($$renderer) => {
			$$renderer.push(`<title>GALLERY</title>`);
		});
	});
	$$renderer.push(`<div class="grid svelte-16h6p05"><!--[-->`);
	const each_array = ensure_array_like(posters);
	for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
		let poster = each_array[$$index];
		$$renderer.push(`<div class="item svelte-16h6p05">`);
		PosterImage($$renderer, {
			src: poster.src,
			alt: poster.alt
		});
		$$renderer.push(`<!----></div>`);
	}
	$$renderer.push(`<!--]--></div>`);
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map