/** Text with a few letters swapped for the script font (AccentedText). */
export type Accented = { text: string; accent: number[] };

export const es = {
    meta: {
        title: "Lucía Vázquez — Diseñadora Gráfica · Directora de Arte · Artista Visual",
        description:
            "Diseño identidades visuales, branding, dirección de arte y comunicación visual para la industria musical, el entretenimiento y proyectos culturales.",
        ogLocale: "es_AR",
    },
    tagline: "Diseñadora Gráfica · Directora de Arte · Artista Visual",
    language: {
        switcherLabel: "Idioma",
        es: "Español",
        en: "English",
    },
    nav: {
        home: { text: "Inicio", accent: [2, 5] },
        portfolio: { text: "Portfolio", accent: [1, 4] },
        services: { text: "Servicios", accent: [1, 7] },
        about: { text: "Sobre mí", accent: [1, 7] },
        cv: { text: "Descargar CV", accent: [1, 6] },
        openMenu: "Abrir menú",
        closeMenu: "Cerrar menú",
        goHome: "Ir al inicio",
    },
    actions: {
        viewPortfolio: "Ver Portfolio",
        viewServices: "Ver Servicios",
        downloadCv: "Descargar CV",
        viewMore: "Ver más",
        contact: "Contactarme",
    },
    home: {
        disciplines: [
            { text: "Diseñadora Gráfica", accent: [3, 14] },
            { text: "Directora de Arte", accent: [2, 14] },
            { text: "Artista Visual", accent: [1, 12] },
        ],
        intro: "Diseño identidades visuales, branding, dirección de arte y comunicación visual para la industria musical, el entretenimiento y proyectos culturales.",
        whatIDo: { text: "Lo que hago", accent: [1, 8] },
        whatIDoBody:
            "Mi trabajo se centra en el desarrollo de proyectos visuales para artistas, marcas y espectáculos, combinando diseño gráfico, identidad visual, dirección de arte, contenido digital y comunicación creativa. Me especializo en construir propuestas visuales que conectan estrategia, estética y narrativa, participando tanto en el proceso creativo como en la ejecución de cada proyecto.",
        areasTitle: "Áreas de desarrollo",
        areas: [
            "Dirección creativa e identidad visual",
            "Construcción de conceptos, desarrollo estético, narrativa visual y propuestas creativas",
            "Diseño gráfico y comunicación (Photoshop, Illustrator, Canva, CapCut, Premiere, Procreate)",
            "Flyers, campañas, visuales, piezas gráficas y contenido digital",
            "Producción audiovisual",
            "Filmación, edición y generación de contenido para proyectos y artistas",
            "Producción de shows, organización operativa, logística y asistencia integral",
            "Marketing y desarrollo digital",
            "Estilismo y desarrollo artístico",
        ],
    },
    services: {
        title: { text: "Servicios", accent: [1, 7] },
        metaTitle: "Servicios",
        description:
            "Diseño gráfico, dirección de arte, identidad visual, contenido, ilustración, diseño visual y producción de eventos y hospitality, a medida de cada proyecto.",
        cardLabel: "Servicio",
        includes: "Incluye",
    },
    portfolio: {
        title: { text: "Portfolio", accent: [1, 5] },
        metaTitle: "Portfolio",
        description:
            "Identidad visual, dirección de arte, diseño gráfico y contenido para artistas como Soui Uno, Q'Lokura, Serú Girán y Caballeros de la Quema.",
        all: "Todos",
        otherProjects: { text: "Otros proyectos", accent: [1, 10] },
        areasTitle: "Áreas de trabajo",
        back: { text: "Volver al portfolio", accent: [4, 15] },
    },
    about: {
        title: { text: "Sobre mí", accent: [1, 7] },
        metaTitle: "Sobre mí",
        description:
            "Artista visual y diseñadora gráfica: identidad visual, branding, dirección de arte y comunicación, con una mirada que nace en la pintura al óleo realista.",
        greeting: { text: "Hola, soy Lucía", accent: [1, 14] },
        paragraphs: [
            "Soy Lucía Vázquez, artista visual y diseñadora gráfica argentina. Nací en la provincia de Córdoba y actualmente vivo en la Ciudad Autónoma de Buenos Aires, donde desarrollo proyectos de identidad visual, branding, dirección de arte y comunicación para la industria musical, el entretenimiento y proyectos culturales.",
            "Mi recorrido comenzó en las artes plásticas, especializándome en pintura al óleo realista y desarrollando una mirada enfocada en la composición, la narrativa visual y la construcción de identidad. Hoy traslado esa sensibilidad artística al diseño, creando proyectos que combinan creatividad, estrategia y una sólida propuesta visual.",
        ],
        quote: "Creo en el diseño como una herramienta para comunicar, emocionar y construir identidad.",
        available: "Disponible para nuevos proyectos",
        cta: { text: "Trabajemos juntos", accent: [3, 13] },
        ctaBody:
            "Si buscás una diseñadora con experiencia en identidad visual, comunicación y proyectos para la industria creativa, me encantaría conocer tu propuesta.",
        carouselAlts: [
            "Lucía trabajando en el estudio",
            "Lucía en un set de filmación",
            "Lucía junto a La Mona Jiménez",
            "Set de filmación",
        ],
    },
    footer: {
        closing: "Espero que podamos crear grandes cosas juntos, gracias por ver.",
        basedIn: "Basada en",
        location: "Ciudad Autónoma de Buenos Aires, Argentina",
        email: "Correo",
        whatsapp: "Whatsapp",
        instagram: "Instagram",
        linkedin: "LinkedIn",
        cv: "CV",
        logoAlt: "Logotipo Lucía Vázquez",
    },
};

export type Dictionary = typeof es;
