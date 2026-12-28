
import error from './shared/error-template.js';

export const options = {
	app_template_contains_nonce: false,
	csp: {"mode":"auto","directives":{"upgrade-insecure-requests":false,"block-all-mixed-content":false},"reportOnly":{"upgrade-insecure-requests":false,"block-all-mixed-content":false}},
	csrf_trusted_origins: [],
	service_worker_options: undefined,
	templates: {
		app: ({ head, body, assets, nonce, env }) => "<!doctype html>\n<html lang=\"en\">\n\t<head>\n\t\t<meta charset=\"utf-8\" />\n\t\t<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\" />\n\t\t<meta name=\"text-scale\" content=\"scale\" />\n\n\t\t<meta\n\t\t\tname=\"description\"\n\t\t\tcontent=\"my portfolio website ig\"\n\t\t/>\n\t\t<meta name=\"author\" content=\"Faye Cholthitchanta\" />\n\t\t<meta name=\"color-scheme\" content=\"light dark\" />\n\t\t<meta name=\"theme-color\" content=\"#ffffff\" media=\"(prefers-color-scheme: light)\" />\n\t\t<meta name=\"theme-color\" content=\"#121212\" media=\"(prefers-color-scheme: dark)\" />\n\t\t<meta name=\"format-detection\" content=\"telephone=no\" />\n\n\t\t<meta property=\"og:type\" content=\"website\" />\n\t\t<meta property=\"og:site_name\" content=\"Faye Cholthitchanta\" />\n\t\t<meta property=\"og:title\" content=\"Faye Cholthitchanta\" />\n\t\t<meta\n\t\t\tproperty=\"og:description\"\n\t\t\tcontent=\"my portfolio website ig\"\n\t\t/>\n\t\t<meta property=\"og:locale\" content=\"en_US\" />\n\t\t<meta name=\"twitter:card\" content=\"summary\" />\n\t\t<script>\n\t\t\ttry {\n\t\t\t\tconst saved = localStorage.getItem('theme');\n\t\t\t\tconst dark = saved ? saved === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;\n\t\t\t\tdocument.documentElement.dataset.theme = dark ? 'dark' : 'light';\n\t\t\t} catch {}\n\t\t</script>\n\t\t" + head + "\n\t</head>\n\t<body data-sveltekit-preload-data=\"hover\">\n\t\t<div style=\"display: contents\">" + body + "</div>\n\t</body>\n</html>\n",
		error
	}
};

export async function get_hooks() {
	let handle;
	let handleFetch;
	let handleError;
	let init;
	

	let reroute;
	let transport;
	

	return {
		handle,
		handleFetch,
		handleError,
		init,
		reroute,
		transport
	};
}
