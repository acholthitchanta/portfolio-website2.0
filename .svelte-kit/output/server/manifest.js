export const manifest = (() => {
function __memo(fn) {
	let value;
	return () => value ??= (value = fn());
}

return {
	app_dir: "_app",
	app_path: "_app",
	assets: new Set(["fonts/Lato-Black.woff","fonts/Poppins-Regular.woff","robots.txt"]),
	mime_types: {".woff":"font/woff",".txt":"text/plain"},
	client: {start:"_app/immutable/entry/start.D0MJqeGY.js",app:"_app/immutable/entry/app.DkjmrS2K.js",imports:["_app/immutable/entry/start.D0MJqeGY.js","_app/immutable/entry/payload.DSmR2FwN.js","_app/immutable/chunks/Tajvzt7p.js","_app/immutable/chunks/CMdiIsDY.js","_app/immutable/chunks/Degkgw7g.js","_app/immutable/chunks/DrTmJYAl.js","_app/immutable/entry/app.DkjmrS2K.js"],stylesheets:[],fonts:[],uses_env_dynamic_public:false},
	
	nodes: [
		__memo(() => import('./nodes/0.js')),
		__memo(() => import('./nodes/1.js')),
		__memo(() => import('./nodes/2.js')),
		__memo(() => import('./nodes/3.js')),
		__memo(() => import('./nodes/4.js')),
		__memo(() => import('./nodes/5.js'))
	],
	remotes: {
		
	},
	routes: [
		{
			id: "/",
			pattern: /^\/$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 2 },
			endpoint: null
		},
		{
			id: "/experience",
			pattern: /^\/experience\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 3 },
			endpoint: null
		},
		{
			id: "/gallery",
			pattern: /^\/gallery\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 4 },
			endpoint: null
		},
		{
			id: "/projects",
			pattern: /^\/projects\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 5 },
			endpoint: null
		}
	],
	prerendered_routes: new Set([]),
	matchers: async () => {
		return {};
	},
	server_assets: {}
}
})();
