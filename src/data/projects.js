/*
====================================================
PROJECT DATABASE
====================================================

This file contains ALL portfolio projects.

IMPORTANT:

featured: true
→ Project appears in the homepage Bento grid.

featured: false
→ Project appears only on /projects.

You can have 10, 20, 50+ projects here.

====================================================
*/

import chryslerBanner from "../assets/ProjectImages/chryslerBanner.png";
import chryslerImage1 from "../assets/ProjectImages/chrysler-1.png";
import chryslerImage2 from "../assets/ProjectImages/chrysler-2.png";
import chryslerImage3 from "../assets/ProjectImages/chrysler-3.png";
import chryslerImage4 from "../assets/ProjectImages/chrysler-4.png";
import Banner from "../assets/ProjectImages/Banner.png";
import bdBanner from "../assets/ProjectImages/bd-banner.png";
import bd1 from "../assets/ProjectImages/bd-1.png";
import bd2 from "../assets/ProjectImages/bd-2.png";
import bd3 from "../assets/ProjectImages/bd-3.png";
import bd4 from "../assets/ProjectImages/bd-4.png";
import symphonyBannerVideo from "../assets/ProjectImages/homepage-video.mp4";
import symphonyBanner from "../assets/ProjectImages/symphonyBanner.png";
import symphony1 from "../assets/ProjectImages/symphony1.png";
import symphony2 from "../assets/ProjectImages/symphony2.png";
import symphony3 from "../assets/ProjectImages/symphony3.png";
import Soulinaire1 from "../assets/ProjectImages/Soulinaire1.png";
import Soulinaire2 from "../assets/ProjectImages/Soulinaire2.png";
import Soulinaire3 from "../assets/ProjectImages/Soulinaire3.png";
import Soulinaire4 from "../assets/ProjectImages/Soulinaire4.png";
import carzato1 from "../assets/ProjectImages/carzato-banner.png";
import carzato2 from "../assets/ProjectImages/carzato2.png";
import carzato3 from "../assets/ProjectImages/carzato3.png";
import carzato4 from "../assets/ProjectImages/carzato4.png";
import rajbanner from "../assets/ProjectImages/raj-banner.jpg";
import raj1 from "../assets/ProjectImages/raj1.png";
import B2B from "../assets/ProjectImages/B2B.jpg";
import raj2 from "../assets/ProjectImages/raj2.png";
import raj3 from "../assets/ProjectImages/raj3.png";
import raj4 from "../assets/ProjectImages/raj4.png";

