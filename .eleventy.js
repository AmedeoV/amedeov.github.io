const rssPlugin = require("@11ty/eleventy-plugin-rss");

module.exports = function(eleventyConfig) {
  // Add RSS plugin
  eleventyConfig.addPlugin(rssPlugin);

  // Copy static files
  eleventyConfig.addPassthroughCopy("theme-one-dark.css");
  eleventyConfig.addPassthroughCopy("favicon.ico");
  eleventyConfig.addPassthroughCopy("images");
  eleventyConfig.addPassthroughCopy("CNAME");
  eleventyConfig.addPassthroughCopy("app-ads.txt");

  // Fire Breather ad microsite: ship media untouched
  eleventyConfig.addPassthroughCopy("src/fire-breather/**/*.mp4");
  eleventyConfig.addPassthroughCopy("src/fire-breather/**/*.jpg");

  // Set custom directories
  return {
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes",
      data: "_data"
    },
    templateFormats: ["md", "njk", "html"],
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk"
  };
};
