import { defineAstroPaperConfig } from "./src/types/config";

export default defineAstroPaperConfig({
  site: {
    url: "https://site-jhonnathan.netlify.app/",
    title: "Jhonnathan De Jesús Araujo Santana",
    description:
      "Portafolio académico y profesional. TI, ciberseguridad, DevOps, docencia e IA productiva.",
    author: "Jhonnathan De Jesús Araujo Santana",
    profile: "https://jhonnathan.com.do",
    ogImage: "jhonnathan.jpg",
    lang: "es",
    timezone: "America/Santo_Domingo",
    dir: "ltr",
  },
  posts: {
    perPage: 4,
    perIndex: 4,
    scheduledPostMargin: 15 * 60 * 1000,
  },
  features: {
    lightAndDarkMode: true,
    dynamicOgImage: true,
    showArchives: true,
    showBackButton: true,
    editPost: {
          enabled: false,
        },
    search: "pagefind",
  },
  socials: [
    { name: "github", url: "https://github.com/Jhonnathansantana" },
    { name: "linkedin", url: "https://www.linkedin.com/in/username/" },
    { name: "mail", url: "mailto:jhonnathan@example.com" },
  ],
  shareLinks: [
    { name: "whatsapp", url: "https://wa.me/?text=" },
    { name: "facebook", url: "https://www.facebook.com/sharer.php?u=" },
    { name: "x", url: "https://x.com/intent/post?url=" },
    { name: "telegram", url: "https://t.me/share/url?url=" },
    { name: "pinterest", url: "https://pinterest.com/pin/create/button/?url=" },
    { name: "mail", url: "mailto:?subject=See%20this%20post&body=" },
  ],
});