import { a as head, f as escape_html, i as ensure_array_like, l as attr, n as attr_style, s as stringify, t as attr_class, u as clsx } from "../../chunks/server.js";
import { t as page } from "../../chunks/state.js";
import "../../chunks/index-server.js";
// src/lib/assets/favicon.svg
var favicon_default = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20xmlns:xlink='http://www.w3.org/1999/xlink'%20width='2000'%20zoomAndPan='magnify'%20viewBox='0%200%201500%201499.999933'%20height='2000'%20preserveAspectRatio='xMidYMid%20meet'%20version='1.0'%3e%3cdefs%3e%3cg/%3e%3cclipPath%20id='46285aa7c5'%3e%3crect%20x='0'%20width='876'%20y='0'%20height='1500'/%3e%3c/clipPath%3e%3cclipPath%20id='eef2d60f3b'%3e%3crect%20x='0'%20width='1059'%20y='0'%20height='1500'/%3e%3c/clipPath%3e%3c/defs%3e%3cg%20transform='matrix(1,%200,%200,%201,%200,%200.000000000000112861)'%3e%3cg%20clip-path='url(%2346285aa7c5)'%3e%3cg%20fill='%23000000'%20fill-opacity='1'%3e%3cg%20transform='translate(-95.735306,%201390.284159)'%3e%3cg%3e%3cpath%20d='M%20915.46875%20-1278%20L%20915.46875%20-1071.09375%20L%20382.671875%20-1071.09375%20L%20382.671875%20-743.359375%20L%20790.96875%20-743.359375%20L%20790.96875%20-540.125%20L%20382.671875%20-540.125%20L%20382.671875%200%20L%20126.34375%200%20L%20126.34375%20-1278%20Z%20M%20915.46875%20-1278%20'/%3e%3c/g%3e%3c/g%3e%3c/g%3e%3c/g%3e%3c/g%3e%3cg%20transform='matrix(1,%200,%200,%201,%20441,%200.000000000000112861)'%3e%3cg%20clip-path='url(%23eef2d60f3b)'%3e%3cg%20fill='%23000000'%20fill-opacity='1'%3e%3cg%20transform='translate(1.017886,%201377.524775)'%3e%3cg%3e%3cpath%20d='M%2051.546875%20-515.53125%20C%2051.546875%20-616.664062%2074.375%20-707.25%20120.03125%20-787.28125%20C%20165.695312%20-867.3125%20228.050781%20-929.664062%20307.09375%20-974.34375%20C%20386.144531%20-1019.019531%20474.769531%20-1041.359375%20572.96875%20-1041.359375%20C%20687.863281%20-1041.359375%20788.515625%20-1011.898438%20874.921875%20-952.984375%20C%20961.335938%20-894.066406%201021.726562%20-812.566406%201056.09375%20-708.484375%20L%20818.953125%20-708.484375%20C%20795.390625%20-757.578125%20762.25%20-794.398438%20719.53125%20-818.953125%20C%20676.8125%20-843.503906%20627.46875%20-855.78125%20571.5%20-855.78125%20C%20511.601562%20-855.78125%20458.332031%20-841.785156%20411.6875%20-813.796875%20C%20365.039062%20-785.804688%20328.707031%20-746.28125%20302.6875%20-695.21875%20C%20276.664062%20-644.164062%20263.65625%20-584.269531%20263.65625%20-515.53125%20C%20263.65625%20-447.769531%20276.664062%20-388.113281%20302.6875%20-336.5625%20C%20328.707031%20-285.007812%20365.039062%20-245.238281%20411.6875%20-217.25%20C%20458.332031%20-189.269531%20511.601562%20-175.28125%20571.5%20-175.28125%20C%20627.46875%20-175.28125%20676.8125%20-187.800781%20719.53125%20-212.84375%20C%20762.25%20-237.882812%20795.390625%20-274.953125%20818.953125%20-324.046875%20L%201056.09375%20-324.046875%20C%201021.726562%20-218.972656%20961.582031%20-137.222656%20875.65625%20-78.796875%20C%20789.738281%20-20.367188%20688.84375%208.84375%20572.96875%208.84375%20C%20474.769531%208.84375%20386.144531%20-13.492188%20307.09375%20-58.171875%20C%20228.050781%20-102.859375%20165.695312%20-164.96875%20120.03125%20-244.5%20C%2074.375%20-324.039062%2051.546875%20-414.382812%2051.546875%20-515.53125%20Z%20M%2051.546875%20-515.53125%20'/%3e%3c/g%3e%3c/g%3e%3c/g%3e%3c/g%3e%3c/g%3e%3c/svg%3e";
// src/lib/assets/linkedin.svg
var linkedin_default = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='20.83%2020.83%20108.34%20108.34'%3e%3cpath%20fill='%23000000'%20d='M%20129.167969%20129.167969%20L%20106.90625%20129.167969%20L%20106.90625%2091.253906%20C%20106.90625%2080.859375%20102.957031%2075.050781%2094.730469%2075.050781%20C%2085.78125%2075.050781%2081.105469%2081.097656%2081.105469%2091.253906%20L%2081.105469%20129.167969%20L%2059.652344%20129.167969%20L%2059.652344%2056.945312%20L%2081.105469%2056.945312%20L%2081.105469%2066.671875%20C%2081.105469%2066.671875%2087.554688%2054.738281%20102.878906%2054.738281%20C%20118.199219%2054.738281%20129.167969%2064.09375%20129.167969%2083.441406%20Z%20M%2034.0625%2047.488281%20C%2026.753906%2047.488281%2020.832031%2041.519531%2020.832031%2034.160156%20C%2020.832031%2026.800781%2026.753906%2020.832031%2034.0625%2020.832031%20C%2041.367188%2020.832031%2047.285156%2026.800781%2047.285156%2034.160156%20C%2047.285156%2041.519531%2041.367188%2047.488281%2034.0625%2047.488281%20Z%20M%2022.984375%20129.167969%20L%2045.351562%20129.167969%20L%2045.351562%2056.945312%20L%2022.984375%2056.945312%20Z'/%3e%3c/svg%3e";
// src/lib/assets/github.svg
var github_default = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='1%201%2020%2022'%20fill='none'%20stroke='%23000000'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3cpath%20d='M15%2022v-4a4.8%204.8%200%200%200-1-3.5c3%200%206-2%206-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35%200-3.5%200%200-1%200-3%201.5-2.64-.5-5.36-.5-8%200C6%202%205%202%205%202c-.3%201.15-.3%202.35%200%203.5A5.403%205.403%200%200%200%204%209c0%203.5%203%205.5%206%205.5-.39.49-.68%201.05-.85%201.65-.17.6-.22%201.23-.15%201.85v4'/%3e%3cpath%20d='M9%2018c-4.51%202-5-2-7-2'/%3e%3c/svg%3e";
// src/lib/assets/mail.svg
var mail_default = "data:image/svg+xml,%3c?xml%20version='1.0'%20encoding='utf-8'?%3e%3c!DOCTYPE%20svg%20PUBLIC%20'-//W3C//DTD%20SVG%201.1//EN'%20'http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd'%3e%3csvg%20version='1.1'%20id='_x32_'%20xmlns='http://www.w3.org/2000/svg'%20xmlns:xlink='http://www.w3.org/1999/xlink'%20viewBox='0%2068.828%20512%20374.344'%20xml:space='preserve'%3e%3cstyle%20type='text/css'%3e%3c![CDATA[%20.st0{fill:%23000000;}%20]]%3e%3c/style%3e%3cg%3e%3cpath%20class='st0'%20d='M496.563,68.828H15.438C6.922,68.828,0,75.75,0,84.281v30.391l256,171.547l256-171.563V84.281%20C512,75.75,505.078,68.828,496.563,68.828z'/%3e%3cpath%20class='st0'%20d='M0,178.016v203.391c0,34.125,27.641,61.766,61.781,61.766h388.438c34.141,0,61.781-27.641,61.781-61.766V178%20L256,349.563L0,178.016z'/%3e%3c/g%3e%3c/svg%3e";
// src/lib/assets/instagram.svg
var instagram_default = "/_app/immutable/assets/instagram.DwmZPwi9.svg";
// src/lib/assets/youtube.svg
var youtube_default = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='1.18%2017.18%20147.65%20103.36'%3e%3cpath%20fill='%23000000'%20fill-rule='evenodd'%20d='M%20145.738281%2033.316406%20C%20144.035156%2026.957031%20139.039062%2021.960938%20132.683594%2020.261719%20C%20121.175781%2017.175781%2075%2017.175781%2075%2017.175781%20C%2075%2017.175781%2028.828125%2017.175781%2017.316406%2020.261719%20C%2010.960938%2021.960938%205.964844%2026.957031%204.261719%2033.316406%20C%201.175781%2044.824219%201.175781%2068.855469%201.175781%2068.855469%20C%201.175781%2068.855469%201.175781%2092.882812%204.261719%20104.394531%20C%205.964844%20110.75%2010.960938%20115.746094%2017.316406%20117.445312%20C%2028.828125%20120.535156%2075%20120.535156%2075%20120.535156%20C%2075%20120.535156%20121.175781%20120.535156%20132.683594%20117.445312%20C%20139.039062%20115.746094%20144.035156%20110.75%20145.738281%20104.394531%20C%20148.824219%2092.882812%20148.824219%2068.855469%20148.824219%2068.855469%20C%20148.824219%2068.855469%20148.8125%2044.824219%20145.738281%2033.316406%20Z%20M%2060.222656%2091%20L%2098.578125%2068.855469%20L%2060.222656%2046.710938%20Z'/%3e%3c/svg%3e";
// src/lib/Nav.svelte
function Nav($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const socials = [
			{
				href: "mailto:fayechol@stanford.edu",
				label: "Email",
				icon: mail_default
			},
			{
				href: "https://www.instagram.com/acholthitchanta",
				label: "Instagram",
				icon: instagram_default
			},
			{
				href: "https://www.linkedin.com/in/faye-cholthitchanta-971391363/",
				label: "LinkedIn",
				icon: linkedin_default
			},
			{
				href: "https://github.com/acholthitchanta",
				label: "GitHub",
				icon: github_default
			},
			{
				href: "https://www.youtube.com/@acholthitchanta",
				label: "YouTube",
				icon: youtube_default
			}
		];
		let menuOpen = false;
		const pages = [
			{
				href: "/",
				label: "home"
			},
			{
				href: "/experience",
				label: "experience"
			},
			{
				href: "/projects",
				label: "projects"
			},
			{
				href: "/gallery",
				label: "gallery"
			}
		];
		$$renderer.push(`<nav${attr_class(clsx({ open: menuOpen }), "svelte-fkvc1s")}><div class="pages svelte-fkvc1s" id="nav-pages"><!--[-->`);
		const each_array = ensure_array_like(pages);
		for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
			let { href, label } = each_array[$$index];
			$$renderer.push(`<a${attr("href", href)} class="page svelte-fkvc1s"${attr("aria-current", (href === "/" ? page.url.pathname === "/" : page.url.pathname.startsWith(href)) ? "page" : void 0)}>${escape_html(label)}</a>`);
		}
		$$renderer.push(`<!--]--></div> <div class="links svelte-fkvc1s"><!--[-->`);
		const each_array_1 = ensure_array_like(socials);
		for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
			let { href, label, icon } = each_array_1[$$index_1];
			$$renderer.push(`<a${attr("href", href)} class="social svelte-fkvc1s"${attr("aria-label", label)}${attr("target", href.startsWith("mailto:") ? void 0 : "_blank")}${attr("rel", href.startsWith("mailto:") ? void 0 : "noopener noreferrer")}><span class="icon svelte-fkvc1s"${attr_style("", { "--icon": `url("${stringify(icon)}")` })}></span></a>`);
		}
		$$renderer.push(`<!--]--> <button class="theme-toggle svelte-fkvc1s"${attr("aria-label", "Switch to dark mode")}>`);
		$$renderer.push(`<!--[-1--><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-fkvc1s"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>`);
		$$renderer.push(`<!--]--></button></div> <button class="menu-button svelte-fkvc1s"${attr("aria-label", "Open menu")}${attr("aria-expanded", menuOpen)} aria-controls="nav-pages"><span class="svelte-fkvc1s"></span> <span class="svelte-fkvc1s"></span> <span class="svelte-fkvc1s"></span></button> `);
		$$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></nav>`);
	});
}
// src/lib/Footer.svelte
function Footer($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const year = (/* @__PURE__ */ new Date()).getFullYear();
		$$renderer.push(`<footer class="svelte-9sff3o"><p class="svelte-9sff3o">© ${escape_html(year)} Faye Cholthitchanta</p> <p class="svelte-9sff3o">Built with ${escape_html([
			"SvelteKit",
			"TypeScript",
			"and Vite"
		].join(", "))}</p></footer>`);
	});
}
// src/routes/+layout.svelte
function _layout($$renderer, $$props) {
	let { children } = $$props;
	head("12qhfyh", $$renderer, ($$renderer) => {
		$$renderer.push(`<link rel="icon"${attr("href", favicon_default)}/>`);
	});
	$$renderer.push(`<div class="shell svelte-12qhfyh">`);
	Nav($$renderer, {});
	$$renderer.push(`<!----> <main class="svelte-12qhfyh">`);
	children($$renderer);
	$$renderer.push(`<!----></main> `);
	Footer($$renderer, {});
	$$renderer.push(`<!----></div>`);
}
export { _layout as default };

//# sourceMappingURL=_layout.svelte.js.map