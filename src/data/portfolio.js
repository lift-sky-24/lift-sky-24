// REAL client work. Add one object per finished project and the Portfolio page, the home page "Our work" section
// and the matching service page "Our work" section all appear automatically. While this list is empty they stay hidden,
// so the site never shows fake projects.
//
// Template (copy, fill, paste inside the list):
// {
//   title: "Thakur Marble and Granite",        // client or project name
//   service: "web-development",               // a slug from data/services.js (decides which service page shows it)
//   label: "Website · Building materials",    // small line above the title
//   url: "https://example.com",               // live website (optional, opens in a new tab)
//   image: "/images/portfolio/thakur.jpg",    // screenshot placed in public/images/portfolio (optional)
//   imageAlt: "Thakur Marble and Granite website homepage",
//   summary: "One line about what you built.",
// },
export const projects = [];

/** Filter chips for the portfolio page: "All" plus the services that actually have projects. */
export const portfolioCategories = ["All", ...new Set(projects.map((p) => p.service))];

export const getProjectsForService = (slug) => projects.filter((p) => p.service === slug);
export const hasProjects = projects.length > 0;
