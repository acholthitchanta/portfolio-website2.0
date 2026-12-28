// Every image in the posters folder, loaded at build time.
const modules = import.meta.glob('./assets/posters/*.{jpg,jpeg,png,webp}', {
	eager: true,
	import: 'default'
}) as Record<string, string>;

export const posters = Object.entries(modules).map(([path, src]) => ({
	src,
	alt: path.split('/').pop()!.replace(/\.\w+$/, '')
}));
