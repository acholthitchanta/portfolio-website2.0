import { l as attr, t as attr_class, u as clsx } from "./server.js";
var posters = Object.entries(/* #__PURE__ */ Object.assign({
	"./assets/posters/Sade.jpg": "/_app/immutable/assets/Sade.IUYaWVDh.jpg",
	"./assets/posters/Tv girl.jpg": "/_app/immutable/assets/Tv%20girl.BqiXoWY-.jpg",
	"./assets/posters/adrianne lenker.jpg": "/_app/immutable/assets/adrianne%20lenker.CKY2Q0It.jpg",
	"./assets/posters/american football.jpg": "/_app/immutable/assets/american%20football.xf64SQxT.jpg",
	"./assets/posters/anri timely.jpg": "/_app/immutable/assets/anri%20timely.7V0jvAwS.jpg",
	"./assets/posters/ants from up there.jpg": "/_app/immutable/assets/ants%20from%20up%20there.DG0OQBC7.jpg",
	"./assets/posters/beserk.jpg": "/_app/immutable/assets/beserk.DAMtowi5.jpg",
	"./assets/posters/boris-feedbacker.jpg": "/_app/immutable/assets/boris-feedbacker.B5rKYV_z.jpg",
	"./assets/posters/bowie.jpg": "/_app/immutable/assets/bowie.cYsoNELs.jpg",
	"./assets/posters/daftpunk.jpg": "/_app/immutable/assets/daftpunk.DpmKRDJM.jpg",
	"./assets/posters/edne.jpg": "/_app/immutable/assets/edne.Cr_-czQ7.jpg",
	"./assets/posters/evangelion.jpg": "/_app/immutable/assets/evangelion.Cyd8mh18.jpg",
	"./assets/posters/golden age of presidents.jpg": "/_app/immutable/assets/golden%20age%20of%20presidents.D4yTu3wn.jpg",
	"./assets/posters/igor.jpg": "/_app/immutable/assets/igor.jHJ3imJ6.jpg",
	"./assets/posters/john coltrane.jpg": "/_app/immutable/assets/john%20coltrane.Ct-xNh4y.jpg",
	"./assets/posters/kendrick lamar.jpg": "/_app/immutable/assets/kendrick%20lamar.BiHBuNit.jpg",
	"./assets/posters/lemonandlimeflavors.jpg": "/_app/immutable/assets/lemonandlimeflavors.CtXjg2yc.jpg",
	"./assets/posters/mfdoom.jpg": "/_app/immutable/assets/mfdoom.Dt-bS4tQ.jpg",
	"./assets/posters/microphones.jpg": "/_app/immutable/assets/microphones.BOIrhjwY.jpg",
	"./assets/posters/miles davis.jpg": "/_app/immutable/assets/miles%20davis.Bd43gPQm.jpg",
	"./assets/posters/monogatari.jpg": "/_app/immutable/assets/monogatari.CuhpEwVo.jpg",
	"./assets/posters/nujabes.jpg": "/_app/immutable/assets/nujabes.Ch8PxpRG.jpg",
	"./assets/posters/psycho american.jpg": "/_app/immutable/assets/psycho%20american.DB8odtjg.jpg",
	"./assets/posters/revenge of the sith.jpg": "/_app/immutable/assets/revenge%20of%20the%20sith.Do8DhXqM.jpg",
	"./assets/posters/the strokes.jpg": "/_app/immutable/assets/the%20strokes.BwVIkx9s.jpg",
	"./assets/posters/vagabond.jpg": "/_app/immutable/assets/vagabond.C5U31seW.jpg",
	"./assets/posters/velvetunderground.jpg": "/_app/immutable/assets/velvetunderground.BMlFP2bu.jpg",
	"./assets/posters/wave to earth.jpg": "/_app/immutable/assets/wave%20to%20earth.C05SU66L.jpg"
})).map(([path, src]) => ({
	src,
	alt: path.split("/").pop().replace(/\.\w+$/, "")
}));
// src/lib/PosterImage.svelte
function PosterImage($$renderer, $$props) {
	let { src, alt } = $$props;
	$$renderer.push(`<div${attr_class(clsx(["poster", { loaded: false }]), "svelte-amlt6t")}${attr("aria-busy", true)}><img${attr("src", src)}${attr("alt", alt)} loading="lazy" decoding="async" class="svelte-amlt6t" onload="this.__e=event" onerror="this.__e=event"/></div>`);
}
export { posters as n, PosterImage as t };

//# sourceMappingURL=PosterImage.js.map