export const projects = [
  /* =================================================
     01 — CHRYSLER PACIFICA
  ================================================= */

  {
    slug: "chrysler-pacifica",

    title: "Chrysler Pacifica",

    label: "PRODUCT LAUNCH",

    category: "Automotive",

    year: "2024",

    featured: true,

    role: "UI/UX Designer & Frontend Developer",

    heroSummary:
      "Building a fast, modern digital showroom for an iconic American automotive brand",

    // shortDescription:
    //   "Product launch landing page combining premium automotive design with responsive frontend development.",

    description:
      "Chrysler is an American automotive brand with a heritage dating to 1925, now part of Stellantis. Today its lineup centres on the Pacifica family of minivans, including the plug-in hybrid. We developed the Chrysler website as a digital showroom where families can explore the vehicles, compare trims and features, and take the next step toward ownership. The goal was a fast, dependable site that matches the comfort and quality the brand is known for.",

    /* =================================================
       BENTO IMAGE
    =================================================

       TODO:
       Add the project thumbnail used inside
       the homepage Bento card.

       Example:

       image: "/projects/chrysler-pacifica/thumbnail.jpg",

    */

    image: chryslerBanner,

    /* =================================================
       PROJECT HERO IMAGE
    =================================================

       TODO:
       Add the large hero image for the
       dedicated project page.

       Example:

       heroImage: "/projects/chrysler-pacifica/hero.jpg",

    */

    heroImage: chryslerBanner,

    tools: ["Figma", "HTML", "CSS", "JavaScript", "Bootstrap"],

    services: [
      "UI/UX Design",
      "Responsive Web Design",
      "Frontend Development",
      "Accessibility",
    ],

    challenge:
      "A major automotive site has to do many things at once, and each one added a technical requirement. Rich visual content without slow pages. Car buyers expect large imagery, galleries and interactive features, but heavy media can easily hurt load times. Complex product information. Trims, packages, specifications, hybrid details and pricing must be presented accurately and kept up to date. A wide range of devices. Many shoppers research on their phones before visiting a dealer, so the experience had to work smoothly everywhere. Connection to the buying journey. Visitors needed clear paths to build and price a vehicle, find a dealer, check offers and request information. Scale and reliability. A brand of this stature needs consistent performance, accessibility and uptime, with content that marketing teams can update safely.",

    approach:
      "We built the site around three priorities: speed, consistency and ease of maintenance. We began by turning the approved designs into a structured component library, so that every page could be assembled from reusable, tested pieces. Performance was part of every decision from the start, not a clean-up task at the end. We built mobile-first, tested early across devices and browsers, and kept the code clean and well documented so the team could extend the site over time.",

    outcome:
      "Delivered a seamless, visually captivating digital product launch that bridges emotional brand storytelling with clear, conversion-driven automotive purchasing tools.",

    /* =================================================
       CASE STUDY SECTIONS
    =================================================

       TODO:
       Add as many sections as required.

       Every section can contain:

       title
       text
       image

    */

    sections: [
      {
        title: "Technology Used",

        points: [
          "We chose a lightweight, dependable front-end stack that keeps the site fast and easy to maintain.",

          "HTML5: semantic, well-structured markup for accessibility and search-friendliness",

          "CSS3: custom styling that brings the design to life with precision",

          "Bootstrap 5: a responsive grid and reusable components for consistent layouts",

          "JavaScript: interactive elements such as sliders, galleries and dynamic behaviour",

          "Media Queries: fine-tuned layouts for desktop, tablet and mobile breakpoints",

          "Adobe Photoshop: creating and optimising the website imagery",

          "Adobe Premiere Pro: producing and editing the video content",
        ],

        // TODO: Add overview image
        image: chryslerImage1,
      },

      {
        title: "Frontend Development",

        points: [
          "The finished site is a fast, responsive build that puts the vehicles at the centre.",

          "Fully responsive layouts that adapt cleanly across desktop, tablet and mobile using Bootstrap 5 and custom media queries",

          "Interactive vehicle sections with galleries and sliders powered by JavaScript",

          "Custom-prepared imagery from Photoshop, optimised for sharp quality at light file sizes",

          "Engaging video content produced in Premiere Pro to showcase the vehicles",

          "Consistent, reusable components that keep every page visually uniform",

          "Clean, organised code that is easy to update and extend",
        ],

        // TODO: Add overview image
        image: chryslerImage2,

        images: [chryslerImage3, chryslerImage4],
      },
    ],
  },

  /* =================================================
     02 — BEYERDYNAMIC
  ================================================= */

  {
    slug: "beyerdynamic",

    title: "Beyerdynamic Website UI",

    label: "WEBSITE DESIGN",

    category: "E-Commerce",

    year: "2023",

    featured: true,

    role: "UI/UX Designer",

    heroSummary:
      "Designing a global home for a century of German audio craftsmanship",
    // shortDescription:
    //   "Premium website interface designed around Beyerdynamic's high-end audio products.",

    description: [
      "beyerdynamic is one of the best-known names in audio technology. Founded in Berlin in 1924 and based in Heilbronn, Germany, the company makes headphones, microphones and conferencing systems for professionals and music lovers alike. We designed the global website to give this heritage brand a digital home that is as precise and well-crafted as its products. The site lets studio engineers, performers, consumers and business customers each find the right product and learn the story behind it.",
    ],

    // TODO: Add Bento thumbnail
    image: Banner,

    // TODO: Add project hero image
    heroImage: Banner,

    tools: ["Adobe XD", "Photoshop", "Illustrator"],

    services: ["UI Design", "UX Design", "Visual Design", "Responsive Design"],

    challenge: [
      "Several audiences under one brand. Professionals in studio, stage and broadcast, consumers choosing hi-fi headphones, and businesses looking for conferencing and communication solutions all need different information.",

      "A large and technical product range. Headphones, microphones, wireless systems and conference solutions come with detailed specifications that are hard to present without overwhelming visitors.",

      "Heritage and modernity together. The brand's century-long history and handmade in Germany reputation had to feel alive and current, not dated.",

      "A global audience. A worldwide site needs a clear structure and consistent experience that works across regions and languages.",

      "Premium products need a premium presentation. Audio buyers care deeply about quality, so the design had to communicate precision and craftsmanship before a visitor ever pressed play.",
    ],

    approach: [
      "We approached the project the way beyerdynamic approaches its products: with precision and attention to detail. We started from the brand's identity, structured the experience around how different audiences actually navigate, and refined the interface until every element earned its place.",
    ],

    outcome:
      "A stronger, more premium brand impression that matches the products",

    sections: [
      {
        title: "Brand Direction",

        points: [
          "We began by defining how beyerdynamic should feel on screen. The brand combines technical authority with a love of sound, so the direction focused on a few clear principles:",

          "Precision. Clean grids, sharp typography and structured layouts that reflect engineering quality",

          "Craft. Detail-rich product imagery and close-up views that highlight materials, finish and build",

          "Heritage with energy. A confident visual identity that respects the brand's history while feeling contemporary",

          "Clarity. Restrained colour and generous white space, so the products remain the focus",

          "These principles guided every later decision on typography, colour, imagery and tone.",
        ],

        // TODO: Add brand direction image
        image: bdBanner,
      },

      {
        title: "Wireframes",

        points: [
          "Before any visual styling, we worked through structure. We mapped the sitemap and user flows for the main audiences, and then built wireframes to test how people move from the homepage to product discovery to a confident decision.",

          "Audience-based navigation that lets professionals, consumers and business customers find their way quickly",

          "Clear product categories with filters for the specifications that matter most",

          "Product page layouts that balance emotive imagery with scannable technical details",

          "Space for brand storytelling, including heritage, craftsmanship and the people behind the products",

          "Consistent patterns for comparison, support and contact, so the global experience stays coherent",
        ],

        // TODO: Add wireframe image
        image: bd1,
      },

      {
        title: "Final Design",

        points: [
          "The final design brings the brand direction and the wireframes together in a polished, immersive interface.",

          "A striking homepage that introduces the brand, spotlights key products and guides visitors by interest",

          "Image-led product pages with large visuals, key features and clear specifications",

          "Smooth category browsing with filters and comparison that make a broad range easy to explore",

          "Brand and craftsmanship sections that tell the story of German engineering and handmade quality",

          "A consistent component system that keeps typography, buttons, cards and layouts uniform across the site",
        ],

        // TODO: Add final design image
        image: bd2,
        images: [bd3, bd4],
      },
    ],
  },

  /* =================================================
     03 — SYMPHONY AIR COOLER
  ================================================= */

  {
    slug: "symphony-air-cooler",

    title: "Symphony Air Cooler Website",

    label: "WEBSITE EXPERIENCE",

    category: "Consumer",

    year: "2023",

    featured: true,

    role: "UI/UX Designer",

    heroSummary:
      "A scalable design system for the world's leading air cooler brand",

    // shortDescription:
    //   "Product-focused website experience created for Symphony Air Coolers.",

    description: [
      "Symphony Limited is the world's largest air cooler manufacturer, with products spanning household, commercial and industrial cooling. Its range includes tower coolers, personal coolers, smart coolers and large-space cooling solutions, sold in more than 60 countries. We redesigned the Symphony website experience around this wide portfolio, so that a first-time homebuyer and a factory manager can each find the right product quickly.",
    ],

    // Bento grid
    image: symphonyBanner,

    video: symphonyBannerVideo,

    // Project page
    heroImage: symphonyBanner,

    heroVideo: symphonyBannerVideo,

    tools: ["Adobe XD", "Photoshop", "Illustrator"],

    services: ["UI/UX Design", "Visual Design", "Web Design"],

    challenge:
      "Symphony's strength is its breadth, and that was also the design challenge. A very wide product range. Household, commercial and industrial coolers serve very different buyers, but they all live under one brand. Technical choices for everyday buyers. Tank capacity, room size, cooling coverage and features such as smart controls are hard to compare, especially for someone buying an air cooler for the first time. A brand known for design and innovation. The interface needed to reflect that reputation rather than feel like a generic catalogue. Consistency at scale. With many product lines and pages, the experience could easily drift into inconsistent layouts and components. Both discovery and decision. The site had to inspire browsing and also help visitors make a confident choice, whether that meant buying online or finding the right product for a business.",

    approach:
      "We designed for the buying journey instead of the product list. The work moved from understanding how people choose a cooler, to building a design system that could carry the whole portfolio, to crafting the final screens.",

    outcome: "A system built to grow as new products and categories launch",

    sections: [
      {
        title: "Product Research",

        points: [
          "We began with the products and the people who buy them. We studied Symphony's range and how it divides into household, commercial and industrial categories, and which specifications matter most at each stage of the decision. We reviewed how leading appliance and consumer brands present complex products online, and mapped the main user groups: homeowners choosing for a specific room, families comparing models, and business buyers looking for large-space solutions. We then pinpointed where visitors typically get stuck, such as unclear comparisons or hard-to-scan specifications. Together these findings shaped the navigation, the filtering approach and the information shown on each product page.",
        ],

        // TODO: Add research image
        image: symphony1,
      },

      {
        title: "Design System",

        points: [
          "To keep a large portfolio consistent, we built a design system rather than designing page by page. It includes:",

          "Foundations: a defined colour palette, typography scale, spacing and grid",

          "Components: buttons, cards, filters, comparison tables, product galleries, forms and navigation patterns",

          "Product patterns: reusable layouts for product listings, specification blocks, feature highlights and category pages",

          "Responsive rules: guidance so every component works from large desktop screens to mobile",

          "The system gives Symphony a single visual language that feels fresh and cool, supports quick updates, and lets new products and pages be added without redesigning from scratch.",
        ],

        // TODO: Add design system image
        image: symphony2,
      },

      {
        title: "Final Screens",

        points: [
          "The final screens bring the research and the system together into a clear, confident experience.",

          "Homepage: a bold, product-led introduction that guides visitors by need, such as home, office, factory or warehouse",

          "Category pages: clean listings with filters for the criteria buyers care about most",

          "Product detail pages: large imagery, scannable specifications, key features and clear calls to action",

          "Comparison views: side-by-side models that make choosing simple",

          "Commercial and industrial pages: tailored layouts for business buyers, with enquiry paths for large-space solutions",

          "Mobile experience: every key screen designed for smaller devices, where much product research happens",
        ],

        // TODO: Add UI screenshots
        image: symphony3,
      },
    ],
  },

  /* =================================================
     04 — SOULINAIRE
  ================================================= */

  {
    slug: "soulinaire",

    title: "Soulinaire",

    label: "BRAND WEBSITE",

    category: "FMCG",

    year: "2023",

    featured: true,

    role: "UI/UX Designer",

    heroSummary: "A website as refined as the celebrations it caters",

    // shortDescription:
    //   "Modern FMCG website experience combining product storytelling with a premium visual language.",

    description:
      "Soulinaire is a luxury gourmet catering and lifestyle dining brand from IHCL, the hospitality company behind the Taj. It serves everything from intimate home gatherings to large-scale celebrations, with bespoke menus, world cuisine and signature hospitality. We created the brand's website to carry that sense of occasion online and to help visitors explore its catering services, its restaurant and its collaborations in one place.",

    // TODO: Add Bento thumbnail
    image: Soulinaire1,

    // TODO: Add project hero image
    heroImage: Soulinaire1,

    tools: ["Adobe XD", "Photoshop", "Illustrator"],

    services: ["UI/UX Design", "Visual Design", "Web Design"],

    challenge:
      "Soulinaire is a brand with a lot going on. The website had to handle several challenges at once: Many offerings under one name. Outdoor and event catering, a permanent restaurant, a city presence in Ahmedabad and a cultural collaboration in Mumbai all needed clear places to live without confusing visitors. Luxury has to be felt, not just stated. Premium clients judge a catering brand in seconds, so the site had to look and feel as polished as the service. Food is visual. The experience depends on atmosphere, plating and craft, so the site needed to show those qualities rather than simply describe them. A clear path to enquiry. Catering is booked through conversation. The site had to make it easy to reach the right team for the right city or occasion.",

    approach:
      "We treated the website as an extension of the hospitality experience. The goal was a digital version of arriving at a beautifully hosted event: welcoming, unhurried and detailed. We began by understanding the brand and its guests, then built a visual direction around that, and finally shaped it into a site that is easy to navigate and enquire through.",

    outcome:
      "A premium first impression that builds trust with high-value clients",

    sections: [
      {
        title: "Brand Research",

        points: [
          "We started with the brand's story and positioning: a catering brand that grew into a lifestyle dining name, shaped by celebration and by the warmth of Taj hospitality. We studied how Soulinaire presents itself across its channels and how premium catering and hospitality brands communicate online.",

          "We also identified who the site serves, from private hosts planning a gathering to corporate and event clients looking for scale and reliability.",

          "This gave us a clear picture of the brand's tone, its audience and its most important messages: bespoke menus, world cuisine, and seamless execution.",
        ],

        // TODO: Add research image
        image: Soulinaire2,
      },

      {
        title: "Visual Direction",

        points: [
          "From the research, we shaped a visual language that feels elegant without being formal. The direction focuses on:",

          "Rich, appetising imagery that puts food, setting and craft in front of the visitor",

          "A refined colour palette that signals luxury while staying warm and inviting",

          "Considered typography with a graceful hierarchy that lets the content breathe",

          "Generous white space and calm layouts that give the brand a polished, unhurried feel",
        ],

        // TODO: Add moodboard image
        image: Soulinaire3,
      },

      {
        title: "Final Website",

        points: [
          "The finished website presents the full world of Soulinaire in a clear, immersive structure.",

          "A welcoming homepage that introduces the brand and its signature hospitality at a glance",

          "Dedicated pages for gourmet catering, culinary expertise, service excellence and the brand overview",

          "Location-specific pages for the Alibaug restaurant, Ahmedabad and the IF.BE culinary experiences, each with its own character and contact details",

          "Image-led storytelling that shows the food, spaces and occasions rather than listing them",

          "Simple enquiry paths with the right contact for outdoor catering, each city and the restaurant",

          "Fully responsive layouts that look and perform beautifully on desktop, tablet and mobile",
        ],

        // TODO: Add website screenshots
        image: Soulinaire4,
      },
    ],
  },

  /* =================================================
     05 — CARZATO DASHBOARD
  ================================================= */

  {
    slug: "carzato",

    title: "Carzato",

    label: "ORE platform",

    category: "ORE platform",

    year: "2025",

    featured: true,

    role: "UI Developer",

    heroSummary:
      "A fast, scalable WordPress website for an automotive digital retail platform",

    // shortDescription:
    //   "Enterprise analytics dashboard designed to present complex business data through clear visualisation.",

    description:
      "Carzato builds digital retail technology for car dealers and automotive brands, helping shoppers start their purchase online and finish it at the dealership. We developed their marketing website in WordPress. The site explains a technical product clearly to two audiences, dealers and car buyers, and gives the Carzato team full control to update content without a developer.",

    // TODO: Add Bento thumbnail
    image: carzato1,

    // TODO: Add project hero image
    heroImage: carzato1,

    tools: ["Wordpress", "HTML", "CSS", "JavaScript"],

    services: [
      "UX Research",
      "Web Development",
      // "Dashboard Design",
      // "Data Visualization",
    ],

    challenge:
      "Two audiences, one site. Dealers and automotive businesses want to understand features and value, while consumers want to see how the car-buying experience works. Complex features, simple messaging. Online retailing, lead generation, pricing syndication and dealership integration all needed to be explained without overwhelming visitors. Lead generation as the main goal. Every page needed to move decision-makers toward a demo request or enquiry. Easy ownership. The Carzato team needed to update pages, add content and launch new campaigns without relying on developers for every change.",

    approach:
      "We chose WordPress for its flexibility, its mature ecosystem and the editing control it gives non-technical teams. Structure the content around what visitors need. We organised the pages by audience and product capability. Build for editing. Reusable sections and custom layouts let the team assemble new pages without touching code. Make performance part of the build. We optimised images, code and caching from the start rather than as a final step. Treat lead capture as core. Forms, calls to action and tracking were planned alongside the pages themselves.",

    outcome:
      "A scalable foundation that can grow with new features and campaigns",

    sections: [
      {
        title: "Project Overview",

        points: [
          "Industry: Automotive Digital Retail Technology",

          "Services: WordPress Development · Custom Functionality · Performance Optimisation · Lead Form Integration",

          "This was a development-led project. Our work covered the full technical build: setting up the WordPress environment, turning the approved structure into working pages, building custom components, integrating forms and analytics, and preparing the site for launch.",
        ],

        // TODO: Add research image
        image: carzato2,
      },

      {
        title: "Research & Discovery",

        points: [
          "Before development began, we spent time understanding the product, the audience and the technical requirements.",

          "Business and product understanding. We learned how Carzato's platform works and how its value differs for dealers and for shoppers.",

          "Content and sitemap planning. We agreed the pages, hierarchy and navigation so the build had a stable foundation.",

          "Technical requirements. We defined the functionality the site needed, such as lead forms, integrations, analytics and SEO setup, and chose a theme, plugin and hosting approach that balanced flexibility with speed.",

          "Editing workflow. We spoke with the Carzato team about how they plan to update the site, so the CMS setup fits how they actually work.",
        ],

        // TODO: Add IA/user flow image
        image: carzato3,
      },

      {
        title: "Final Website",

        points: [
          "The finished site is a responsive, fast and easy-to-manage WordPress website that presents Carzato's platform clearly and turns visitors into leads.",

          "Clear product presentation. Dedicated sections explain the platform's key capabilities in plain language.",

          "Responsive across devices. Layouts adapt to desktop, tablet and mobile, and are tested across major browsers.",

          "Lead capture built in. Contact and demo-request forms are placed along the main visitor journeys and connected to the team's inbox [or CRM].",

          "Editor-friendly CMS. Reusable blocks and custom layouts let the team update content and create new pages on their own.",
        ],

        // TODO: Add wireframe image
        image: carzato4,
      },

      // {
      //   title: "Data Visualization",

      //   text: "Add information about charts, graphs, KPIs and reporting components.",

      //   // TODO: Add chart/dashboard image
      //   image: "",
      // },

      // {
      //   title: "Final Dashboard",

      //   text: "Add final dashboard screens.",

      //   // TODO: Add final dashboard screenshots
      //   image: "",
      // },
    ],
  },

  /* =================================================
     06 — RAJ PETRO
  ================================================= */

  {
    slug: "raj-petro",

    title: "Raj Petro Oil Industry",

    label: "CORPORATE WEBSITE",

    category: "Oil & Petroleum",

    year: "2023",

    featured: true,

    role: "UI/UX Designer",

    heroSummary:
      "Redesigning the digital face of a specialty lubricants leader",

    description:
      "Raj Petro manufactures lubricants, process oils and specialty petroleum products for industries ranging from power and automotive to food and pharma. We redesigned their website to present a large, technical product range clearly, build trust with B2B buyers, and reflect the scale of a company that serves customers worldwide.",

    // TODO: Add Bento thumbnail
    image: rajbanner,

    // TODO: Add project hero image
    heroImage: rajbanner,

    tools: ["Adobe XD", "Photoshop", "Illustrator"],

    services: ["UI/UX Design", "Corporate Web Design", "Visual Design"],

    challenge:
      "Industrial buyers don't browse, they search with a purpose. Raj Petro's old site made that difficult. A large catalogue with no clear logic. Many product categories, grades and applications competed for attention, which made it hard for visitors to find the right product. A brand that outgrew its website. The company's global reach and quality standards weren't reflected in the design. Different audiences, one experience. Distributors, OEMs, industrial buyers and partners all have different needs, but the site treated them the same.",

    approach:
      "We designed around how Raj Petro's buyers actually look for products, rather than around how the company is organised internally. The process had three stages.",

    outcome:
      "A modern, professional identity that builds trust with B2B buyers",

    sections: [
      {
        title: "Project Discovery",

        text: "We started with the business before the screens. Stakeholder conversations helped us understand Raj Petro's priorities, markets and brand positioning. We audited the existing site and competitor sites in the lubricants and specialty oils space to see where visitors got stuck and what the best sites do well. We then defined the key user groups and their main tasks, such as finding a product by application, checking specifications, verifying credentials and contacting the right team. These findings shaped the project goals and gave every later decision a clear reference point.",

        // TODO: Add discovery image
        image: raj1,
      },

      {
        title: "Information Architecture",

        text: "With a catalogue this large, structure matters more than any visual choice. We reorganised the content around two intuitive entry points: industry and application, and product type. We mapped the full sitemap, simplified the navigation, and defined clear page hierarchies and labels. We also planned user flows for the most important journeys, from landing page to product detail to enquiry, so no key action is more than a few clicks away. Wireframes tested this structure before any visual design began.",

        // TODO: Add sitemap image
        image: B2B,
      },

      {
        title: "UI Design",

        text: "The visual design reflects the confidence and reliability of the brand. We built a clean, modern interface with a strong typographic hierarchy, generous spacing and a considered colour palette that fits the industrial setting without feeling heavy. Product pages present specifications, applications and downloads in a scannable format. Consistent components and a flexible design system keep the site coherent as it grows, and every layout is responsive across desktop, tablet and mobile.",

        // TODO: Add UI screenshots
        image: raj2,
        images: [raj3, raj4],
      },
    ],
  },

  /* =================================================
     07 — ADD MORE PROJECTS BELOW
  =================================================

     Copy this structure whenever you add
     another project.

  ================================================= */
];

