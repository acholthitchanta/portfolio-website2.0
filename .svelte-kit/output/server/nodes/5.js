

export const index = 5;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/projects/_page.svelte.js')).default;
export const imports = ["_app/immutable/nodes/5.BwKlQ9DR.js","_app/immutable/chunks/Degkgw7g.js"];
export const stylesheets = ["_app/immutable/assets/5.MXn1o_4W.css"];
export const fonts = [];
