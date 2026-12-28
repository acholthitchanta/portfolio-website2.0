import { a as head, f as escape_html, i as ensure_array_like } from "../../../chunks/server.js";
// src/routes/experience/+page.svelte
function _page($$renderer) {
	const sections = [{
		heading: "Education",
		entries: [{
			title: "Stanford University",
			org: "B.S. in Computer Science · Stanford, CA",
			dates: "Sept 2026 – June 2030"
		}]
	}, {
		heading: "Work",
		entries: [
			{
				title: "Incoming Software Engineer Intern",
				org: "J.B. Hunt Transport Services · Lowell, AR",
				dates: "Summer 2027"
			},
			{
				title: "Chief Tech and Impact Officer",
				org: "Solis and Luna Arts · Los Angeles, CA",
				dates: "Dec 2025 – Present",
				description: "Maintain and develop the organization's website and digital infrastructure, improving usability and performance. Design digital outreach materials and analyze growth metrics to support engagement strategy."
			},
			{
				title: "Research Assistant",
				org: "MonArk Quantum Foundry, University of Arkansas · Fayetteville, AR",
				dates: "Aug 2025 – Mar 2026",
				description: "Developed software for an autonomous 2D materials processing pipeline. Built control interfaces for exfoliator and gantry robots with Python and Flask, integrated Arduino, Teknic ClearCore, and Duet 3D controllers, and used ScopeFoundry to connect lab hardware to real-time control software."
			}
		]
	}];
	head("p8n5lx", $$renderer, ($$renderer) => {
		$$renderer.title(($$renderer) => {
			$$renderer.push(`<title>Experience</title>`);
		});
	});
	$$renderer.push(`<!--[-->`);
	const each_array = ensure_array_like(sections);
	for (let $$index_1 = 0, $$length = each_array.length; $$index_1 < $$length; $$index_1++) {
		let section = each_array[$$index_1];
		$$renderer.push(`<section class="svelte-p8n5lx"><h2 class="svelte-p8n5lx">${escape_html(section.heading)}</h2> <ul class="entries svelte-p8n5lx"><!--[-->`);
		const each_array_1 = ensure_array_like(section.entries);
		for (let $$index = 0, $$length = each_array_1.length; $$index < $$length; $$index++) {
			let entry = each_array_1[$$index];
			$$renderer.push(`<li><div class="entry svelte-p8n5lx"><div class="row svelte-p8n5lx"><h3 class="svelte-p8n5lx">${escape_html(entry.title)}</h3> <span class="dates svelte-p8n5lx">${escape_html(entry.dates)}</span></div> <p class="org svelte-p8n5lx">${escape_html(entry.org)}</p> `);
			if (entry.description) $$renderer.push(`<!--[0--><p class="description svelte-p8n5lx">${escape_html(entry.description)}</p>`);
			else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--></div></li>`);
		}
		$$renderer.push(`<!--]--></ul></section>`);
	}
	$$renderer.push(`<!--]-->`);
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map