
import error from './shared/error-template.js';

export const options = {
	app_template_contains_nonce: false,
	csp: {"mode":"auto","directives":{"upgrade-insecure-requests":false,"block-all-mixed-content":false},"reportOnly":{"upgrade-insecure-requests":false,"block-all-mixed-content":false}},
	csrf_trusted_origins: [],
	service_worker_options: undefined,
	templates: {
		app: ({ head, body, assets, nonce, env }) => "<!doctype html>\r\n<html lang=\"en\">\r\n\t<head>\r\n\t\t<meta charset=\"utf-8\" />\r\n\t\t<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\" />\r\n\t\t<meta name=\"text-scale\" content=\"scale\" />\r\n\r\n\t\t<meta\r\n\t\t\tname=\"description\"\r\n\t\t\tcontent=\"my portfolio website ig\"\r\n\t\t/>\r\n\t\t<meta name=\"author\" content=\"Faye Cholthitchanta\" />\r\n\t\t<meta name=\"color-scheme\" content=\"light dark\" />\r\n\t\t<meta name=\"theme-color\" content=\"#ffffff\" media=\"(prefers-color-scheme: light)\" />\r\n\t\t<meta name=\"theme-color\" content=\"#121212\" media=\"(prefers-color-scheme: dark)\" />\r\n\t\t<meta name=\"format-detection\" content=\"telephone=no\" />\r\n\r\n\t\t<meta property=\"og:type\" content=\"website\" />\r\n\t\t<meta property=\"og:site_name\" content=\"Faye Cholthitchanta\" />\r\n\t\t<meta property=\"og:title\" content=\"Faye Cholthitchanta\" />\r\n\t\t<meta\r\n\t\t\tproperty=\"og:description\"\r\n\t\t\tcontent=\"my portfolio website ig\"\r\n\t\t/>\r\n\t\t<meta property=\"og:locale\" content=\"en_US\" />\r\n\t\t<meta name=\"twitter:card\" content=\"summary\" />\r\n\t\t<script>\r\n\t\t\ttry {\r\n\t\t\t\tconst saved = localStorage.getItem('theme');\r\n\t\t\t\tconst dark = saved ? saved === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;\r\n\t\t\t\tdocument.documentElement.dataset.theme = dark ? 'dark' : 'light';\r\n\t\t\t} catch {}\r\n\t\t</script>\r\n\t\t" + head + "\r\n\t</head>\r\n\t<body data-sveltekit-preload-data=\"hover\">\r\n\t\t<div style=\"display: contents\">" + body + "</div>\r\n\t</body>\r\n</html>\r\n",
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