/*
====================================================
HELPER FUNCTIONS
====================================================
*/

/* Find project by slug */

export const getProjectBySlug = (slug) => {
  console.log("URL SLUG:", slug);
  console.log(
    "AVAILABLE SLUGS:",
    projects.map((project) => project.slug),
  );

  return projects.find(
    (project) => project.slug.toLowerCase() === slug.toLowerCase(),
  );
};

/* Get featured projects */

export const getFeaturedProjects = () => {
  return projects.filter((project) => project.featured).slice(0, 6);
};

/* Get all projects */

export const getAllProjects = () => {
  return projects;
};

/* ============================================================
   PROJECT STRATEGY CONTENT
   Representative personas and reconstructed design direction.
   These are portfolio presentation frameworks, not claims of
   independently validated user research or original token files.
============================================================ */
export const projectFrameworks = {
  "chrysler-pacifica": {
    persona: {
      name: "The considered family buyer",
      type: "Representative audience profile",
      summary:
        "A household decision-maker researching a family vehicle across several visits and devices.",
      goals: [
        "Understand seating, safety, comfort and storage at a glance",
        "Compare trims and available features confidently",
        "Move easily from online research to a dealer conversation",
      ],
      needs: [
        "Clear, comparable vehicle information",
        "Useful imagery and feature explanations",
        "Visible routes to pricing, offers and dealer support",
      ],
      friction: [
        "Dense specifications can be difficult to scan",
        "Large media can slow mobile browsing",
        "Important purchase actions can become buried in brand content",
      ],
    },
    ia: {
      intro:
        "Organise the showroom around the questions a family buyer needs to answer, then connect exploration to the next ownership step.",
      groups: [
        {
          title: "Discover",
          items: [
            "Homepage and brand story",
            "Pacifica overview",
            "Key features and highlights",
          ],
        },
        {
          title: "Evaluate",
          items: [
            "Trim and package details",
            "Specifications and hybrid information",
            "Gallery and feature exploration",
          ],
        },
        {
          title: "Take action",
          items: [
            "Build and price",
            "Offers and incentives",
            "Find a dealer / request information",
          ],
        },
      ],
      journey:
        "Homepage → Pacifica overview → Compare trims and features → Build and price → Dealer / enquiry",
    },
    approach: [
      {
        title: "Lead with the vehicle",
        text: "Use confident automotive imagery and clear feature storytelling to establish desirability before introducing detailed specifications.",
      },
      {
        title: "Make comparison easier",
        text: "Group trim, package and feature information into predictable patterns that support scanning and evaluation.",
      },
      {
        title: "Connect research to action",
        text: "Keep build-and-price, offers and dealer pathways visible at relevant decision points.",
      },
      {
        title: "Design for real-world performance",
        text: "Use responsive layouts, reusable components and considered media handling across devices.",
      },
    ],
    system: {
      note: "Live-site reference captured from computed browser styles. The sampled H1 and H2 both report 14px; this may reflect the selected elements rather than the full display type scale. The link blue may be a browser-default link style.",
      palette: [
        {
          name: "Black",
          value: "#000000",
          use: "Body text and button text",
        },
        {
          name: "White",
          value: "#FFFFFF",
          use: "H1 and paragraph text on dark surfaces",
        },
        {
          name: "Link blue",
          value: "#0000EE",
          use: "Computed hyperlink colour; verify against brand guidelines",
        },
      ],
      typography: [
        {
          role: "Body / default",
          font: "Roboto",
          size: "14px",
          weight: "400",
        },
        {
          role: "H1 — main heading",
          font: "Roboto",
          size: "14px",
          weight: "700",
          note: "Computed style from the sampled H1",
        },
        {
          role: "H2 — section heading",
          font: "Roboto",
          size: "14px",
          weight: "700",
        },
        {
          role: "Paragraph",
          font: "Roboto",
          size: "14px",
          weight: "400",
        },
        {
          role: "Link",
          font: "Roboto",
          size: "14px",
          weight: "400",
        },
        {
          role: "Button",
          font: "Roboto",
          size: "14px",
          weight: "400",
        },
      ],
      type: "Roboto throughout the sampled interface: 14px regular body, 14px bold sampled headings, and 14px regular links and buttons.",
      components: [
        "Vehicle cards and trim selectors",
        "Feature and specification rows",
        "Image galleries",
        "Primary and secondary actions",
        "Dealer and enquiry pathways",
      ],
      principles: [
        "Strong vehicle-led imagery",
        "Clear product information",
        "Responsive content hierarchy",
        "Accessible contrast and focus states",
      ],
    },
  },
  beyerdynamic: {
    persona: {
      name: "The detail-driven audio professional",
      type: "Representative audience profile",
      summary:
        "An audio professional or enthusiast evaluating equipment where sound quality, technical fit and build matter.",
      goals: [
        "Find equipment for a specific studio, stage or listening need",
        "Compare technical specifications and product variants",
        "Trust the quality and heritage behind the product",
      ],
      needs: [
        "Audience-relevant product discovery",
        "Scannable technical information",
        "Clear support and product guidance",
      ],
      friction: [
        "A broad catalogue can feel overwhelming",
        "Different audiences need different entry points",
        "Technical detail can compete with product storytelling",
      ],
    },
    ia: {
      intro:
        "Use audience and product category as complementary ways into a global catalogue, with consistent paths from discovery to product evaluation.",
      groups: [
        {
          title: "Explore by audience",
          items: [
            "Studio and broadcast",
            "Stage and live performance",
            "Consumer audio",
            "Business and conferencing",
          ],
        },
        {
          title: "Explore by product",
          items: [
            "Headphones",
            "Microphones",
            "Wireless systems",
            "Conference solutions",
          ],
        },
        {
          title: "Build confidence",
          items: [
            "Product detail and specifications",
            "Brand heritage and craftsmanship",
            "Support and contact",
          ],
        },
      ],
      journey:
        "Audience or category → Product listing → Filter / compare → Product detail → Support or purchase pathway",
    },
    approach: [
      {
        title: "Respect the craft",
        text: "Translate the brand's engineering heritage into a precise, restrained visual language.",
      },
      {
        title: "Separate needs without fragmenting the brand",
        text: "Give professionals, consumers and business buyers relevant navigation while retaining shared patterns.",
      },
      {
        title: "Balance emotion and evidence",
        text: "Pair immersive product imagery with scannable specifications and practical product information.",
      },
      {
        title: "Create repeatable page patterns",
        text: "Use consistent product, category and editorial structures to support a large global catalogue.",
      },
    ],
    system: {
      note: "Live-site reference captured from computed browser styles. MontRegular and MontBold are the exact computed font-family names. The H1 selector was not found in the sampled page.",
      palette: [
        {
          name: "Black",
          value: "#000000",
          use: "Default body text",
        },
        {
          name: "White",
          value: "#FFFFFF",
          use: "Page background and sampled H2 / paragraph text",
        },
        {
          name: "Link colour",
          value: "rgba(3, 3, 23, 0.333)",
          use: "Computed link text; translucent",
        },
        {
          name: "Button text",
          value: "rgba(0, 0, 0, 0.26)",
          use: "Computed button text; translucent",
        },
        {
          name: "Button surface",
          value: "rgba(0, 0, 0, 0.12)",
          use: "Computed button background; translucent",
        },
      ],
      typography: [
        {
          role: "Body / default",
          font: 'MontRegular, "MontRegular Fallback"',
          size: "17.52px",
          weight: "400",
        },
        {
          role: "H1 — main heading",
          font: 'MontBold, "MontBold Fallback"',
          size: "50px",
          weight: "400",
        },
        {
          role: "H2 — section heading",
          font: 'MontBold, "MontBold Fallback"',
          size: "50px",
          weight: "400",
        },
        {
          role: "Paragraph",
          font: 'MontRegular, "MontRegular Fallback"',
          size: "16px",
          weight: "400",
        },
        {
          role: "Link",
          font: 'MontRegular, "MontRegular Fallback"',
          size: "14.76px",
          weight: "400",
        },
        {
          role: "Button",
          font: 'MontRegular, "MontRegular Fallback"',
          size: "14.88px",
          weight: "500",
        },
      ],
      type: "MontRegular for body copy and utility text; MontBold for section headings. Preserve the exact Mont font-family names and fallback stacks.",
      components: [
        "Audience and product navigation",
        "Product cards",
        "Specification tables",
        "Category filters",
        "Comparison patterns",
        "Support links",
      ],
      principles: [
        "Precision over decoration",
        "Product-first imagery",
        "Consistent technical information",
        "Clear global navigation",
      ],
    },
  },
  "symphony-air-cooler": {
    persona: {
      name: "The practical cooling researcher",
      type: "Representative audience profile",
      summary:
        "A homeowner or facilities buyer trying to match a cooling product to a room, space or operating need.",
      goals: [
        "Identify the right cooler category for the space",
        "Compare capacity, coverage and useful features",
        "Understand the difference between models before contacting or buying",
      ],
      needs: [
        "Simple category entry points",
        "Comparable specifications",
        "Guidance that translates technical features into everyday benefits",
      ],
      friction: [
        "A wide product range makes browsing difficult",
        "Specifications are hard to compare in isolation",
        "Home and industrial buyers have different decision criteria",
      ],
    },
    ia: {
      intro:
        "Structure discovery around the cooling context first, then let visitors narrow by product family and compare relevant specifications.",
      groups: [
        {
          title: "Choose your space",
          items: ["Home", "Office and commercial", "Factory and warehouse"],
        },
        {
          title: "Explore products",
          items: [
            "Personal and tower coolers",
            "Room and desert coolers",
            "Smart coolers",
            "Commercial and industrial systems",
          ],
        },
        {
          title: "Evaluate",
          items: [
            "Product specifications",
            "Features and benefits",
            "Model comparison",
            "Enquiry / purchase path",
          ],
        },
      ],
      journey:
        "Space or need → Product category → Filter models → Compare specifications → Product detail → Purchase / enquiry",
    },
    approach: [
      {
        title: "Start with the buying context",
        text: "Frame product discovery around home, office and industrial needs rather than exposing the full catalogue at once.",
      },
      {
        title: "Translate specifications",
        text: "Present room coverage, tank capacity and feature information in clear, comparable formats.",
      },
      {
        title: "Build a scalable visual language",
        text: "Create reusable product, category, filter and comparison patterns for a growing portfolio.",
      },
      {
        title: "Support every screen size",
        text: "Keep key product information and actions accessible on mobile as well as desktop.",
      },
    ],
    system: {
      note: "Live-site reference captured from computed browser styles. Font-family values are Museo Sans 500 and Museo Sans 700; the additional system fallback stack is omitted here for readability.",
      palette: [
        {
          name: "Symphony blue",
          value: "#1172B8",
          use: "Primary H1 and H2 headings",
        },
        {
          name: "Lime green",
          value: "#B1CB32",
          use: "Computed button text / accent",
        },
        {
          name: "Black",
          value: "#000000",
          use: "Body and paragraph text",
        },
        {
          name: "White",
          value: "#FFFFFF",
          use: "Main page background",
        },
        {
          name: "Link blue",
          value: "#0D6EFD",
          use: "Hyperlinks",
        },
      ],
      typography: [
        {
          role: "Body / default",
          font: "Museo Sans 500",
          size: "18px",
          weight: "400",
        },
        {
          role: "H1 — main heading",
          font: "Museo Sans 700",
          size: "40px",
          weight: "600",
        },
        {
          role: "H2 — section heading",
          font: "Museo Sans 700",
          size: "30px",
          weight: "600",
        },
        {
          role: "Paragraph",
          font: "Museo Sans 500",
          size: "18px",
          weight: "400",
        },
        {
          role: "Link",
          font: "Museo Sans 500",
          size: "18px",
          weight: "400",
        },
        {
          role: "Button",
          font: "Museo Sans 500",
          size: "18px",
          weight: "400",
        },
      ],
      type: "Museo Sans 700 for headings and Museo Sans 500 for body copy, links and buttons.",
      components: [
        "Product category tiles",
        "Product cards",
        "Specification highlights",
        "Comparison tables",
        "Feature sections",
        "Enquiry actions",
      ],
      principles: [
        "Clarity for first-time buyers",
        "Consistent product metadata",
        "Reusable catalogue patterns",
        "Responsive product imagery",
      ],
    },
  },
  soulinaire: {
    persona: {
      name: "The experience-led host",
      type: "Representative audience profile",
      summary:
        "A private or corporate host looking for a premium food and hospitality partner for a meaningful occasion.",
      goals: [
        "Understand the quality and style of the experience",
        "Explore catering formats and relevant locations",
        "Reach the right team to discuss a bespoke requirement",
      ],
      needs: [
        "Atmospheric food and event imagery",
        "Clear service and location information",
        "A reassuring, personal enquiry path",
      ],
      friction: [
        "Multiple offerings can be difficult to distinguish",
        "A generic catalogue can weaken a premium impression",
        "Visitors may not know which contact suits their event",
      ],
    },
    ia: {
      intro:
        "Present the brand as one connected hospitality world, while giving each service, venue and collaboration a clear destination.",
      groups: [
        {
          title: "Discover the brand",
          items: [
            "Soulinaire story",
            "Culinary philosophy",
            "Hospitality and service approach",
          ],
        },
        {
          title: "Explore experiences",
          items: [
            "Outdoor and event catering",
            "Restaurant / dining",
            "Culinary collaborations",
          ],
        },
        {
          title: "Plan a visit or event",
          items: [
            "Location-specific information",
            "Experience details and imagery",
            "Enquiry and contact",
          ],
        },
      ],
      journey:
        "Homepage → Experience type → Service / location detail → Relevant imagery and information → Enquiry",
    },
    approach: [
      {
        title: "Make the experience tangible",
        text: "Use food, setting and occasion imagery to communicate atmosphere before asking visitors to read long descriptions.",
      },
      {
        title: "Keep the brand calm and considered",
        text: "Use generous space, refined typography and a warm visual tone to express premium hospitality.",
      },
      {
        title: "Clarify the different offerings",
        text: "Give catering, restaurant and collaboration experiences distinct but related content pathways.",
      },
      {
        title: "Make enquiry feel personal",
        text: "Guide visitors to the right contact based on service and location.",
      },
    ],
    system: {
      note: "Live-site reference captured from computed browser styles. The sampled page uses both Muli and Mulish naming, retained exactly as reported. The button background was transparent in the sampled state.",
      palette: [
        {
          name: "Burgundy",
          value: "#953637",
          use: "Computed H2 heading colour",
        },
        {
          name: "Black",
          value: "#000000",
          use: "Body and paragraph text",
        },
        {
          name: "White",
          value: "#FFFFFF",
          use: "Page background and H1 text",
        },
        {
          name: "Link blue",
          value: "#007BFF",
          use: "Computed hyperlink colour",
        },
        {
          name: "Button text",
          value: "rgba(0, 0, 0, 0.8)",
          use: "Computed button text; sampled background is transparent",
        },
      ],
      typography: [
        {
          role: "Body / default",
          font: "Mulish, sans-serif",
          size: "24px",
          weight: "400",
        },
        {
          role: "H1 — main heading",
          font: '"IM Fell French Canon"',
          size: "55.6px",
          weight: "100",
        },
        {
          role: "H2 — section heading",
          font: "Muli",
          size: "50.4px",
          weight: "600",
        },
        {
          role: "Paragraph",
          font: "Muli",
          size: "24px",
          weight: "400",
        },
        {
          role: "Link",
          font: "Mulish, sans-serif",
          size: "24px",
          weight: "400",
        },
        {
          role: "Button",
          font: "Mulish, sans-serif",
          size: "24px",
          weight: "400",
        },
      ],
      type: "IM Fell French Canon for expressive H1 display; Muli for H2 and paragraph text; Mulish for body defaults, links and buttons.",
      components: [
        "Editorial image blocks",
        "Experience cards",
        "Location and service panels",
        "Experience detail sections",
        "Enquiry actions",
      ],
      principles: [
        "Atmosphere before density",
        "Editorial pacing",
        "Clear service distinctions",
        "Warm, restrained contrast",
      ],
    },
  },
  carzato: {
    persona: {
      name: "The dealership decision-maker",
      type: "Representative audience profile",
      summary:
        "A dealer principal or automotive retail lead assessing technology that could improve the digital car-buying journey.",
      goals: [
        "Understand the platform and its business value",
        "See how the solution fits dealership operations",
        "Request a relevant product demonstration",
      ],
      needs: [
        "Plain-language feature explanations",
        "Credible use cases and product context",
        "A low-friction demo or enquiry route",
      ],
      friction: [
        "Technical capabilities can sound abstract",
        "Dealer and shopper perspectives can become mixed",
        "The main conversion action can be lost among feature content",
      ],
    },
    ia: {
      intro:
        "Keep the marketing site focused on the platform proposition, with clear routes for business buyers and shoppers to understand their part in the journey.",
      groups: [
        {
          title: "Understand Carzato",
          items: [
            "Platform overview",
            "How digital retail works",
            "Value proposition",
          ],
        },
        {
          title: "Explore capabilities",
          items: [
            "Online retail experience",
            "Lead generation",
            "Pricing and dealership integration",
          ],
        },
        {
          title: "Convert",
          items: ["Dealer / business information", "Demo request", "Contact"],
        },
      ],
      journey:
        "Homepage → Platform overview → Relevant capability → Business value → Demo request / contact",
    },
    approach: [
      {
        title: "Explain the product simply",
        text: "Translate a technical automotive retail platform into clear capability-led content.",
      },
      {
        title: "Prioritise the business audience",
        text: "Make the value for dealers and automotive businesses easy to identify, while still explaining the shopper experience.",
      },
      {
        title: "Design around conversion",
        text: "Place demo and enquiry actions at natural points in the product story.",
      },
      {
        title: "Build for the content team",
        text: "Use reusable WordPress sections and editable page structures so the team can manage campaigns and updates.",
      },
    ],
    system: {
      note: "Live-site reference captured from computed browser styles. H1 was not found in the sampled DOM. The 46px Poppins style was reported on a paragraph element and is labelled accordingly rather than assumed to be an H1.",
      palette: [
        {
          name: "Brand purple",
          value: "#543D81",
          use: "Computed button background",
        },
        {
          name: "Link blue",
          value: "#2EA3F2",
          use: "Hyperlinks",
        },
        {
          name: "Black",
          value: "#000000",
          use: "Large Poppins paragraph text",
        },
        {
          name: "Grey",
          value: "#666666",
          use: "Default body text",
        },
        {
          name: "White",
          value: "#FFFFFF",
          use: "Page background, sampled H2 and button text",
        },
      ],
      typography: [
        {
          role: "Body / default",
          font: '"Open Sans", Helvetica, Arial, Lucida, sans-serif',
          size: "16px",
          weight: "500",
        },
        {
          role: "H1 — main heading",
          font: "Montserrat, Helvetica, Arial, Lucida, sans-serif",
          size: "22px",
          weight: "700",
        },
        {
          role: "H2 — section heading",
          font: "Montserrat, Helvetica, Arial, Lucida, sans-serif",
          size: "18px",
          weight: "700",
        },
        {
          role: "Paragraph (sampled large text)",
          font: "Poppins, Helvetica, Arial, Lucida, sans-serif",
          size: "46px",
          weight: "700",
        },
        {
          role: "Link",
          font: '"Open Sans", Helvetica, Arial, Lucida, sans-serif',
          size: "16px",
          weight: "500",
        },
        {
          role: "Button",
          font: "Roboto, Helvetica, Arial, Lucida, sans-serif",
          size: "14px",
          weight: "700",
        },
      ],
      type: "Open Sans for body and links, Montserrat for section headings, Poppins for the sampled large paragraph style, and Roboto for buttons.",
      components: [
        "Capability cards",
        "Feature sections",
        "Process steps",
        "Lead forms",
        "Primary demo action",
        "Reusable CMS content blocks",
      ],
      principles: [
        "Business value first",
        "Clear conversion hierarchy",
        "Reusable content modules",
        "Performance-conscious implementation",
      ],
    },
  },
  "raj-petro": {
    persona: {
      name: "The specification-led industrial buyer",
      type: "Representative audience profile",
      summary:
        "A procurement, engineering or distribution professional sourcing a specialty lubricant for a defined application.",
      goals: [
        "Find the right product by industry or application",
        "Check grades, specifications and supporting documents",
        "Contact the correct regional or product team",
      ],
      needs: [
        "Logical product taxonomy",
        "Scannable technical data",
        "Clear company credentials and contact routes",
      ],
      friction: [
        "A large catalogue can be difficult to navigate",
        "Internal product terminology may not match buyer language",
        "Technical credibility is hard to assess when information is scattered",
      ],
    },
    ia: {
      intro:
        "Provide two clear catalogue entry points—industry/application and product type—then connect both to consistent product detail and enquiry pages.",
      groups: [
        {
          title: "Discover by need",
          items: ["Industry", "Application", "Recommended product families"],
        },
        {
          title: "Discover by product",
          items: [
            "Product categories",
            "Grades and variants",
            "Product detail",
          ],
        },
        {
          title: "Validate and connect",
          items: [
            "Specifications and downloads",
            "Quality and company credentials",
            "Contact / product enquiry",
          ],
        },
      ],
      journey:
        "Industry or product type → Relevant category → Product detail → Specifications / downloads → Enquiry",
    },
    approach: [
      {
        title: "Organise around buyer language",
        text: "Make industry, application and product type clear starting points instead of relying only on internal catalogue structures.",
      },
      {
        title: "Make technical information scannable",
        text: "Give specifications, applications and downloads predictable locations on product pages.",
      },
      {
        title: "Reinforce trust",
        text: "Use a confident corporate visual language and make company capabilities and credentials easy to find.",
      },
      {
        title: "Keep the system extensible",
        text: "Use consistent page structures and reusable components for a broad and evolving product range.",
      },
    ],
    system: {
      note: "Live-site reference captured from computed browser styles. The paragraph text is white at 90% opacity; the sample does not establish a separate accent colour.",
      palette: [
        {
          name: "Near black",
          value: "#0A0A0A",
          use: "Body and heading text",
        },
        {
          name: "White",
          value: "#FFFFFF",
          use: "Page background",
        },
        {
          name: "White 90%",
          value: "rgba(255, 255, 255, 0.9)",
          use: "Paragraph text on dark surfaces",
        },
        {
          name: "Slate grey",
          value: "#374151",
          use: "Computed link and button text",
        },
      ],
      typography: [
        {
          role: "Body / default",
          font: "Poppins, sans-serif",
          size: "16px",
          weight: "400",
        },
        {
          role: "H1 — main heading",
          font: "Poppins, sans-serif",
          size: "72px",
          weight: "700",
        },
        {
          role: "H2 — section heading",
          font: "Poppins, sans-serif",
          size: "18px",
          weight: "600",
        },
        {
          role: "Paragraph",
          font: "Poppins, sans-serif",
          size: "18px",
          weight: "400",
        },
        {
          role: "Link",
          font: "Poppins, sans-serif",
          size: "16px",
          weight: "400",
        },
        {
          role: "Button",
          font: "Poppins, sans-serif",
          size: "16px",
          weight: "400",
        },
      ],
      type: "Poppins throughout the sampled interface, with a 72px bold H1, 18px semibold H2 and regular-weight supporting text.",
      components: [
        "Industry navigation",
        "Product category cards",
        "Product data tables",
        "Download links",
        "Credential panels",
        "Enquiry forms",
      ],
      principles: [
        "Findability over decoration",
        "Consistent technical structure",
        "Trust through clarity",
        "Scalable catalogue patterns",
      ],
    },
  },
};

