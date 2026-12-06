// Settings shared by every workshop file in this folder.
export default {
  layout: "layouts/workshop.njk",
  active: "workshops",
  eleventyComputed: {
    // Hidden workshops get no page; others live at /workshops/<file-name>
    permalink: (data) => (data.show === false ? false : `workshops/${data.page.fileSlug}.html`),
    seo: (data) => ({
      title: `${data.short_title || data.title} | ${data.site.name}`,
      description: [data.tagline, [data.class_date, data.class_time, data.price].filter(Boolean).join(", ")].filter(Boolean).join(" ") + " at Fellows Bakery School, Balcombe.",
    }),
  },
};
