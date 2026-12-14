// Shared by build-pages.cjs and build-share-images.cjs.
const slug = name => name.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replaceAll(' ', '-');

// Link-preview image for a page, relative to the site root.
const shareImage = (lang, town) => `share/${lang}/${town ? slug(town) : 'puerto-rico'}.jpg`;

module.exports = { slug, shareImage };
