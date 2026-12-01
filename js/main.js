(() => {
  "use strict";

  const translations = {
    en_US: {
      "a11y.skipToContent": "Skip to main content",
      "a11y.brandHome": "Preciazo, back to top",
      "a11y.openMenu": "Open navigation menu",
      "nav.product": "Product",
      "nav.how": "How it works",
      "nav.merchants": "Merchants",
      "nav.videos": "Videos",
      "nav.pricing": "Plans & Pricing",
      "nav.faq": "FAQ",
      "nav.contact": "Contact",
      "nav.merchantCta": "Merchant Portal",
      "nav.buyerCta": "Open Web App",
      "hero.eyebrow": "Smart Shopping Platform · Peru",
      "hero.title": "Save on your <span>Grocery Basket</span> with Multi-Stop Routes and Real Prices",
      "hero.lead": "Plan your shopping list, respect your budget limit, and optimize your urban itinerary across nearby retail stores with verified prices.",
      "hero.ctaBuyer": "Start as Buyer",
      "hero.ctaMerchant": "Join as Merchant",
      "hero.proofAria": "Core benefits",
      "hero.proof1": "Verified prices",
      "hero.proof2": "Smart OSRM routes",
      "hero.proof3": "Active community",
      "hero.visualAria": "Shopping cart connected with a route",
      "hero.badgeSave": "S/ 18.40 saved",
      "hero.badgeRoute": "3 optimal stops",
      "profile.eyebrow": "Who is Preciazo for?",
      "profile.title": "Choose Your Profile",
      "profile.subtitle": "An experience designed for every participant in Peru's shopping ecosystem.",
      "profile.buyerKicker": "Profile 01",
      "profile.buyerHeading": "Independent Buyer",
      "profile.buyerDesc": "Build your shopping basket and compare prices across nearby stores to decide where to buy each item.",
      "profile.buyerItem1": "Real-time multi-store price comparison",
      "profile.buyerItem2": "Optimal shopping list factoring in travel cost",
      "profile.buyerItem3": "Budget tracking and savings alerts",
      "profile.buyerItem4": "Partner store recommendations",
      "profile.buyerCta": "Enter Buyer Portal",
      "profile.merchantKicker": "Profile 02",
      "profile.merchantHeading": "Retail Merchant",
      "profile.merchantDesc": "Boost your business visibility, manage your prices, and connect with shoppers looking for available products.",
      "profile.merchantItem1": "Visibility on optimal route maps",
      "profile.merchantItem2": "Publish prices and special offers",
      "profile.merchantItem3": "Demand and competitor insights",
      "profile.merchantItem4": "Analytics dashboard for decision-making",
      "profile.merchantCta": "Enter Merchant Portal",
      "benefits.eyebrow": "Smarter shopping",
      "benefits.title": "Everything you need to save",
      "benefits.subtitle": "Preciazo turns scattered choices into a clear, measurable, and actionable shopping plan.",
      "benefits.b1Title": "Compare prices",
      "benefits.b1Desc": "Find the real best price for every item on your list.",
      "benefits.b2Title": "Protect your budget",
      "benefits.b2Desc": "Set a spending limit and make decisions with clear data.",
      "benefits.b3Title": "Optimize your route",
      "benefits.b3Desc": "Combine stops to cut travel time, distance, and transit cost.",
      "benefits.b4Title": "Verify with community",
      "benefits.b4Desc": "Share and check prices reported by nearby shoppers.",
      "benefits.b5Title": "Grow your store",
      "benefits.b5Desc": "Connect your catalog with shoppers and understand local demand.",
      "how.eyebrow": "Simple as that",
      "how.title": "Shop smarter in four steps",
      "how.subtitle": "From your initial list to a route ready to follow.",
      "how.s1Title": "Create your list",
      "how.s1Desc": "Add products and quantities for your next shopping trip.",
      "how.s2Title": "Compare prices",
      "how.s2Desc": "Review options available across stores in your area.",
      "how.s3Title": "Optimize the route",
      "how.s3Desc": "Choose a stop combination balancing savings and distance.",
      "how.s4Title": "Buy and report",
      "how.s4Desc": "Complete your purchase and help keep the community updated.",
      "buyerSec.tagTop": "My list",
      "buyerSec.eyebrow": "For buyers",
      "buyerSec.title": "Your list, your budget, your best route.",
      "buyerSec.desc": "Plan your shopping with a full view of products, prices, and stores. Preciazo helps you decide before leaving home.",
      "buyerSec.f1Title": "Shared lists",
      "buyerSec.f1Desc": "Organize household shopping without losing control.",
      "buyerSec.f2Title": "Shopping budget",
      "buyerSec.f2Desc": "Know the estimated total before picking your route.",
      "buyerSec.f3Title": "Catalog & comparison",
      "buyerSec.f3Desc": "Compare alternatives and nearby availability.",
      "buyerSec.f4Title": "Multi-stop route",
      "buyerSec.f4Desc": "Cut unnecessary detours and make the most of your time.",
      "buyerSec.link": "Explore buyer plans",
      "merchantSec.tagTop": "+18% visits",
      "merchantSec.tagBottom": "Active prices",
      "merchantSec.eyebrow": "For merchants",
      "merchantSec.title": "Be found when shoppers need you most.",
      "merchantSec.desc": "Connect your store with local buyers, keep your catalog visible, and turn data into smarter business decisions.",
      "merchantSec.f1Title": "Store profile",
      "merchantSec.f1Desc": "Showcase your location, opening hours, and categories.",
      "merchantSec.f2Title": "Prices & availability",
      "merchantSec.f2Desc": "Update your catalog and communicate real stock.",
      "merchantSec.f3Title": "Visible promotions",
      "merchantSec.f3Desc": "Attract buyers with relevant deals.",
      "merchantSec.f4Title": "Business analytics",
      "merchantSec.f4Desc": "Spot trends to decide with greater confidence.",
      "merchantSec.link": "Register my store",
      "features.eyebrow": "Purpose-built product",
      "features.title": "One platform, six connected capabilities",
      "features.subtitle": "Each module addresses a concrete ecosystem need and works together to improve the experience.",
      "features.c1Title": "Shopping planning",
      "features.c1Desc": "Lists, quantities, and budgets to shop with intent.",
      "features.c2Title": "Catalog & pricing",
      "features.c2Desc": "Comparable product, price, and availability data.",
      "features.c3Title": "Smart routes",
      "features.c3Desc": "Recommended stops based on savings, distance, and priorities.",
      "features.c4Title": "Verified prices",
      "features.c4Desc": "Trust signals created by shoppers near you.",
      "features.c5Title": "Merchant management",
      "features.c5Desc": "Presence, inventory, promotions, and data to sell better.",
      "features.c6Title": "Analytics & community",
      "features.c6Desc": "Learn from activity and strengthen a more useful shopping network.",
      "network.eyebrow": "Availability & reach",
      "network.title": "Partner Merchant Network",
      "network.subtitle": "A network growing with you, starting in Lima Metropolitana and expanding to more communities.",
      "network.s1Title": "Neighborhood Grocery Stores",
      "network.s1Desc": "Local bodegas offering everyday staples.",
      "network.s2Title": "Local Supermarkets",
      "network.s2Desc": "Chains and organized stores with updated prices.",
      "network.s3Title": "Municipal & Supply Markets",
      "network.s3Desc": "Connected traditional and municipal markets.",
      "network.s4Title": "Minimarkets & 24h Shops",
      "network.s4Desc": "Options for last-minute shopping trips.",
      "network.s5Title": "Farmers Markets & Fairs",
      "network.s5Desc": "Weekly fairs with fresh seasonal offers.",
      "network.s6Title": "Distributors & Wholesalers",
      "network.s6Desc": "Options for bulk purchases.",
      "coverage.eyebrow": "Geographic coverage",
      "coverage.title": "Active in 20+ Districts of Lima Metropolitana",
      "coverage.desc": "Start with a local shopping experience and grow into new areas with community data.",
      "coverage.z1": "Central Lima",
      "coverage.z2": "North Lima",
      "coverage.z3": "South Lima",
      "coverage.z4": "East Lima",
      "coverage.metricsTitle": "Districts with active coverage",
      "coverage.moreDistricts": "+14 more",
      "coverage.m1": "merchants",
      "coverage.m2": "districts",
      "coverage.m3": "validated prices",
      "coverage.m4": "updates",
      "pricing.eyebrow": "Transparent pricing",
      "pricing.title": "Plans & Pricing",
      "pricing.subtitle": "Choose the plan that fits your profile.",
      "pricing.toggleAria": "Filter plans by profile",
      "pricing.consumerTab": "Consumer",
      "pricing.merchantTab": "Retail Merchant",
      "pricing.buyerPlanKicker": "Buyer Plan",
      "pricing.buyerPlanName": "Free Buyer Plan",
      "pricing.perYear": "/ year",
      "pricing.buyerTrial": "Free access for shoppers",
      "pricing.buyerF1": "Unlimited shopping lists",
      "pricing.buyerF2": "Shopping lists and budget",
      "pricing.buyerF3": "Basic price comparison",
      "pricing.buyerF4": "Multi-stop route for your trips",
      "pricing.buyerCta": "Start free",
      "pricing.popularBadge": "Most popular",
      "pricing.merchantPlanKicker": "Merchant Plan",
      "pricing.merchantTrial": "30-day free trial",
      "pricing.merchantF1": "Updated catalog and pricing",
      "pricing.merchantF2": "Unlimited offer publishing",
      "pricing.merchantF3": "Store geolocation",
      "pricing.merchantF4": "Basic analytics reports",
      "pricing.merchantCta": "Register my Store",
      "launch.eyebrow": "Coming soon",
      "launch.title": "Be the first to access Preciazo",
      "launch.desc": "Sign up now to receive early access, savings tips, and exclusive offers for early adopters.",
      "launch.emailLabel": "Your email address",
      "launch.emailPlaceholder": "you@example.com",
      "launch.submit": "Join waitlist",
      "faq.eyebrow": "Answers & clarity",
      "faq.title": "Frequently Asked Questions",
      "faq.subtitle": "Everything you need to know before you start saving.",
      "faq.q1": "How does Preciazo compare prices across stores?",
      "faq.a1": "It organizes product and price data published by partner merchants alongside recent community reports so you can compare nearby options.",
      "faq.q2": "How is the optimal Multi-Stop Route calculated?",
      "faq.a2": "It considers your list items, store availability, and travel cost to recommend a practical stop order for your trip.",
      "faq.q3": "Is the app free for buyers?",
      "faq.a3": "The initial experience is designed so you can start planning with zero friction. Available plans and benefits will be announced at launch.",
      "faq.q4": "What types of businesses can join as a Merchant?",
      "faq.a4": "Neighborhood bodegas, minimarkets, municipal markets, fairs, local supermarkets, and other retail stores looking to boost visibility.",
      "faq.q5": "What if a listed price differs from the in-store price?",
      "faq.a5": "You can report the discrepancy so the community gets more accurate signals and the merchant can update its listing.",
      "faq.q6": "Which Lima districts currently have Preciazo coverage?",
      "faq.a6": "Initial rollout focuses on Lima Metropolitana and expands gradually as merchant availability and local validations grow.",
      "videos.eyebrow": "Discover Preciazo in Action",
      "videos.title": "About the Product & About the Team",
      "videos.subtitle": "Watch how Preciazo helps Lima buyers and local merchants save time and money, and meet the PeruTech engineering team.",
      "videos.productTitle": "About the Product",
      "videos.productDesc": "Value proposition, multi-store basket comparison, OSRM route planning, and user validation highlights.",
      "videos.teamTitle": "About the Team — PeruTech",
      "videos.teamDesc": "Behind the scenes of our Scrum sprints, DDD architecture, and engineering process at UPC.",
      "videos.watchYoutube": "Watch on YouTube",
      "videos.watchStream": "Watch on Microsoft Stream",
      "contact.eyebrow": "Support & inquiries",
      "contact.title": "Contact Us",
      "contact.desc": "Have questions about the platform, need technical support, or want to explore a business partnership? Write to us and we will reply in under 24 hours.",
      "contact.location": "Lima, Peru",
      "contact.nameLabel": "Full name",
      "contact.namePlaceholder": "María García",
      "contact.emailLabel": "Email address",
      "contact.emailPlaceholder": "maria@ejemplo.com",
      "contact.messageLabel": "Message",
      "contact.messagePlaceholder": "Tell us about your inquiry, technical issue, or partnership proposal...",
      "contact.submit": "Send message",
      "footer.desc": "Smart shopping platform to save better and connect local stores.",
      "footer.productHeading": "Product",
      "footer.forBuyers": "For buyers",
      "footer.forMerchants": "For merchants",
      "footer.legalHeading": "Legal",
      "footer.privacy": "Privacy Policy",
      "footer.terms": "Terms & Conditions of Service",
      "footer.support": "Support",
      "footer.contactHeading": "Contact Us",
      "footer.socialAria": "Social media",
      "footer.linkedinAria": "Preciazo on LinkedIn",
      "footer.instagramAria": "Preciazo on Instagram",
      "footer.xAria": "Preciazo on X",
      "footer.rights": "All rights reserved.",
      "footer.madeIn": "Made with ♥ in Lima, Peru.",
      "terms.title": "Terms and Conditions of Service",
      "terms.body1": "Preciazo (PeruTech) is developed and operated under the principles of the ACM/IEEE Software Engineering Code of Ethics and the Code of Ethics of the Colegio de Ingenieros del Perú (CIP).",
      "terms.body2": "We guarantee transparency in price comparison, protect user credentials with BCrypt and stateless JWT authentication, and promote inclusive web accessibility (a11y/ARIA) and bilingual internationalization (en_US, es_419).",
      "terms.body3": "Users commit to submitting truthful shelf price observations and respecting merchant and community integrity.",
      "terms.close": "Close",
    },
    es_419: {
      "a11y.skipToContent": "Ir al contenido principal",
      "a11y.brandHome": "Preciazo, volver al inicio",
      "a11y.openMenu": "Abrir menú de navegación",
      "nav.product": "Producto",
      "nav.how": "Cómo funciona",
      "nav.merchants": "Comercios",
      "nav.videos": "Videos",
      "nav.pricing": "Planes y precios",
      "nav.faq": "Preguntas",
      "nav.contact": "Contáctanos",
      "nav.merchantCta": "Portal Comercio",
      "nav.buyerCta": "Abrir Web App",
      "hero.eyebrow": "Plataforma de Compras Inteligentes · Perú",
      "hero.title": "Ahorra en tu <span>Canasta Básica</span> con Rutas Multiparada y Precios Reales",
      "hero.lead": "Planifica tu lista de compras, respeta tu presupuesto límite y optimiza tus desplazamientos conectando comercios minoristas con precios verificados.",
      "hero.ctaBuyer": "Empezar como Comprador",
      "hero.ctaMerchant": "Únete como Comercio",
      "hero.proofAria": "Beneficios principales",
      "hero.proof1": "Precios verificados",
      "hero.proof2": "Rutas OSRM inteligentes",
      "hero.proof3": "Comunidad activa",
      "hero.visualAria": "Ilustración de carrito de compras conectado con una ruta",
      "hero.badgeSave": "S/ 18.40 ahorrados",
      "hero.badgeRoute": "3 paradas óptimas",
      "profile.eyebrow": "¿Para quién es Preciazo?",
      "profile.title": "Elige tu Perfil",
      "profile.subtitle": "Una experiencia pensada para todos los actores del ecosistema de compras en Perú.",
      "profile.buyerKicker": "Perfil 01",
      "profile.buyerHeading": "Comprador Independiente",
      "profile.buyerDesc": "Diseña tu canasta y compara precios de establecimientos cercanos para decidir dónde comprar cada producto.",
      "profile.buyerItem1": "Comparación multiestablecimiento en tiempo real",
      "profile.buyerItem2": "Lista óptima que considera el costo de traslado",
      "profile.buyerItem3": "Presupuesto y alertas de ahorro",
      "profile.buyerItem4": "Recomendaciones de comercios aliados",
      "profile.buyerCta": "Ingresar como Comprador",
      "profile.merchantKicker": "Perfil 02",
      "profile.merchantHeading": "Comerciante Minorista",
      "profile.merchantDesc": "Haz visible tu negocio, administra tus precios y conecta con compradores que buscan productos disponibles.",
      "profile.merchantItem1": "Visibilidad en el mapa de puntos óptimos",
      "profile.merchantItem2": "Publicación de precios y ofertas",
      "profile.merchantItem3": "Inteligencia sobre demanda y competencia",
      "profile.merchantItem4": "Panel de analítica para decisiones",
      "profile.merchantCta": "Ingresar como Comerciante",
      "benefits.eyebrow": "Una compra más inteligente",
      "benefits.title": "Todo lo que necesitas para ahorrar",
      "benefits.subtitle": "Preciazo convierte decisiones dispersas en un plan de compra claro, medible y accionable.",
      "benefits.b1Title": "Compara precios",
      "benefits.b1Desc": "Encuentra el mejor precio real para cada producto de tu lista.",
      "benefits.b2Title": "Cuida tu presupuesto",
      "benefits.b2Desc": "Define un límite de compra y toma decisiones con información clara.",
      "benefits.b3Title": "Optimiza tu ruta",
      "benefits.b3Desc": "Combina tus paradas para reducir tiempo, distancia y gasto de traslado.",
      "benefits.b4Title": "Verifica en comunidad",
      "benefits.b4Desc": "Comparte y consulta precios reportados por personas cercanas.",
      "benefits.b5Title": "Haz crecer tu comercio",
      "benefits.b5Desc": "Conecta tu oferta con compradores y entiende mejor la demanda local.",
      "how.eyebrow": "Así de simple",
      "how.title": "Compra mejor en cuatro pasos",
      "how.subtitle": "Desde tu lista inicial hasta una ruta lista para recorrer.",
      "how.s1Title": "Crea tu lista",
      "how.s1Desc": "Agrega productos y cantidades para tu próxima compra.",
      "how.s2Title": "Compara precios",
      "how.s2Desc": "Revisa opciones disponibles en comercios de tu zona.",
      "how.s3Title": "Optimiza la ruta",
      "how.s3Desc": "Elige una combinación de paradas que equilibre ahorro y distancia.",
      "how.s4Title": "Compra y reporta",
      "how.s4Desc": "Completa tu compra y ayuda a mantener la comunidad actualizada.",
      "buyerSec.tagTop": "Mi lista",
      "buyerSec.eyebrow": "Para compradores",
      "buyerSec.title": "Tu lista, tu presupuesto, tu mejor ruta.",
      "buyerSec.desc": "Planifica tus compras con una vista completa de productos, precios y establecimientos. Preciazo te ayuda a decidir antes de salir de casa.",
      "buyerSec.f1Title": "Listas compartidas",
      "buyerSec.f1Desc": "Organiza compras familiares sin perder el control.",
      "buyerSec.f2Title": "Presupuesto de compra",
      "buyerSec.f2Desc": "Conoce el total estimado antes de elegir tu ruta.",
      "buyerSec.f3Title": "Catálogo y comparación",
      "buyerSec.f3Desc": "Compara alternativas y disponibilidad cercana.",
      "buyerSec.f4Title": "Ruta multiparada",
      "buyerSec.f4Desc": "Reduce vueltas innecesarias y aprovecha tu tiempo.",
      "buyerSec.link": "Conoce los planes para compradores",
      "merchantSec.tagTop": "+18% visitas",
      "merchantSec.tagBottom": "Precios activos",
      "merchantSec.eyebrow": "Para comercios",
      "merchantSec.title": "Haz que te encuentren cuando más te necesitan.",
      "merchantSec.desc": "Conecta tu establecimiento con compradores de tu zona, mantén tu oferta visible y transforma tus datos en mejores decisiones comerciales.",
      "merchantSec.f1Title": "Perfil de establecimiento",
      "merchantSec.f1Desc": "Presenta tu ubicación, horarios y categorías.",
      "merchantSec.f2Title": "Precios y disponibilidad",
      "merchantSec.f2Desc": "Actualiza tu catálogo y comunica lo que sí tienes.",
      "merchantSec.f3Title": "Promociones visibles",
      "merchantSec.f3Desc": "Atrae compradores con ofertas relevantes.",
      "merchantSec.f4Title": "Analítica de negocio",
      "merchantSec.f4Desc": "Observa tendencias para decidir con mayor confianza.",
      "merchantSec.link": "Quiero registrar mi comercio",
      "features.eyebrow": "Producto con propósito",
      "features.title": "Una plataforma, seis capacidades conectadas",
      "features.subtitle": "Cada módulo responde a una necesidad concreta del ecosistema y trabaja en conjunto para mejorar la experiencia.",
      "features.c1Title": "Planificación de compras",
      "features.c1Desc": "Listas, cantidades y presupuestos para comprar con intención.",
      "features.c2Title": "Catálogo y precios",
      "features.c2Desc": "Información comparable de productos, precios y disponibilidad.",
      "features.c3Title": "Rutas inteligentes",
      "features.c3Desc": "Paradas recomendadas según ahorro, distancia y prioridades.",
      "features.c4Title": "Precios verificados",
      "features.c4Desc": "Señales de confianza creadas por quienes compran cerca de ti.",
      "features.c5Title": "Gestión de comercios",
      "features.c5Desc": "Presencia, inventario, promociones y datos para vender mejor.",
      "features.c6Title": "Analítica y comunidad",
      "features.c6Desc": "Aprende de la actividad y fortalece una red de compras más útil.",
      "network.eyebrow": "Disponibilidad y alcance",
      "network.title": "Red de Comercios Aliados",
      "network.subtitle": "Una red que crece contigo, empezando por Lima Metropolitana y extendiéndose a más comunidades.",
      "network.s1Title": "Bodegas de Abasto",
      "network.s1Desc": "Comercios de barrio con productos de primera necesidad.",
      "network.s2Title": "Supermercados Locales",
      "network.s2Desc": "Cadenas y tiendas organizadas con precios actualizados.",
      "network.s3Title": "Mercados de Abasto",
      "network.s3Desc": "Mercados municipales y tradicionales conectados.",
      "network.s4Title": "Minimarkets y Tiendas 24h",
      "network.s4Desc": "Alternativas para compras de último momento.",
      "network.s5Title": "Ferias y Mercadillos",
      "network.s5Desc": "Ferias semanales con oferta estacional y fresca.",
      "network.s6Title": "Distribuidores y Mayoristas",
      "network.s6Desc": "Opciones para compras por volumen.",
      "coverage.eyebrow": "Cobertura geográfica",
      "coverage.title": "Activa en 20+ Distritos de Lima Metropolitana",
      "coverage.desc": "Comienza con una experiencia de compra local y crece hacia nuevas zonas con datos de la comunidad.",
      "coverage.z1": "Lima Centro",
      "coverage.z2": "Lima Norte",
      "coverage.z3": "Lima Sur",
      "coverage.z4": "Lima Este",
      "coverage.metricsTitle": "Distritos con cobertura activa",
      "coverage.moreDistricts": "+14 más",
      "coverage.m1": "comercios",
      "coverage.m2": "distritos",
      "coverage.m3": "precios validados",
      "coverage.m4": "actualización",
      "pricing.eyebrow": "Tarifas claras",
      "pricing.title": "Planes y Precios",
      "pricing.subtitle": "Elige el plan que se adapta a tu perfil.",
      "pricing.toggleAria": "Filtrar planes por perfil",
      "pricing.consumerTab": "Consumidor",
      "pricing.merchantTab": "Comercio Minorista",
      "pricing.buyerPlanKicker": "Plan del Comprador",
      "pricing.buyerPlanName": "Plan Comprador Gratis",
      "pricing.perYear": "/ año",
      "pricing.buyerTrial": "Acceso gratuito para compradores",
      "pricing.buyerF1": "Listas de compras ilimitadas",
      "pricing.buyerF2": "Listas y presupuesto de compra",
      "pricing.buyerF3": "Comparación básica de precios",
      "pricing.buyerF4": "Ruta multiparada para tus compras",
      "pricing.buyerCta": "Empezar gratis",
      "pricing.popularBadge": "Más popular",
      "pricing.merchantPlanKicker": "Plan del Comercio",
      "pricing.merchantTrial": "Prueba gratuita por 30 días",
      "pricing.merchantF1": "Catálogo y precios actualizados",
      "pricing.merchantF2": "Publicación ilimitada de ofertas",
      "pricing.merchantF3": "Geolocalización de establecimiento",
      "pricing.merchantF4": "Reportes básicos de analítica",
      "pricing.merchantCta": "Registrar mi Comercio",
      "launch.eyebrow": "Lanzamiento próximo",
      "launch.title": "Sé el primero en acceder a Preciazo",
      "launch.desc": "Regístrate ahora para recibir acceso anticipado, tips de ahorro y ofertas exclusivas para los primeros usuarios.",
      "launch.emailLabel": "Tu correo electrónico",
      "launch.emailPlaceholder": "tu@email.com",
      "launch.submit": "Unirme a la lista",
      "faq.eyebrow": "Resolución de dudas",
      "faq.title": "Preguntas Frecuentes",
      "faq.subtitle": "Todo lo que necesitas saber antes de empezar a ahorrar.",
      "faq.q1": "¿Cómo compara Preciazo los precios entre establecimientos?",
      "faq.a1": "Organiza la información de productos y precios publicados por comercios aliados y reportes recientes de la comunidad para que puedas contrastar alternativas cercanas.",
      "faq.q2": "¿Cómo calcula la Ruta Multiparada óptima?",
      "faq.a2": "Considera los productos de tu lista, la disponibilidad por comercio y el costo de desplazamiento para proponer un orden de paradas útil para tu compra.",
      "faq.q3": "¿Es gratuita la app para compradores?",
      "faq.a3": "La experiencia inicial está diseñada para que puedas comenzar a planificar sin fricciones. Los planes y beneficios disponibles se comunicarán durante el lanzamiento.",
      "faq.q4": "¿Qué tipo de establecimientos pueden afiliarse como Merchant?",
      "faq.a4": "Bodegas, minimarkets, mercados, ferias, supermercados locales y otros comercios minoristas que quieran hacer visible su oferta.",
      "faq.q5": "¿Qué pasa si un precio publicado no coincide con el precio real en tienda?",
      "faq.a5": "Puedes reportar la diferencia para que la comunidad tenga una señal más precisa y el comercio pueda actualizar su información.",
      "faq.q6": "¿En qué distritos de Lima está disponible Preciazo actualmente?",
      "faq.a6": "El lanzamiento inicial se enfoca en Lima Metropolitana y crecerá progresivamente según la disponibilidad de comercios y validaciones locales.",
      "videos.eyebrow": "Descubre Preciazo en Acción",
      "videos.title": "Video About the Product & About the Team",
      "videos.subtitle": "Conoce cómo Preciazo ayuda a compradores y comercios en Lima Metropolitana y conoce al equipo PeruTech.",
      "videos.productTitle": "Sobre el Producto (About the Product)",
      "videos.productDesc": "Propuesta de valor, comparador multitienda, optimizador de rutas OSRM y testimonios de validación.",
      "videos.teamTitle": "Sobre el Equipo (About the Team — PeruTech)",
      "videos.teamDesc": "Detrás de escena de nuestros Sprints Scrum, arquitectura DDD y proceso de ingeniería en la UPC.",
      "videos.watchYoutube": "Ver en YouTube",
      "videos.watchStream": "Ver en Microsoft Stream",
      "contact.eyebrow": "Soporte y consultas",
      "contact.title": "Contáctanos",
      "contact.desc": "¿Tienes preguntas sobre la plataforma, necesitas soporte técnico o quieres explorar una alianza comercial? Escríbenos y te responderemos en menos de 24 horas.",
      "contact.location": "Lima, Perú",
      "contact.nameLabel": "Nombre completo",
      "contact.namePlaceholder": "María García",
      "contact.emailLabel": "Correo electrónico",
      "contact.emailPlaceholder": "maria@ejemplo.com",
      "contact.messageLabel": "Mensaje",
      "contact.messagePlaceholder": "Cuéntanos tu consulta, problema técnico o propuesta de alianza comercial...",
      "contact.submit": "Enviar mensaje",
      "footer.desc": "Plataforma de compras inteligentes para ahorrar mejor y conectar comercios.",
      "footer.productHeading": "Producto",
      "footer.forBuyers": "Para compradores",
      "footer.forMerchants": "Para comercios",
      "footer.legalHeading": "Legal",
      "footer.privacy": "Política de Privacidad",
      "footer.terms": "Términos y Condiciones de Servicio",
      "footer.support": "Soporte",
      "footer.contactHeading": "Contáctanos",
      "footer.socialAria": "Redes sociales",
      "footer.linkedinAria": "Preciazo en LinkedIn",
      "footer.instagramAria": "Preciazo en Instagram",
      "footer.xAria": "Preciazo en X",
      "footer.rights": "Todos los derechos reservados.",
      "footer.madeIn": "Hecho con ♥ en Lima, Perú.",
      "terms.title": "Términos y Condiciones de Servicio",
      "terms.body1": "Preciazo (PeruTech) se desarrolla y opera bajo los principios del Código de Ética de Ingeniería de Software ACM/IEEE y del Colegio de Ingenieros del Perú (CIP).",
      "terms.body2": "Garantizamos transparencia en la comparación de precios, protección de credenciales mediante BCrypt y JWT sin estado, accesibilidad web (a11y/ARIA) e internacionalización (en_US, es_419).",
      "terms.body3": "Los usuarios se comprometen a reportar precios reales observados en tienda y respetar la integridad de la comunidad y los comercios aliados.",
      "terms.close": "Cerrar",
    },
  };

  let currentLocale = localStorage.getItem("preciazo_landing_locale") === "es_419" ? "es_419" : "en_US";

  const applyLocale = (locale) => {
    currentLocale = locale;
    localStorage.setItem("preciazo_landing_locale", locale);
    document.documentElement.lang = locale === "es_419" ? "es-419" : "en-US";
    const dict = translations[locale];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (!key || !dict[key]) return;
      if (key === "hero.title" || key === "footer.madeIn") {
        el.innerHTML = dict[key];
      } else {
        el.textContent = dict[key];
      }
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (key && dict[key]) el.setAttribute("placeholder", dict[key]);
    });
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria");
      if (key && dict[key]) el.setAttribute("aria-label", dict[key]);
    });
    const langBtn = document.querySelector("[data-lang-toggle]");
    if (langBtn) langBtn.textContent = locale === "en_US" ? "EN · ES" : "ES · EN";
  };

  const langToggle = document.querySelector("[data-lang-toggle]");
  if (langToggle) {
    langToggle.addEventListener("click", () => {
      applyLocale(currentLocale === "en_US" ? "es_419" : "en_US");
    });
  }
  applyLocale(currentLocale);

  const menuToggle = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".primary-navigation");

  if (menuToggle && navigation) {
    const closeMenu = () => {
      navigation.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    };

    menuToggle.addEventListener("click", () => {
      const isOpen = navigation.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navigation.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });
  }

  document.querySelectorAll(".faq-question").forEach((question) => {
    question.addEventListener("click", () => {
      const answer = document.getElementById(question.getAttribute("aria-controls"));
      const isExpanded = question.getAttribute("aria-expanded") === "true";
      question.setAttribute("aria-expanded", String(!isExpanded));
      if (answer) answer.hidden = isExpanded;
    });
  });

  document.querySelectorAll(".toggle-option").forEach((option) => {
    option.addEventListener("click", () => {
      const selectedPlan = option.getAttribute("data-plan-filter");
      document.querySelectorAll(".toggle-option").forEach((item) => {
        const isSelected = item === option;
        item.classList.toggle("is-selected", isSelected);
        item.setAttribute("aria-pressed", String(isSelected));
      });
      if (selectedPlan) {
        document.querySelectorAll("[data-plan-card]").forEach((card) => {
          const matches = card.getAttribute("data-plan-card") === selectedPlan;
          card.classList.toggle("is-dimmed", !matches);
        });
      }
    });
  });

  document.querySelectorAll("[data-demo-form], [data-contact-form]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const status = form.querySelector("[data-form-status], [data-contact-status]");
      if (status) {
        status.textContent =
          currentLocale === "en_US"
            ? "Static preview: this form does not store requests. Please email perutech@perutech.com or open the Web App directly."
            : "Vista estática: este formulario no guarda solicitudes. Escríbenos a perutech@perutech.com o ingresa directamente a la Web App.";
      }
    });
  });

  const termsModal = document.getElementById("terms-modal");
  if (termsModal) {
    document.querySelectorAll("[data-open-terms]").forEach((trigger) => {
      trigger.addEventListener("click", (event) => {
        event.preventDefault();
        termsModal.hidden = false;
      });
    });
    document.querySelectorAll("[data-close-terms]").forEach((btn) => {
      btn.addEventListener("click", () => {
        termsModal.hidden = true;
      });
    });
    termsModal.addEventListener("click", (event) => {
      if (event.target === termsModal) termsModal.hidden = true;
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !termsModal.hidden) termsModal.hidden = true;
    });
  }

  const currentYear = document.querySelector("[data-current-year]");
  if (currentYear) currentYear.textContent = String(new Date().getFullYear());

  const navLinks = [...document.querySelectorAll(".nav-link")];
  const sections = navLinks.map((link) => document.querySelector(link.getAttribute("href"))).filter(Boolean);
  if ("IntersectionObserver" in window && sections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          navLinks.forEach((link) =>
            link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`),
          );
        });
      },
      { rootMargin: "-35% 0px -55%" },
    );
    sections.forEach((section) => observer.observe(section));
  }
})();