/* ============================================================
   CASE STUDY ENHANCEMENTS
   Strategic framing and rationale reconstructed from the
   project descriptions and representative audience needs.
   Outcomes are qualitative design intentions, not measured KPIs.
============================================================ */
export const caseStudyEnhancements = {
  "chrysler-pacifica": {
    evidenceNote:
      "Audience needs and pain points are representative hypotheses based on the vehicle-shopping context and the project scope; validate with research before presenting them as interview findings.",
    problem:
      "A family vehicle purchase involves many connected questions—space, safety, comfort, trim differences, ownership costs and dealer availability. If these details are spread across disconnected pages, shoppers have to work harder to build confidence.",
    objectives: [
      "Help families understand the Pacifica proposition quickly",
      "Make features and trim differences easier to scan",
      "Connect product research to build-and-price, offers and dealer support",
    ],
    insights: [
      "Family buyers evaluate the vehicle as a system for everyday life, not as a list of isolated features",
      "High-consideration purchases require repeated, non-linear visits",
      "The path from inspiration to practical next steps must remain visible",
    ],
    decisions: [
      {
        title: "Lifestyle-led storytelling before specification",
        rationale:
          "Lead with vehicle imagery and real-use benefits, then reveal supporting details. This helps shoppers understand why a feature matters before comparing its technical attributes.",
      },
      {
        title: "A predictable structure for trim and feature evaluation",
        rationale:
          "Keep comparable information in consistent locations so visitors can move between variants without relearning the page structure.",
      },
      {
        title: "Action points close to decision content",
        rationale:
          "Place build-and-price, offers and dealer routes near relevant product information, reducing the gap between evaluation and action.",
      },
    ],
    responsive: [
      "Keep key vehicle facts and primary actions easy to reach on smaller screens",
      "Use responsive image handling so large automotive media does not overwhelm mobile browsing",
      "Stack comparison and feature content into clear, readable sequences",
    ],
    outcome:
      "The intended experience is a more confident research journey: understand the vehicle, evaluate the right configuration and move naturally toward a dealer or purchase conversation. No conversion or usability metrics are claimed.",
  },
  beyerdynamic: {
    evidenceNote:
      "Audience groups and friction points are representative profiles inferred from the product categories and specialist audio context; they are not presented as validated interview findings.",
    problem:
      "A global audio catalogue serves very different audiences—from studio engineers and performers to everyday listeners and business teams. A single undifferentiated browsing path can make relevant products and technical information harder to find.",
    objectives: [
      "Create clear entry points for distinct audio audiences",
      "Make product categories and technical details easier to explore",
      "Maintain a consistent experience across a broad catalogue",
    ],
    insights: [
      "The same product attribute can matter differently to a musician, engineer or consumer",
      "Technical specifications are essential evidence, but need a scannable hierarchy",
      "Brand heritage and product performance should reinforce one another",
    ],
    decisions: [
      {
        title: "Audience and category as parallel navigation paths",
        rationale:
          "Let visitors start from the work they do or the product they need. This supports different mental models without splitting the brand into disconnected experiences.",
      },
      {
        title: "Product storytelling paired with technical proof",
        rationale:
          "Use strong product imagery to create interest, then make specifications and practical details easy to scan for informed evaluation.",
      },
      {
        title: "Reusable catalogue page patterns",
        rationale:
          "Apply consistent structures to category, listing and product-detail pages so a large range remains predictable as it grows.",
      },
    ],
    responsive: [
      "Preserve category and audience navigation in compact mobile patterns",
      "Prioritise the most decision-relevant specifications before secondary detail",
      "Keep product imagery, variant information and support links usable across screen sizes",
    ],
    outcome:
      "The intended result is a catalogue that feels easier to navigate for different audio audiences while retaining a precise, product-led brand experience. No sales or engagement lift is claimed.",
  },
  "symphony-air-cooler": {
    evidenceNote:
      "The audience needs and insights are representative hypotheses drawn from the range of home, commercial and industrial cooling products; they should not be described as user-tested findings.",
    problem:
      "A broad cooling portfolio can be difficult to navigate when visitors must understand product families and technical specifications before knowing which models suit their space.",
    objectives: [
      "Help visitors start with their cooling context",
      "Translate product specifications into useful buying information",
      "Make model evaluation consistent across the catalogue",
    ],
    insights: [
      "Room size and usage context are often more intuitive starting points than internal product names",
      "Specifications become more useful when presented in comparable formats",
      "Home and industrial buyers need different levels and types of information",
    ],
    decisions: [
      {
        title: "Start discovery with the space or use case",
        rationale:
          "Organise the first step around home, office or industrial needs. This reduces the need for visitors to understand the catalogue taxonomy upfront.",
      },
      {
        title: "Turn specifications into decision support",
        rationale:
          "Give capacity, coverage and feature information a consistent hierarchy so visitors can compare models with less cognitive effort.",
      },
      {
        title: "Build repeatable product and category modules",
        rationale:
          "Use common card, filter and detail patterns to keep the experience coherent across a wide and evolving product range.",
      },
    ],
    responsive: [
      "Keep category choices and key product attributes visible on mobile",
      "Use stacked specification groups instead of dense desktop tables where needed",
      "Maintain clear enquiry or purchase actions near product information",
    ],
    outcome:
      "The intended experience is a clearer route from cooling need to suitable product, with more consistent information for evaluating models. No measured reduction in decision time is claimed.",
  },
  soulinaire: {
    evidenceNote:
      "The audience profile and journey are representative of premium catering and hospitality enquiries. They are strategic design assumptions unless supported by documented customer research.",
    problem:
      "Premium hospitality is experiential and often bespoke. A website that relies only on generic service descriptions may not communicate atmosphere, quality or the range of occasions the brand can support.",
    objectives: [
      "Communicate the brand's premium character through the visual experience",
      "Help visitors understand services and experience formats",
      "Make it easy to begin a tailored enquiry",
    ],
    insights: [
      "Visitors need to imagine the experience before they enquire",
      "Editorial imagery and concise storytelling can communicate quality more effectively than dense copy",
      "Different occasions require clear service distinctions and a personal next step",
    ],
    decisions: [
      {
        title: "Lead with atmosphere and editorial imagery",
        rationale:
          "Give photography and expressive typography room to communicate the emotional quality of the experience before visitors reach detailed service information.",
      },
      {
        title: "Separate experiences into clear content pathways",
        rationale:
          "Organise offerings so private hosts and corporate planners can identify the most relevant service without reading every section.",
      },
      {
        title: "Keep the enquiry path visible but considered",
        rationale:
          "Use clear contact prompts at natural moments in the story, preserving a premium tone without making the interface feel overly transactional.",
      },
    ],
    responsive: [
      "Retain the visual impact of imagery while controlling crop and load behaviour",
      "Reflow editorial layouts into a comfortable single-column reading rhythm",
      "Keep service details and enquiry actions accessible without crowding the mobile viewport",
    ],
    outcome:
      "The intended experience is a more distinctive brand presentation that helps visitors understand the offer and take a confident first step toward a bespoke conversation. No booking or enquiry uplift is claimed.",
  },
  carzato: {
    evidenceNote:
      "The buyer profile and friction points are representative B2B assumptions based on the platform's dealership focus; they are not claims of validated stakeholder or customer research.",
    problem:
      "Automotive retail technology can be difficult to explain when platform capabilities, dealership value and the shopper-facing experience are mixed together. Business visitors need to understand the proposition and know what to do next.",
    objectives: [
      "Explain the platform in clear business language",
      "Connect capabilities to dealership needs and value",
      "Create a focused path to a demo or business enquiry",
    ],
    insights: [
      "Dealership decision-makers need to understand operational relevance, not just feature names",
      "The shopper experience is important context but should not obscure the B2B proposition",
      "A clear demo route is a natural next step for a considered business purchase",
    ],
    decisions: [
      {
        title: "Explain outcomes before technical detail",
        rationale:
          "Frame capabilities around the dealership problem they address, then provide supporting feature information for visitors who want depth.",
      },
      {
        title: "Separate dealer and shopper perspectives",
        rationale:
          "Make the primary business audience clear while using the shopper journey to demonstrate how the platform works in practice.",
      },
      {
        title: "Place demo actions at moments of intent",
        rationale:
          "Repeat a consistent demo or contact action after the proposition and key capabilities have been explained, rather than relying on a single generic CTA.",
      },
    ],
    responsive: [
      "Keep the platform proposition and demo action prominent on narrow screens",
      "Convert multi-column feature explanations into scannable vertical sections",
      "Ensure forms and contact controls remain comfortable to use on touch devices",
    ],
    outcome:
      "The intended experience is a clearer B2B product story that helps dealership teams understand the platform and move toward a relevant conversation. No lead-generation figures are claimed.",
  },
  "raj-petro": {
    evidenceNote:
      "The buyer profile and catalogue insights are representative hypotheses based on the industrial product range and the project description. Stakeholder conversations are mentioned in the project narrative; do not add interview counts or findings unless records are available.",
    problem:
      "Industrial buyers often arrive with a specific industry, application or technical requirement. A catalogue organised only around internal product naming can make it difficult to identify a suitable product and verify its fit.",
    objectives: [
      "Create more than one intuitive route into the catalogue",
      "Make applications, specifications and supporting documents easy to locate",
      "Connect product evaluation to the correct enquiry team",
    ],
    insights: [
      "Buyers may know the application before they know the product name",
      "Technical information and documentation are part of the trust-building process",
      "A large catalogue needs consistent structures to remain understandable as it expands",
    ],
    decisions: [
      {
        title: "Organise discovery around industry and application",
        rationale:
          "Offer need-led entry points alongside product categories so visitors can browse using the language of their work.",
      },
      {
        title: "Standardise product information",
        rationale:
          "Give applications, grades, specifications and downloads predictable locations, making technical evaluation easier across product families.",
      },
      {
        title: "Connect proof to the enquiry path",
        rationale:
          "Place company credentials and contact routes alongside relevant product information so visitors can validate capability and reach the right team.",
      },
    ],
    responsive: [
      "Keep catalogue entry points clear in compact navigation",
      "Present technical attributes in readable stacked groups on mobile",
      "Make downloadable documents and enquiry actions easy to tap and identify",
    ],
    outcome:
      "The intended experience is a more navigable B2B catalogue that supports product discovery, technical evaluation and enquiry. No lead or revenue improvement is claimed.",
  },
};

export default projects;
