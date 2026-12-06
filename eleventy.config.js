// Eleventy builds the website from the templates and content files in /src.
// Editable text lives in src/_data (site-wide and per-page text), src/workshops
// (one file per workshop) and src/legal (privacy policy and terms).
import markdownIt from "markdown-it";

const md = markdownIt({ html: false, breaks: true, linkify: true });

export default function (eleventyConfig) {
  // Files copied to the site as they are
  eleventyConfig.addPassthroughCopy("src/images");
  eleventyConfig.addPassthroughCopy("src/styles.css");
  eleventyConfig.addPassthroughCopy("src/script.js");

  // Formatted text written in the editor (bold, links, paragraphs)
  eleventyConfig.addFilter("md", (text) => (text ? md.render(String(text)) : ""));
  eleventyConfig.addFilter("mdInline", (text) => (text ? md.renderInline(String(text)) : ""));

  // "01444 891673" -> "+441444891673" for tap-to-call links
  eleventyConfig.addFilter("telLink", (phone) => {
    const digits = String(phone || "").replace(/[^\d+]/g, "");
    return digits.startsWith("0") ? "+44" + digits.slice(1) : digits;
  });

  // Google Maps link for an address
  eleventyConfig.addFilter("mapsLink", (address) =>
    "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(String(address || "")));

  // Card numbers such as "001//"
  eleventyConfig.addFilter("pad", (n, width = 3) => String(n).padStart(width, "0"));

  // Workshops shown on the site, in the order set in the editor
  eleventyConfig.addCollection("workshops", (api) =>
    api
      .getFilteredByGlob("src/workshops/*.md")
      .filter((item) => item.data.show !== false)
      .sort((a, b) => (Number(a.data.order) || 0) - (Number(b.data.order) || 0)));

  return {
    dir: { input: "src", includes: "_includes", data: "_data", output: "_site" },
    templateFormats: ["njk", "md"],
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: false,
  };
}
