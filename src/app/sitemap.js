export default function sitemap() {
  const lastModified = new Date();
  return [
    {
      url: "https://www.tinashebasil.app/",
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: "https://www.tinashebasil.app/resume.html",
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
