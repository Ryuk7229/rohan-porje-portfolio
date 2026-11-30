// UX documentation for the six portfolio case studies.
// Visual tokens are reconstructed design directions where exact source tokens
// were not supplied. Personas are illustrative, not research participant records.

export const projectUxData = {
  "chrysler-pacifica": {
    system: {
      note: "Reconstructed visual direction based on the automotive launch experience; confirm exact brand tokens against the original design files.",
      colors: [["Midnight", "#101820"], ["Chrysler Blue", "#174A78"], ["Cloud", "#F3F5F6"], ["Graphite", "#3D454C"], ["Accent", "#B7C7D5"]],
      type: "Modern sans-serif; bold display headlines, clear vehicle labels and highly legible specification text.",
      scale: "Display 56–72 · H1 40–48 · H2 28–32 · Body 16 · Caption 12–13",
      spacing: "8pt base rhythm · 24–32px content gutters · 12-column desktop grid · stacked single-column mobile layouts",
      components: ["Primary / secondary CTAs", "Vehicle cards", "Trim and feature lists", "Media gallery and sliders", "Offer / dealer action panels", "Responsive navigation"]
    },
    ia: {
      intro: "A vehicle-led structure that moves visitors from brand discovery to model exploration and an ownership action.",
      groups: [
        ["Discover", "Homepage", "Brand / Pacifica overview"],
        ["Explore", "Vehicle overview", "Gallery · Features · Specifications"],
        ["Choose", "Trim / package details", "Compare options · Offers"],
        ["Act", "Build & price", "Find a dealer · Request information"]
      ],
      flow: "Homepage → Pacifica → Explore features / compare trims → Build & price or find a dealer"
    },
    persona: {
      name: "The considered family-car shopper",
      context: "Illustrative primary audience inferred from the family-oriented Pacifica purchase journey.",
      goals: ["Understand space, comfort and safety features", "Compare trims and available powertrains", "Shortlist a vehicle before visiting a dealer"],
      needs: ["Clear, trustworthy vehicle information", "Useful imagery and feature explanations", "A direct route to pricing and dealer details"],
      friction: "Dense specifications, heavy media and unclear next steps can interrupt research."
    },
    approach: {
      principle: "Make the vehicle desirable without making the buying journey difficult.",
      decisions: ["Lead with immersive vehicle imagery, then pair it with scannable feature and specification content.", "Use repeatable page components to keep model and trim information consistent.", "Prioritise mobile layouts, media performance and accessible interaction patterns.", "Keep high-intent actions visible: build and price, dealer search and information requests."],
      result: "A digital showroom that balances emotional brand storytelling with practical product evaluation and clear ownership actions."
    }
  },
  "beyerdynamic": {
    system: {
      note: "Reconstructed visual direction from the documented precision-led, restrained brand direction; exact production tokens should be checked in the original design file.",
      colors: [["Ink", "#17191B"], ["Signal Red", "#D71920"], ["White", "#FFFFFF"], ["Mist", "#F1F2F3"], ["Steel", "#737A80"]],
      type: "Technical, contemporary sans-serif; confident headlines with precise product naming and readable specification hierarchy.",
      scale: "Display 56–68 · H1 40–48 · H2 28–32 · Body 16 · Specs 13–14",
      spacing: "8pt base rhythm · generous whitespace · 12-column grid · consistent product-card gutters",
      components: ["Audience navigation", "Product cards", "Category filters", "Specification tables", "Comparison patterns", "Support and contact links"]
    },
    ia: {
      intro: "Organise a broad audio catalogue around the needs of distinct audiences, while preserving a consistent global brand experience.",
      groups: [
        ["Choose an audience", "Consumers", "Professional audio", "Business / conferencing"],
        ["Explore products", "Headphones", "Microphones", "Wireless systems", "Conference solutions"],
        ["Evaluate", "Product detail", "Features and specifications", "Compare products"],
        ["Get support", "Brand story", "Support resources", "Contact"]
      ],
      flow: "Audience entry → Product category → Filter / browse → Product detail → Compare or support"
    },
    persona: {
      name: "The quality-conscious audio buyer",
      context: "Illustrative composite persona based on the documented consumer, studio and business audiences.",
      goals: ["Find equipment suited to a specific use", "Judge sound, build and technical suitability", "Trust the brand and access support"],
      needs: ["Audience-relevant product discovery", "Detailed but scannable specifications", "Clear product comparisons and support routes"],
      friction: "A large range and technical terminology can make products difficult to distinguish."
    },
    approach: {
      principle: "Translate engineering credibility into a product experience that feels precise and easy to navigate.",
      decisions: ["Separate discovery paths for consumers, professionals and business buyers.", "Balance product photography with structured technical information.", "Use restrained colour, disciplined grids and typography to keep attention on the product.", "Repeat comparison, support and contact patterns across the global experience."],
      result: "A premium, audience-aware product catalogue that connects heritage and craftsmanship with efficient product discovery."
    }
  },
  "symphony-air-cooler": {
    system: {
      note: "Reconstructed design-system summary based on the project description. The existing case study documents a palette, type, grid, responsive rules and reusable product components.",
      colors: [["Cool Blue", "#168BC4"], ["Fresh Cyan", "#54C7D9"], ["White", "#FFFFFF"], ["Ice", "#F2F8FA"], ["Deep Navy", "#17364A"]],
      type: "Friendly contemporary sans-serif; strong category headings and readable, comparison-friendly product specifications.",
      scale: "Display 56–68 · H1 40–48 · H2 28–32 · Body 16 · Specs 13–14",
      spacing: "8pt base rhythm · 12-column desktop grid · consistent product-card spacing · responsive tablet and mobile gutters",
      components: ["Category navigation", "Product listing cards", "Filters", "Comparison tables", "Product galleries", "Feature and specification blocks", "Enquiry CTAs"]
    },
    ia: {
      intro: "Let buyers start with the environment they need to cool, then narrow the range using product type and relevant specifications.",
      groups: [
        ["Choose a need", "Home", "Office / commercial", "Industrial spaces"],
        ["Browse categories", "Personal / tower coolers", "Household range", "Commercial range", "Industrial range"],
        ["Narrow the choice", "Filters", "Product comparison", "Product detail"],
        ["Take action", "Buy / enquire", "Find a suitable solution"]
      ],
      flow: "Use case → Product category → Filter by relevant criteria → Compare models → Product detail → Buy or enquire"
    },
    persona: {
      name: "The practical cooling-solution chooser",
      context: "Illustrative audience profile derived from the documented household, family and business buyer groups.",
      goals: ["Find a cooler suited to room or facility size", "Understand capacity and useful features", "Compare models before purchasing or enquiring"],
      needs: ["Plain-language product guidance", "Comparable specifications", "Different journeys for home and business requirements"],
      friction: "Technical specifications and a wide catalogue can overwhelm first-time buyers."
    },
    approach: {
      principle: "Design around the cooling need, not the internal product catalogue.",
      decisions: ["Offer need-based entry points for home, office and industrial use.", "Make filters and comparisons support real purchase criteria.", "Standardise product cards, galleries and specification patterns through a reusable system.", "Keep the system responsive so new products can be added without fragmenting the experience."],
      result: "A scalable product-discovery experience that supports both everyday buyers and large-space business enquiries."
    }
  },
  "soulinaire": {
    system: {
      note: "Reconstructed visual direction based on the documented warm, refined and image-led art direction; exact brand colour values and typefaces were not supplied.",
      colors: [["Espresso", "#30241F"], ["Champagne", "#C6A77A"], ["Ivory", "#F7F2EA"], ["Warm Sand", "#DED1C0"], ["Olive", "#62634B"]],
      type: "Editorial serif or refined display face paired with a clean sans-serif for navigation, service details and enquiry content.",
      scale: "Display 60–72 · H1 44–52 · H2 30–36 · Body 16–18 · Caption 12–13",
      spacing: "Generous editorial spacing · 8pt base rhythm · wide image-led sections · calm single-column mobile flow",
      components: ["Editorial hero", "Service cards", "Location cards", "Food and venue galleries", "Storytelling modules", "Enquiry CTAs"]
    },
    ia: {
      intro: "Bring multiple hospitality offerings under one clear brand structure, with distinct paths to the relevant experience and contact.",
      groups: [
        ["Discover Soulinaire", "Brand story", "Culinary expertise", "Service excellence"],
        ["Explore experiences", "Gourmet / outdoor catering", "Restaurant", "IF.BE collaboration"],
        ["Explore locations", "Alibaug", "Ahmedabad", "Mumbai experience"],
        ["Enquire", "Catering enquiry", "Restaurant contact", "Location-specific contact"]
      ],
      flow: "Homepage → Choose service or experience → Explore story / location → Relevant enquiry or contact"
    },
    persona: {
      name: "The experience-led host or event planner",
      context: "Illustrative composite persona inferred from private hosts, corporate clients and event organisers described in the case study.",
      goals: ["Find a hospitality partner suited to the occasion", "Assess food quality, style and service credibility", "Reach the right team for a location or event"],
      needs: ["A strong sense of atmosphere", "Clear service and location information", "A simple, relevant enquiry route"],
      friction: "Multiple offerings and locations can feel disconnected if the site does not explain the brand structure."
    },
    approach: {
      principle: "Make the digital experience feel like the beginning of thoughtful hospitality.",
      decisions: ["Use rich food, setting and occasion imagery to communicate quality before lengthy copy.", "Give each service and location a clear place within the wider brand.", "Use generous whitespace and considered typography to create an unhurried rhythm.", "Place enquiry paths in context so visitors can contact the right team."],
      result: "An elegant brand experience that connects the full hospitality offering with clear, location-aware enquiry journeys."
    }
  },
  "carzato": {
    system: {
      note: "A proposed/reconstructed interface system for the documented WordPress marketing site, not a claim about a formally delivered product design system.",
      colors: [["Carbon", "#171A1D"], ["Electric Blue", "#2563EB"], ["White", "#FFFFFF"], ["Cool Grey", "#F3F5F7"], ["Slate", "#59636E"]],
      type: "Modern sans-serif with strong product headlines, concise capability descriptions and highly legible form labels.",
      scale: "Display 56–64 · H1 40–48 · H2 28–32 · Body 16 · UI label 13–14",
      spacing: "8pt base rhythm · 12-column marketing grid · consistent section padding · modular WordPress block spacing",
      components: ["Audience entry cards", "Platform capability cards", "Feature sections", "Lead / demo forms", "CTA bands", "Reusable CMS content blocks"]
    },
    ia: {
      intro: "Separate the value proposition for automotive businesses from the explanation of the shopper journey, then bring both toward a clear enquiry.",
      groups: [
        ["Understand", "Homepage", "Platform overview"],
        ["Explore by audience", "Dealers / automotive businesses", "Car shoppers"],
        ["Explore capabilities", "Online retailing", "Lead generation", "Pricing syndication", "Dealership integration"],
        ["Convert", "Request a demo", "Contact / enquiry"]
      ],
      flow: "Audience entry → Relevant platform benefits → Capability detail → Demo request or contact"
    },
    persona: {
      name: "The dealership decision-maker",
      context: "Illustrative primary B2B persona based on the documented dealer and automotive-business audience; shoppers remain a secondary audience.",
      goals: ["Understand how the platform supports digital retail", "Assess integration and lead-generation value", "Request a demo with minimal friction"],
      needs: ["Plain-language explanation of technical capabilities", "Evidence of fit with dealership workflows", "A direct route to sales or demo"],
      friction: "Technical feature lists can obscure business value, while a generic message may not address shoppers and dealers equally."
    },
    approach: {
      principle: "Explain a complex automotive platform in the language of each audience and make the next step obvious.",
      decisions: ["Structure content around audience needs and platform capabilities.", "Translate technical functions into clear benefits and supporting explanations.", "Build reusable WordPress sections so the team can manage campaigns and content.", "Treat forms, calls to action, performance and analytics as part of the core build."],
      result: "A maintainable marketing website that clarifies the platform and supports demo and enquiry conversion."
    }
  },
  "raj-petro": {
    system: {
      note: "Reconstructed visual direction based on the documented clean, modern industrial interface. Confirm exact colour and typography tokens against original design files.",
      colors: [["Petroleum Blue", "#123D5A"], ["Industrial Teal", "#168C8C"], ["White", "#FFFFFF"], ["Pale Grey", "#F2F5F6"], ["Graphite", "#39434B"]],
      type: "Confident sans-serif; strong corporate headings, clear industry labels and structured technical product information.",
      scale: "Display 56–68 · H1 40–48 · H2 28–32 · Body 16 · Specs 13–14",
      spacing: "8pt base rhythm · 12-column corporate grid · clear section hierarchy · repeatable product-detail spacing",
      components: ["Industry navigation", "Product category cards", "Application links", "Specification blocks", "Download links", "Product enquiry forms"]
    },
    ia: {
      intro: "Two complementary discovery routes make a large specialist catalogue easier to navigate: by industry/application or by product type.",
      groups: [
        ["Company", "About Raj Petro", "Quality / credentials", "Global presence"],
        ["Find a solution", "Industry / application", "Product type"],
        ["Evaluate", "Product category", "Product detail", "Specifications / downloads"],
        ["Connect", "Enquiry", "Contact / regional team"]
      ],
      flow: "Industry / application or product type → Product category → Product detail → Specifications → Enquiry"
    },
    persona: {
      name: "The technical B2B product evaluator",
      context: "Illustrative composite persona inferred from distributors, OEMs and industrial buyers identified in the project.",
      goals: ["Locate a product for a specific application", "Verify grades, specifications and quality credentials", "Contact the appropriate sales team"],
      needs: ["Searchable, logically grouped catalogue", "Scannable technical data and downloads", "Clear company credibility and contact information"],
      friction: "A broad catalogue organised only by internal product naming makes task-focused discovery harder."
    },
    approach: {
      principle: "Organise the experience around the way industrial buyers search and evaluate products.",
      decisions: ["Provide industry/application and product-type entry points.", "Simplify labels, page hierarchy and navigation around buyer tasks.", "Present specifications, applications and downloads in scannable product layouts.", "Use consistent responsive components to keep the catalogue coherent as it grows."],
      result: "A more navigable corporate product experience that supports technical evaluation and builds confidence with global B2B audiences."
    }
  }
};
