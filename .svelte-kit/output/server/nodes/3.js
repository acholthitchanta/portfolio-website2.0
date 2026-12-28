

export const index = 3;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/experience/_page.svelte.js')).default;
export const imports = ["_app/immutable/nodes/3.Bo8GMUVv.js","_app/immutable/chunks/Degkgw7g.js"];
export const stylesheets = ["_app/immutable/assets/3.F0kYwpAU.css"];
export const fonts = [];
