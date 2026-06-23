import type { UIStrings } from "../types";

export default {
  nav: {
    home: "Inicio",
    posts: "Artículos",
    tags: "Etiquetas",
    about: "Acerca de",
    archives: "Archivo",
    search: "Buscar",
    services: "Servicios",
    teaching: "Docencia",
    projects: "Proyectos",
    cv: "CV",
  },
  post: {
    publishedAt: "Publicado el",
    updatedAt: "Actualizado",
    sharePostIntro: "Comparte este artículo:",
    sharePostOn: "Comparte este artículo en {{platform}}",
    sharePostViaEmail: "Comparte este artículo por correo",
    tagLabel: "Etiquetas",
    backToTop: "Volver arriba",
    goBack: "Atrás",
    editPage: "Editar página",
    previousPost: "Artículo anterior",
    nextPost: "Artículo siguiente",
  },
  pagination: {
    prev: "Anterior",
    next: "Siguiente",
    page: "Página",
  },
  home: {
    socialLinks: "Redes Sociales",
    featured: "Destacado",
    recentPosts: "Artículos Recientes",
    allPosts: "Todos los Artículos",
  },
  footer: {
    copyright: "Copyright",
    allRightsReserved: "Todos los derechos reservados.",
  },
  pages: {
    tagTitle: "Etiqueta",
    tagDesc: "Todos los artículos con la etiqueta",

    tagsTitle: "Etiquetas",
    tagsDesc: "Todas las etiquetas utilizadas en los artículos.",

    postsTitle: "Artículos",
    postsDesc: "Todos los artículos que he publicado.",

    archivesTitle: "Archivo",
    archivesDesc: "Todos los artículos que he archivado.",

    searchTitle: "Buscar",
    searchDesc: "Busca cualquier artículo...",

    projectsTitle: "Proyectos",
    projectsDesc: "Proyectos en los que he trabajado.",

    teachingTitle: "Docencia",
    teachingDesc: "Cursos y talleres que he impartido.",

    servicesTitle: "Servicios",
    servicesDesc: "Servicios profesionales que ofrezco.",
  },
  a11y: {
    skipToContent: "Saltar al contenido",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    toggleTheme: "Cambiar tema",
    searchPlaceholder: "Buscar artículos...",
    noResults: "Sin resultados",
    goToPreviousPage: "Ir a la página anterior",
    goToNextPage: "Ir a la página siguiente",
  },
  notFound: {
    title: "404 No Encontrado",
    message: "Página no encontrada",
    goHome: "Volver al inicio",
  },
} satisfies UIStrings;
