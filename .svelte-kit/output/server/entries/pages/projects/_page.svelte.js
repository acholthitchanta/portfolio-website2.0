import { a as head, f as escape_html, i as ensure_array_like, l as attr, r as derived } from "../../../chunks/server.js";
import "../../../chunks/index-server.js";
// src/lib/ContributionGraph.svelte
function ContributionGraph($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { user } = $$props;
		const contributions = derived(() => []);
		derived(() => 0);
		const parse = (date) => /* @__PURE__ */ new Date(`${date}T00:00:00Z`);
		derived(() => {
			const result = [];
			if (!contributions().length) return result;
			let week = Array(parse(contributions()[0].date).getUTCDay()).fill(null);
			for (const day of contributions()) {
				week.push(day);
				if (week.length === 7) {
					result.push(week);
					week = [];
				}
			}
			if (week.length) result.push(week);
			return result;
		});
		{
			$$renderer.push(`<!--[0--><aside class="graph skeleton svelte-xhvrn1" aria-busy="true" aria-label="Loading GitHub contributions"><span class="summary placeholder-text svelte-xhvrn1"></span> <div class="weeks svelte-xhvrn1"><!--[-->`);
			const each_array = ensure_array_like(Array(53));
			for (let i = 0, $$length = each_array.length; i < $$length; i++) {
				each_array[i];
				$$renderer.push(`<div class="week svelte-xhvrn1"><!--[-->`);
				const each_array_1 = ensure_array_like(Array(7));
				for (let j = 0, $$length = each_array_1.length; j < $$length; j++) {
					each_array_1[j];
					$$renderer.push(`<span class="day svelte-xhvrn1"></span>`);
				}
				$$renderer.push(`<!--]--></div>`);
			}
			$$renderer.push(`<!--]--></div> <div class="legend svelte-xhvrn1"><span class="placeholder-text short svelte-xhvrn1"></span></div></aside>`);
		}
		$$renderer.push(`<!--]--> `);
		$$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]-->`);
	});
}
// src/routes/projects/+page.svelte
function _page($$renderer) {
	const projects = [
		{
			title: "Solis and Luna Arts",
			href: "https://solisandlunaarts.com",
			description: "Rebuilt the website for a 501(c)(3) that uses therapeutic arts to bring joy and companionship to patients. Migrated from EJS + Firebase to React, Vite, Node.js, and Supabase, with an admin dashboard for staff to write blog posts and an interactive chapter map.",
			meta: "June 2026 - Present"
		},
		{
			title: "Ride Within Reach",
			href: "https://ridewithinreach.org",
			description: "Built the website for a nonprofit expanding mountain bike access for youth in Northwest Arkansas, including program pages, an auto-scrolling sponsor carousel, and ways to donate, partner, and volunteer.",
			meta: "August 2026"
		},
		{
			title: "ProViolin",
			href: "https://github.com/acholthitchanta/ProViolin",
			description: "A computer vision application that corrects violin form. 3rd place at the University of Arkansas ACM Hackathon.",
			meta: "April 2026"
		},
		{
			title: "Localized",
			href: "https://github.com/acholthitchanta/localized",
			description: "A platform for discovering and supporting local businesses through listings, reviews, and coupons, with authentication and search and filtering. 3rd place at FBLA State Coding & Programming.",
			meta: "March 2026"
		}
	];
	head("rqn88j", $$renderer, ($$renderer) => {
		$$renderer.title(($$renderer) => {
			$$renderer.push(`<title>Projects</title>`);
		});
	});
	$$renderer.push(`<div class="layout svelte-rqn88j"><ul class="projects svelte-rqn88j"><!--[-->`);
	const each_array = ensure_array_like(projects);
	for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
		let project = each_array[$$index];
		$$renderer.push(`<li><a${attr("href", project.href)} target="_blank" rel="noopener noreferrer" class="project svelte-rqn88j"><div class="text svelte-rqn88j"><div class="heading svelte-rqn88j"><h2 class="svelte-rqn88j">${escape_html(project.title)}</h2> <span class="meta svelte-rqn88j">${escape_html(project.meta)}</span></div> <p class="description svelte-rqn88j">${escape_html(project.description)}</p></div> <svg class="arrow svelte-rqn88j" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"></path></svg></a></li>`);
	}
	$$renderer.push(`<!--]--></ul> `);
	ContributionGraph($$renderer, { user: "acholthitchanta" });
	$$renderer.push(`<!----></div>`);
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map