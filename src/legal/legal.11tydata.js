// Settings shared by the legal pages (privacy policy and terms).
export default {
  layout: "layouts/legal.njk",
  eleventyComputed: {
    permalink: (data) => `${data.page.fileSlug}.html`,
    seo: (data) => ({ title: `${data.title} | ${data.site.name}`, description: data.seo_description }),
  },
};
