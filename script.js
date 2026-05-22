/**
 * MAISON AURAÉ - Premium Luxury Online Clothing Store Core Engine
 * Handcrafted vanilla JS managing full-state, interactive cart, wishlist, auth and luxury UX
 */

// LUXURY PRODUCT EXPERT DATABASE
const PRODUCTS_DATA = [
  // --- OUTERWEAR (6 items) ---
  {
    id: 1,
    name: "L'Élixir Tailored Trench",
    category: "Outerwear",
    price: 1850,
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=800",
    description: "An iconic double-breasted tailored trench coat constructed from a premium Italian virgin wool and cashmere blend. Designed for an elegant structured silhouette with exquisite horn buttons and adjustable sleeve straps.",
    details: ["Made in Tuscany, Italy", "90% Virgin Wool, 10% Cashmere", "Lined with luxury silk-viscose blend", "Professional dry clean only"],
    sizes: ["XS", "S", "M", "L", "XL"],
    trending: true,
    new: true,
    gallery: [
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=800",
      "https://images.unsplash.com/photo-1511401139252-f158d3209c17?q=80&w=800",
      "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=800"
    ]
  },
  {
    id: 9,
    name: "Venezia Cashmere Wrap Coat",
    category: "Outerwear",
    price: 2100,
    image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=800",
    description: "An indulgent belted wrap coat crafted in an ultra-soft premium Italian baby-cashmere. Unlined and double-faced, it drapes in an exceptionally fluid, luxurious silhouette for modern cold-weather styling.",
    details: ["100% Certified Baby Cashmere", "Double-faced luxury seam finish", "Removable tie belt fastening", "Dry clean by specialist only"],
    sizes: ["XS", "S", "M", "L"],
    trending: false,
    new: true,
    gallery: [
      "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=800",
      "https://images.unsplash.com/photo-1544923246-77307dd654cb?q=80&w=800"
    ]
  },
  {
    id: 10,
    name: "Atelier Structured Shearling Jacket",
    category: "Outerwear",
    price: 3200,
    image: "https://images.unsplash.com/photo-1544923246-77307dd654cb?q=80&w=800",
    description: "A show-stopping, structured aviator jacket featuring sumptuous shaved Spanish shearling fur. Finished with plush cream leather trims, heavy gold zippers, and asymmetrical front-wrap styling.",
    details: ["100% Spanish Shearling Sheepskin", "Premium gold-toned custom hardware", "Cream leather piping elements", "Professional fur dry clean"],
    sizes: ["S", "M", "L"],
    trending: false,
    new: false,
    gallery: [
      "https://images.unsplash.com/photo-1544923246-77307dd654cb?q=80&w=800"
    ]
  },
  {
    id: 11,
    name: "Milano Wool Duffle Coat",
    category: "Outerwear",
    price: 1950,
    image: "https://images.unsplash.com/photo-1511401139252-f158d3209c17?q=80&w=800",
    description: "A luxury interpretation of the timeless duffle coat, masterfully structured in heavy melton virgin wool. Equipped with real horn toggle closures and detailed leather loop fastenings.",
    details: ["95% Melton Wool, 5% Polyamide", "Genuine buffalo horn toggles", "Deep hood with adjustable wind tab", "Dry clean only"],
    sizes: ["S", "M", "L", "XL"],
    trending: false,
    new: false,
    gallery: [
      "https://images.unsplash.com/photo-1511401139252-f158d3209c17?q=80&w=800"
    ]
  },
  {
    id: 12,
    name: "Oatmeal Cropped Trench Cape",
    category: "Outerwear",
    price: 1350,
    image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=800",
    description: "A highly editorial outerwear statement piece featuring a cropped trench-inspired cape coat with structured epaulettes and classic storm flaps in an earthy linen-wool weave.",
    details: ["Wool-linen structured blend", "Exquisite matching storm flap belt", "Tortoiseshell luxury buckle accents", "Dry clean only"],
    sizes: ["XS", "S", "M", "L"],
    trending: false,
    new: true,
    gallery: [
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=800"
    ]
  },
  {
    id: 13,
    name: "Sartorial Cashmere Tailored Overcoat",
    category: "Outerwear",
    price: 2450,
    image: "https://images.unsplash.com/photo-1495105787522-5334e3ffa0ef?q=80&w=800",
    description: "The ultimate formal overcoat, bespoke-tailored in an unstructured elegant fit. Features high notches, deep single-vent back, and premium hand-sewn edge pick-stitching detail.",
    details: ["100% Italian Cashmere fibers", "Signature hand-stitched pick-edges", "Luxurious silk lining panels", "Dry clean only"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    trending: false,
    new: false,
    gallery: [
      "https://images.unsplash.com/photo-1495105787522-5334e3ffa0ef?q=80&w=800"
    ]
  },

  // --- DRESSES (6 items) ---
  {
    id: 2,
    name: "Champagne Satin Cowl Dress",
    category: "Dresses",
    price: 950,
    image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=800",
    description: "An elegant, lustrous heavy silk-satin slip dress featuring a romantic draped cowl neck and crossback fine-spaghetti tie detail. Flows effortlessly around the form with a subtle, expensive champagne shimmer.",
    details: ["100% Mulberry Silk-Satin", "Double-layered bust lining", "Bias cut for natural body contouring", "Handwash cold or dry clean"],
    sizes: ["XS", "S", "M", "L"],
    trending: true,
    new: false,
    gallery: [
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=800",
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=800",
      "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?q=80&w=800"
    ]
  },
  {
    id: 14,
    name: "Sienne Pleated Silk Gown",
    category: "Dresses",
    price: 1890,
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=800",
    description: "A mesmerizing, Grecian-style floor-sweeping gown composed of micro-pleated lightweight silk chiffon. Styled with an elegant braided empire waistband and deep draped open back.",
    details: ["100% Genuine Chiffon Silk", "Empire luxury braided waist", "Hidden side zip; fully lined", "Professional dry clean only"],
    sizes: ["XS", "S", "M", "L"],
    trending: false,
    new: true,
    gallery: [
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=800"
    ]
  },
  {
    id: 15,
    name: "Florentine Linen Slip Dress",
    category: "Dresses",
    price: 680,
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=800",
    description: "Woven in high-quality Florentine flax linen, this relaxed vacation slip dress boasts beautiful natural slub textures, fine horn buttoned back adjustments, and a delicate raw-edge fringed trim.",
    details: ["100% Premium Italian Flax Linen", "Unlined for exceptional summer airflow", "Fully adjustable horn button back straps", "Machine wash cold delicate"],
    sizes: ["XS", "S", "M", "L", "XL"],
    trending: false,
    new: false,
    gallery: [
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=800"
    ]
  },
  {
    id: 16,
    name: "Minimal Silk-Satin Column Dress",
    category: "Dresses",
    price: 1250,
    image: "https://images.unsplash.com/photo-1518049300661-51569b494625?q=80&w=800",
    description: "A pure structural masterpiece featuring a sleek, minimalist column silhouette in a premium double-layered sandwashed silk crepeline. Side slash pockets and clean high-neck finish.",
    details: ["100% Heavy Silk Crepeline", "Sleek column side slits", "Concealed signature zipper closure", "Dry clean only"],
    sizes: ["XS", "S", "M", "L"],
    trending: false,
    new: true,
    gallery: [
      "https://images.unsplash.com/photo-1518049300661-51569b494625?q=80&w=800"
    ]
  },
  {
    id: 17,
    name: "Crepe Off-Shoulder Gown",
    category: "Dresses",
    price: 2100,
    image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?q=80&w=800",
    description: "Crafted for prestigious soirée moments, this heavy crepe dress features an elegant off-shoulder draped collarline, structured inner boning corset support, and a classic trailing hemline.",
    details: ["75% Acetate Crepe, 25% Silk", "Built-in structural boning bustier corset", "Fully lined in luxury stretch silk fabric", "Specialist dry cleaning only"],
    sizes: ["XS", "S", "M", "L"],
    trending: false,
    new: false,
    gallery: [
      "https://images.unsplash.com/photo-1566174053879-31528523f8ae?q=80&w=800"
    ]
  },
  {
    id: 18,
    name: "Linen Open-Back Resort Dress",
    category: "Dresses",
    price: 790,
    image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=800",
    description: "A breezy, high-fashion resort sundress featuring an alluring open back with crossed lace-up ties, a high square neck, and a fluid tiered skirt made of ultra-soft sandwashed flax linen.",
    details: ["100% Premium Belgian Flax", "Sensual low scoop open backline", "Delicate hand-sewn tie tassels", "Handwash or dry clean only"],
    sizes: ["XS", "S", "M", "L"],
    trending: false,
    new: true,
    gallery: [
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=800"
    ]
  },

  // --- KNITWEAR (6 items) ---
  {
    id: 3,
    name: "Maison Chunky Cashmere Sweater",
    category: "Knitwear",
    price: 1200,
    image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=800",
    description: "Sink into pure soft-luxury in this heavy, organic 12-ply Italian knit cashmere sweater. Designed with a structured mock neckline, slightly oversized sleeves, and standard rib-knit trims in off-white ivory.",
    details: ["100% Certified Organic Cashmere", "Ethically sourced Mongolian fiber", "Relaxed contemporary fit", "Hand-wash flat dry only"],
    sizes: ["S", "M", "L", "XL"],
    trending: false,
    new: true,
    gallery: [
      "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=800",
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=800",
      "https://images.unsplash.com/photo-1614076364406-af57a73fc27b?q=80&w=800"
    ]
  },
  {
    id: 19,
    name: "Chunky Merino Ribbed Turtleneck",
    category: "Knitwear",
    price: 880,
    image: "https://images.unsplash.com/photo-1614975058789-41316d0e2e9c?q=80&w=800",
    description: "An incredibly warm chunky sweater constructed from organic premium Australian merino wool. Ribbed fully to hug the silhouette elegantly while maintaining a modern, structured frame.",
    details: ["100% Pure Australian Merino Wool", "Thick 8-gauge knit ribbed structure", "Cozy high-gaiter turtleneck cover", "Hand wash cold, dry flat"],
    sizes: ["XS", "S", "M", "L", "XL"],
    trending: false,
    new: false,
    gallery: [
      "https://images.unsplash.com/photo-1614975058789-41316d0e2e9c?q=80&w=800"
    ]
  },
  {
    id: 20,
    name: "Sandwashed Cashmere Cardigan",
    category: "Knitwear",
    price: 1100,
    image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=800",
    description: "Enriched with real horn buttons, this luxury long-sleeve knit cardigan matches everyday lounge ensembles or drape blazers. Formed with cozy side slit vents and ribbed sleeve bands.",
    details: ["100% Pure Mongolian Cashmere", "Real horn bespoke brand buttons", "Refined drop-shoulder design", "Dry clean flat only"],
    sizes: ["S", "M", "L"],
    trending: false,
    new: true,
    gallery: [
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=800"
    ]
  },
  {
    id: 21,
    name: "Textured Cashmere Pile Sweaters",
    category: "Knitwear",
    price: 1350,
    image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?q=80&w=800",
    description: "A stack of pure, high-grade lightweight luxury knitwear to complete a seasonal closet transition. Densely woven fibers with premium thermal balance properties.",
    details: ["100% Cashmere Wool layers", "Ethically certified farms wool", "Unbelievably soft pile finishing", "Dry wash recommended"],
    sizes: ["XS", "S", "M", "L", "XL"],
    trending: false,
    new: false,
    gallery: [
      "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?q=80&w=800"
    ]
  },
  {
    id: 22,
    name: "Bespoke Knitted Cocoon Cardigan",
    category: "Knitwear",
    price: 980,
    image: "https://images.unsplash.com/photo-1516762689617-e1cffcef479d?q=80&w=800",
    description: "Wrap yourself in this beautiful unstructured knit cocoon coat cardigan. Structured with loose open-front folds and seamless raglan knit shoulders.",
    details: ["80% Baby Alpaka, 20% Organic Cotton", "Slightly oversized kimono drape shape", "Incredibly cozy pocket details", "Dry clean flat"],
    sizes: ["S", "M", "L"],
    trending: false,
    new: true,
    gallery: [
      "https://images.unsplash.com/photo-1516762689617-e1cffcef479d?q=80&w=800"
    ]
  },
  {
    id: 23,
    name: "Fine Ribbed Cashmere Knit Vest",
    category: "Knitwear",
    price: 650,
    image: "https://images.unsplash.com/photo-1574282879515-58079a02fbfa?q=80&w=800",
    description: "A gorgeous, close-fitting sleeveless knit vest woven with narrow ribs. Ideal for layering over tailored shirts or wore alone as light summer knitwear.",
    details: ["100% Organic Thin-Ply Cashmere", "Fine-rib luxury elastic stretch", "Earthy warm natural dye", "Handwash only"],
    sizes: ["XS", "S", "M", "L"],
    trending: false,
    new: true,
    gallery: [
      "https://images.unsplash.com/photo-1574282879515-58079a02fbfa?q=80&w=800"
    ]
  },

  // --- TAILORING (6 items) ---
  {
    id: 4,
    name: "Minimalist Oatmeal Linen Blazer",
    category: "Tailoring",
    price: 1450,
    image: "https://images.unsplash.com/photo-1548624313-0396c75e4b1a?q=80&w=800",
    description: "A beautifully structured, relaxed single-breasted blazer woven in our textured premium neutral oatmeal Irish linen. Features lightweight shoulder padding and dual-vented back tailored to perfection.",
    details: ["100% High-Texture Belgian Flax Linen", "Breathable, lightweight mesh lining", "Internal tailored ticket pocket", "Dry clean only"],
    sizes: ["XS", "S", "M", "L", "XL"],
    trending: true,
    new: false,
    gallery: [
      "https://images.unsplash.com/photo-1548624313-0396c75e4b1a?q=80&w=800",
      "https://images.unsplash.com/photo-1591369822096-ffd140ec948f?q=80&w=800",
      "https://images.unsplash.com/photo-1604644401890-0bd678c83785?q=80&w=800"
    ]
  },
  {
    id: 24,
    name: "Sartorial Double-Breasted Blazer",
    category: "Tailoring",
    price: 1690,
    image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?q=80&w=800",
    description: "A magnificent tailored blazer rendered in charcoal structured wool crepe. Designed with classic peak lapels, gold crest coin buttons and sharp padded masculine shoulders.",
    details: ["80% Italian Crepe Wool, 20% Silk", "Polished structural gold buttons", "Peak lapel styling detail", "Dry clean only"],
    sizes: ["XS", "S", "M", "L", "XL"],
    trending: false,
    new: true,
    gallery: [
      "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?q=80&w=800"
    ]
  },
  {
    id: 25,
    name: "Classic Cavalry Tailored Vest",
    category: "Tailoring",
    price: 790,
    image: "https://images.unsplash.com/photo-1582533561751-ef6f6ab93a2e?q=80&w=800",
    description: "An incredibly chic tailored uniform vest that can be styled over shirts or worn alone. Features custom buckles at the lower back and deep jet pockets.",
    details: ["100% Fine Merino Cavalry Wool", "Adjustable buckled back slider strap", "Satin backpaneling alignment", "Dry clean only"],
    sizes: ["XS", "S", "M", "L"],
    trending: false,
    new: false,
    gallery: [
      "https://images.unsplash.com/photo-1582533561751-ef6f6ab93a2e?q=80&w=800"
    ]
  },
  {
    id: 26,
    name: "Bespoke Dapper Summer Blazer",
    category: "Tailoring",
    price: 1550,
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=800",
    description: "An absolute masterpieces of summery tailored dapper looks. Handwoven from a robust silk-linen blend fiber with soft natural rolling lapels.",
    details: ["Silk-linen premium master weave", "Slim notch collar contours", "Unstructured relaxed soft shoulder padding", "Dry clean only"],
    sizes: ["S", "M", "L", "XL"],
    trending: false,
    new: true,
    gallery: [
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=800"
    ]
  },
  {
    id: 27,
    name: "Atelier Linen Suit Blazer",
    category: "Tailoring",
    price: 1390,
    image: "https://images.unsplash.com/photo-1591369822096-ffd140ec948f?q=80&w=800",
    description: "Crafted in our Paris atelier, this cream-linen formal suit blazer captures casual coastal opulence. Hand-stitched ticket pocket and real horn flat button detailing.",
    details: ["100% Organic Normandy Flax Linen", "Satin internal seam binding lines", "Elegant notch lapels layout", "Specialist dry cleaning"],
    sizes: ["XS", "S", "M", "L", "XL"],
    trending: false,
    new: false,
    gallery: [
      "https://images.unsplash.com/photo-1591369822096-ffd140ec948f?q=80&w=800"
    ]
  },
  {
    id: 28,
    name: "Sienna Classic Sand Waistcoat",
    category: "Tailoring",
    price: 690,
    image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?q=80&w=800",
    description: "A highly fitted sand-colored tailored vest featuring sharp pointed front hems, lightweight button-up construction, and luxury satin back liner detail.",
    details: ["Virgin wool and silk blend fiber", "V-neck deep profile cut", "Dual front luxury slit pockets", "Dry clean only"],
    sizes: ["XS", "S", "M", "L"],
    trending: false,
    new: true,
    gallery: [
      "https://images.unsplash.com/photo-1617137968427-85924c800a22?q=80&w=800"
    ]
  },

  // --- ACCESSORIES (6 items) ---
  {
    id: 5,
    name: "The Auraé Calfskin Handbag",
    category: "Accessories",
    price: 2400,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=800",
    description: "Crafted by hand in Florence, our signature calfskin tote bag features flawless minimal gold-foiled branding, soft internal micro-suede partition linings and custom magnetic clasp locks with a golden hue.",
    details: ["Genuine full-grain Italian calf leather", "Brushed structural gold hardware", "Includes dust bag and certificate of authenticity", "Damp cloth cleaning"],
    sizes: ["One Size"],
    trending: true,
    new: true,
    gallery: [
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=800",
      "https://images.unsplash.com/photo-1566150905458-1bf1fc15aee9?q=80&w=800",
      "https://images.unsplash.com/photo-1547949003-9792a18a2601?q=80&w=800"
    ]
  },
  {
    id: 29,
    name: "Florentine Straw Summer Tote",
    category: "Accessories",
    price: 1100,
    image: "https://images.unsplash.com/photo-1566150905458-1bf1fc15aee9?q=80&w=800",
    description: "Perfect for warm-weather coastal escapes, this hand-woven straw basket carryall is detailed with luxurious cognac-dyed calfskin handles and logo patches.",
    details: ["Natural elephant grass and raffia straw", "100% genuine calfskin handle accents", "Handmade in Florence, Italy", "Wipe down with damp straw cloth"],
    sizes: ["One Size"],
    trending: false,
    new: true,
    gallery: [
      "https://images.unsplash.com/photo-1566150905458-1bf1fc15aee9?q=80&w=800"
    ]
  },
  {
    id: 30,
    name: "Saddle Leather Envelope Pouch",
    category: "Accessories",
    price: 890,
    image: "https://images.unsplash.com/photo-1547949003-9792a18a2601?q=80&w=800",
    description: "A compact envelope-profile pouch crafted in warm vegetable-tanned saddle leather. Perfect for carrying small daily couture objects, styled with a slender shoulder strap.",
    details: ["Italian hand-finished saddle leather", "Minimal gold logo stamp lock", "Adjustable fine leather shoulder cord", "Leather cream treatment safe"],
    sizes: ["One Size"],
    trending: false,
    new: false,
    gallery: [
      "https://images.unsplash.com/photo-1547949003-9792a18a2601?q=80&w=800"
    ]
  },
  {
    id: 31,
    name: "Italian Leather Crossbody Clasp",
    category: "Accessories",
    price: 1450,
    image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?q=80&w=800",
    description: "An incredibly structured, rich brown leather shoulder purse featuring a pristine golden metal spring lock. Perfect evening accessory for cocktails.",
    details: ["100% Pebbled French calf leather", "Gleaming polished brass lock", "Internal zip pocket compartments", "Includes luxury velvet dust wrap"],
    sizes: ["One Size"],
    trending: false,
    new: true,
    gallery: [
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?q=80&w=800"
    ]
  },
  {
    id: 32,
    name: "Signature Tortoiseshell Sunglasses",
    category: "Accessories",
    price: 490,
    image: "https://images.unsplash.com/photo-1511556532299-8f662fc26c06?q=80&w=800",
    description: "An elegant oversized sun protection frame, bespoke carved out of custom Italian amber-tortoiseshell acetate. Complete with polarized anti-glare gold-hue lenses.",
    details: ["Mazzucchelli bio-acetate frame", "Polarized Carl Zeiss lenses", "Elegant gold-logo core temples", "Includes luxury leather protective case"],
    sizes: ["One Size"],
    trending: false,
    new: false,
    gallery: [
      "https://images.unsplash.com/photo-1511556532299-8f662fc26c06?q=80&w=800"
    ]
  },
  {
    id: 33,
    name: "Signature Silk Archival Scarf",
    category: "Accessories",
    price: 420,
    image: "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?q=80&w=800",
    description: "A gorgeous luxury vintage silk twill scarf with hand-rolled borders. Hand-printed with clean architectural line blueprints representing our original boutique.",
    details: ["100% Pure Mulberry Silk Twill", "Hand-rolled and needle-sewn edges", "36in x 36in classical sizing", "Dry clean only"],
    sizes: ["One Size"],
    trending: false,
    new: true,
    gallery: [
      "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?q=80&w=800"
    ]
  },

  // --- TROUSERS (6 items) ---
  {
    id: 7,
    name: "Alta Linen Wide-Leg Trouser",
    category: "Trousers",
    price: 780,
    image: "https://images.unsplash.com/photo-1509319117193-57bab727e09d?q=80&w=800",
    description: "An incredibly fluid, high-waisted trouser cut from premium breathable flax. Features tailored front pleats, invisible side zipper closure, and blind-stitched hem styling.",
    details: ["100% Organic Flax Linen", "High-rise tailored construction", "French seam inner finishing", "Iron warm or dry clean"],
    sizes: ["XS", "S", "M", "L", "XL"],
    trending: false,
    new: true,
    gallery: [
      "https://images.unsplash.com/photo-1509319117193-57bab727e09d?q=80&w=800",
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=800",
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=800"
    ]
  },
  {
    id: 34,
    name: "Pleated Tonal Crepe Trouser",
    category: "Trousers",
    price: 890,
    image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=800",
    description: "Fabulously draped, these pleated wool-crepe pants are custom tailored to flow with steps. Boasts an anti-shift high-rise waistline.",
    details: ["Wool-crepe fluid luxury mix", "Polishing clean side-seam pockets", "Anti-slide luxury waist interior waistband", "Dry clean only"],
    sizes: ["XS", "S", "M", "L"],
    trending: false,
    new: true,
    gallery: [
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=800"
    ]
  },
  {
    id: 35,
    name: "Draped Silk Palazzo Pants",
    category: "Trousers",
    price: 1100,
    image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=800",
    description: "Sensational wide-leg palazzo trousers woven out of heavyweight luxurious mulberry silk-satin. Offers a gorgeous liquid-metal look as you step.",
    details: ["100% Premium Satin Silk", "Super high waist with invisible back zip", "Smooth-glide satin skin touch", "Dry wash recommended"],
    sizes: ["XS", "S", "M", "L"],
    trending: false,
    new: false,
    gallery: [
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=800"
    ]
  },
  {
    id: 36,
    name: "Cavalry Wool Slim Pants",
    category: "Trousers",
    price: 850,
    image: "https://images.unsplash.com/photo-1551854838-212c50b4c184?q=80&w=800",
    description: "Slim, structured cavalry wool pants styled with high ankle notches and crease line details down the front. Matches perfectly with trench coats and boots.",
    details: ["100% Organic Cavalry Wool", "High-gaiter ankle zip notched details", "Front pressed sharp crease line", "Dry clean only"],
    sizes: ["XS", "S", "M", "L", "XL"],
    trending: false,
    new: true,
    gallery: [
      "https://images.unsplash.com/photo-1551854838-212c50b4c184?q=80&w=800"
    ]
  },
  {
    id: 37,
    name: "Classic Cream Tailored Trousers",
    category: "Trousers",
    price: 920,
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800",
    description: "Elegant, timeless off-white trousers featuring flawless front tailoring, wide leg hemline, and custom tortoiseshell inner button waist closures.",
    details: ["80% Italian Cotton, 20% Linen", "Pre-shrunk fibers structure", "Double belt loops lining", "Warm iron or dry clean"],
    sizes: ["XS", "S", "M", "L"],
    trending: false,
    new: false,
    gallery: [
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800"
    ]
  },
  {
    id: 38,
    name: "Linen Drawstring Soft Pants",
    category: "Trousers",
    price: 640,
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=800",
    description: "The ultimate casual luxury lounge trouser, composed of lightweight, super breathable organic linen. Detailed with ivory drawstring cords.",
    details: ["100% Belgian flax linen crop", "Drawstring waist with silver-toned toggles", "Side-seam deep slash pocketing", "Machine wash delicate"],
    sizes: ["S", "M", "L", "XL"],
    trending: false,
    new: true,
    gallery: [
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=800"
    ]
  },

  // --- TOPS (6 items) ---
  {
    id: 8,
    name: "Organza Pleated Silk Blouse",
    category: "Tops",
    price: 1150,
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800",
    description: "Exquisite sheer volume blouse composed of structured silk organza. Highlighted by delicate balloon sleeves, structured button cuffs and an elegant extended collar tie accent in cream.",
    details: ["100% Italian Silk Organza", "Removable inner tonal camisole slip", "French internal stitching", "Gentle dry wash only"],
    sizes: ["XS", "S", "M", "L"],
    trending: true,
    new: false,
    gallery: [
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800",
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=800",
      "https://images.unsplash.com/photo-1509319117193-57bab727e09d?q=80&w=800"
    ]
  },
  {
    id: 39,
    name: "Fine Silk Camisole Nude",
    category: "Tops",
    price: 490,
    image: "https://images.unsplash.com/photo-1604644401890-0bd678c83785?q=80&w=800",
    description: "Perfect for underlying seasonal layers, this pure slip cami consists of fluid washed-silk fabric and adjustable micro-spaghetti straps.",
    details: ["100% Mulberry Sandwashed Silk", "Adjustable secure loop sliders", "Incredibly soft handfeel fabric", "Handwash only cold"],
    sizes: ["XS", "S", "M", "L"],
    trending: false,
    new: true,
    gallery: [
      "https://images.unsplash.com/photo-1604644401890-0bd678c83785?q=80&w=800"
    ]
  },
  {
    id: 40,
    name: "Bespoke Crisp Oxford Linen Shirt",
    category: "Tops",
    price: 680,
    image: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?q=80&w=800",
    description: "An essential lightweight piece composed of pure organic linen fiber. Cut for a relaxed, slightly oversized boyfriend look with hand-stitched cuffs.",
    details: ["100% Organic Irish Linen", "Oversized button-front styling", "Luminous mother of pearl buttons", "Machine wash wash-cold delicate"],
    sizes: ["XS", "S", "M", "L", "XL"],
    trending: false,
    new: false,
    gallery: [
      "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?q=80&w=800"
    ]
  },
  {
    id: 41,
    name: "Fine Cotton Ribbed Knit Tee",
    category: "Tops",
    price: 350,
    image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=800",
    description: "An incredibly snug daily layer woven from long-staple Egyptian cotton thread. Soft, luxury comfort for base tailoring.",
    details: ["100% Egyptian Giza Cotton", "Durable flatlock rib knit", "Maintains shape perfectly after washing", "Wash with similar neutrals"],
    sizes: ["XS", "S", "M", "L", "XL"],
    trending: false,
    new: true,
    gallery: [
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=800"
    ]
  },
  {
    id: 42,
    name: "Asymmetrical Sand Silk Tank",
    category: "Tops",
    price: 520,
    image: "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?q=80&w=800",
    description: "A highly premium asymmetrical cut top, styled with gorgeous draped shoulders. Shimmers delicately under mild evening lights.",
    details: ["90% Silk, 10% Elastane stretch", "Hand-finished rolled hems", "Elegant sand beige coloring", "Dry clean drape only"],
    sizes: ["XS", "S", "M", "L"],
    trending: false,
    new: false,
    gallery: [
      "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?q=80&w=800"
    ]
  },
  {
    id: 43,
    name: "Linen V-Neck Summer Blouse",
    category: "Tops",
    price: 580,
    image: "https://images.unsplash.com/photo-1518049300661-51569b494625?q=80&w=800",
    description: "An elegant sleeveless summer V-neck wrap top compiled from organic, high-comfort pure linen. Features simple back knot detailing.",
    details: ["100% French flax linen knit", "Elegant self-tie wraparound back", "Breathable unlined comfort structure", "Handwash cold only"],
    sizes: ["XS", "S", "M", "L"],
    trending: false,
    new: true,
    gallery: [
      "https://images.unsplash.com/photo-1518049300661-51569b494625?q=80&w=800"
    ]
  },

  // --- SHOES (Chic Shoes - category 'Shoes') (6 items) ---
  {
    id: 6,
    name: "Suede Sorrento Loafers",
    category: "Shoes",
    price: 890,
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=800",
    description: "An exceptionally flexible, glove-like classic loafer made from the finest, buttery soft Italian suede. Features a toasted almond tint matching dress trousers or relaxed denim.",
    details: ["100% Italian Suede leather wrapper", "Extra-soft leather lining with memory foam", "Flexible rubber drivers sole logo", "Treat with suede protective spray"],
    sizes: ["39", "40", "41", "42", "43", "44"],
    trending: false,
    new: false,
    gallery: [
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=800",
      "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?q=80&w=800",
      "https://images.unsplash.com/photo-1533867617858-e7b97e060509?q=80&w=800"
    ]
  },
  {
    id: 44,
    name: "Linen Cross-Strap Flat Sliders",
    category: "Shoes",
    price: 450,
    image: "https://images.unsplash.com/photo-1516478177764-9fe5bd7e9717?q=80&w=800",
    description: "Laidback chic flat slides featuring beautiful textured linen fabric wrap straps over a structured calf leather solebed. Pairs flawlessly with summer trousers.",
    details: ["Textured organic flax straps", "100% real hand-sewn leather footbed", "Made in Spain", "Clean with light damp linen soap"],
    sizes: ["36", "37", "38", "39", "40", "41"],
    trending: false,
    new: true,
    gallery: [
      "https://images.unsplash.com/photo-1516478177764-9fe5bd7e9717?q=80&w=800"
    ]
  },
  {
    id: 45,
    name: "Classic Pointed-Toe Heels",
    category: "Shoes",
    price: 980,
    image: "https://images.unsplash.com/photo-1533867617858-e7b97e060509?q=80&w=800",
    description: "A highly sculptural slingback mule featuring warm sand suede pointed toe box, thin curved hourglass heels and elasticized secure ankle fits.",
    details: ["100% Italian sand suede", "Sculptural 85mn resin heel cup", "Cushioned orthopedic arch pad", "Keep away from wet conditions"],
    sizes: ["36", "37", "38", "39", "40"],
    trending: false,
    new: false,
    gallery: [
      "https://images.unsplash.com/photo-1533867617858-e7b97e060509?q=80&w=800"
    ]
  },
  {
    id: 46,
    name: "Pointed Suede Chelsea Boots",
    category: "Shoes",
    price: 1250,
    image: "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?q=80&w=800",
    description: "Luxury narrow Chelsea boots hand-assembled in Milan. Styled with stretch side ribbing, rear pulling loop and custom stitched trim details on rich charcoal suede.",
    details: ["Full-grain Italian charcoal suede", "Elasticized premium stretch gussets", "Durable stacked Cuban wooden outsole", "Brush clean with suede rubber"],
    sizes: ["39", "40", "41", "42", "43", "44"],
    trending: false,
    new: true,
    gallery: [
      "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?q=80&w=800"
    ]
  },
  {
    id: 47,
    name: "Minimalist Nude Leather Flats",
    category: "Shoes",
    price: 520,
    image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=800",
    description: "Glove-like slip flats constructed out of incredibly soft premium nude leather. Perfect minimalist wear for high-fashion boutique visits.",
    details: ["Buttery-soft nappa glove leather", "Extremely squishy footbed", "Foldable compact flexible design", "Wipe clean with dry cloth"],
    sizes: ["36", "37", "38", "39", "40", "41"],
    trending: false,
    new: false,
    gallery: [
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=800"
    ]
  },
  {
    id: 48,
    name: "Champagne Satin Stiletto Pumps",
    category: "Shoes",
    price: 1100,
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=800",
    description: "Showstopping evening footwear crafted in silk-satin champagne fibers. Dazzling crystal buckle detailing centered over classic pointy-toes.",
    details: ["Mulberry silk-satin upper face", "Hand-set Swarovski crystal embellishment", "Sleek 100mm pin heel cup", "Includes specialty velvet satin bag"],
    sizes: ["35", "36", "37", "38", "39", "40"],
    trending: false,
    new: true,
    gallery: [
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=800"
    ]
  }
];

// STATE MANAGEMENT GLOBALS
let cartState = JSON.parse(localStorage.getItem('aurae_cart')) || [];
let wishlistState = JSON.parse(localStorage.getItem('aurae_wishlist')) || [];
let loggedInUser = JSON.parse(localStorage.getItem('aurae_user')) || null;
let appliedCoupon = JSON.parse(localStorage.getItem('aurae_coupon')) || null;

// SAVE STATE HELPERS
function saveCart() {
  localStorage.setItem('aurae_cart', JSON.stringify(cartState));
  updateHeaderCounters();
}
function saveWishlist() {
  localStorage.setItem('aurae_wishlist', JSON.stringify(wishlistState));
  updateHeaderCounters();
}

// GLOBAL IMAGE ERROR HANDLER AND FALLBACK ENGINE
window.handleImageError = function(img) {
  // Prevent infinite loops if fallback fails
  if (img.getAttribute('data-error-handled')) return;
  img.setAttribute('data-error-handled', 'true');
  
  const altText = img.alt || "Maison Auraé Couture";
  
  // Try local relative path first to satisfy strict GitHub Pages + local folder requirements
  const cleanName = altText.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  const localRelativePath = `./assets/images/${cleanName}.jpg`;
  
  // Custom luxury SVG placeholder aligned with Maison Auraé color identity (#FAF7F2, Warm Charcoal, Champagne Gold #C5A880)
  const svgPlaceholder = `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='400' height='500' viewBox='0 0 400 500'><rect width='400' height='500' fill='%23F4EFE6'/><path d='M150,180 L250,180 L200,120 Z' fill='none' stroke='%23C5A880' stroke-width='1.5'/><circle cx='200' cy='220' r='10' fill='none' stroke='%23C5A880' stroke-width='1.5'/><text x='50%25' y='60%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='11' font-weight='500' fill='%231C1C1C' letter-spacing='3'>${altText.toUpperCase()}</text><text x='50%25' y='66%25' dominant-baseline='middle' text-anchor='middle' font-family='Georgia, serif' font-size='14' font-weight='400' font-style='italic' fill='%23C5A880'>Maison Auraé Artisan Care</text></svg>`;

  // Check if the relative localPath exists on the server.
  // If not, instantly load the beautiful inline SVG.
  const testImg = new Image();
  testImg.onload = function() {
    img.src = localRelativePath;
  };
  testImg.onerror = function() {
    img.src = svgPlaceholder;
  };
  testImg.src = localRelativePath;
};

// INJECT HEADER AND FOOTER GLOBALLY TO ENSURE BEAUTIFUL FLOW WITH ZERO REPETITIVE GAPS
document.addEventListener("DOMContentLoaded", () => {
  renderGlobalHeader();
  renderGlobalFooter();
  setupGlobalActions();
  updateHeaderCounters();
  
  // Route Specific Loading Contexts
  const currentPath = window.location.pathname;
  if (currentPath.endsWith("shop.html")) {
    initShopPage();
  } else if (currentPath.endsWith("product.html")) {
    initProductPage();
  } else if (currentPath.endsWith("cart.html")) {
    initCartPage();
  } else if (currentPath.endsWith("checkout.html")) {
    initCheckoutPage();
  } else if (currentPath.endsWith("wishlist.html")) {
    initWishlistPage();
  } else if (currentPath.endsWith("track-order.html")) {
    initTrackOrderPage();
  } else if (currentPath.endsWith("login.html") || currentPath.endsWith("register.html")) {
    initAuthPage();
  } else if (currentPath.endsWith("about.html")) {
    // Add subtle visual effects to elements on About page
  } else if (currentPath.endsWith("contact.html")) {
    initContactPage();
  } else {
    // Default homepage controllers
    initHomePage();
  }

  // Handle active class highlight
  highlightActiveLink();
});

// LUXURY TEXT OVERLAYS AND TOASTS
function showToast(text, iconName = "check") {
  let container = document.getElementById("toast-container");
  if (!container) {
    container = document.createElement("div");
    container.id = "toast-container";
    document.body.appendChild(container);
  }

  const toast = document.createElement("div");
  toast.className = "toast-body";
  toast.innerHTML = `
    <i data-lucide="${iconName}" class="w-4 h-4 text-amber-600"></i>
    <span class="tracking-wider text-xs">${text}</span>
  `;
  container.appendChild(toast);
  
  // Parse lucide icon
  if (window.lucide) lucide.createIcons();

  // Animate Out
  setTimeout(() => {
    toast.classList.add("toast-out");
    setTimeout(() => {
      toast.remove();
    }, 400);
  }, 3200);
}

// RENDER UNIFIED RICH GLOBAL HEADER
function renderGlobalHeader() {
  const headerPlaceholder = document.getElementById("global-header");
  if (!headerPlaceholder) return;

  const userGreeting = loggedInUser 
    ? `Welcome, ${loggedInUser.name.split(' ')[0]}` 
    : `<a href="login.html" class="hover:text-[#C5A880] transition-colors">LOGIN</a>`;

  headerPlaceholder.innerHTML = `
    <div class="bg-[#FAF7F2] border-b border-[#FAF7F2]/10 bg-opacity-95 backdrop-blur-md sticky top-0 z-40 transition-all duration-300">
      <!-- TOP BANNER -->
      <div class="bg-[#1C1C1C] text-[#FAF7F2] py-2 text-center text-[10px] tracking-[0.25em] font-light uppercase px-4 flex justify-between items-center sm:px-8">
        <span class="hidden md:inline">FREE EXPRESS INTERNATIONAL DELIVERY ON COUTURE ORDERS</span>
        <span class="mx-auto md:mx-0">COMPLIMENTARY ECO-DELUXE RECYCLABLE WOOD PACKAGING</span>
        <div class="hidden md:flex items-center gap-4 text-[#C5A880]">
          <span class="font-normal font-mono text-[9px]">UTC 2026-05-22</span>
        </div>
      </div>

      <!-- MAIN NAVIGATION NAV -->
      <header class="max-w-7xl mx-auto px-4 sm:px-8 py-5 flex items-center justify-between">
        
        <!-- MOBILE HUMBURGER / BRAND TITLE ALIGNMENT -->
        <div class="flex items-center gap-2 md:hidden">
          <button id="mobile-menu-btn" class="text-[#1C1C1C] p-1 focus:outline-none" aria-label="Open menu">
            <i data-lucide="menu" class="w-5 h-5"></i>
          </button>
          <button id="search-toggle-mob" class="text-[#1C1C1C] p-1">
            <i data-lucide="search" class="w-4 h-4"></i>
          </button>
        </div>

        <!-- LEFT NAV: COLLECTIONS -->
        <nav class="hidden md:flex items-center gap-8 text-[11px] tracking-[0.2em] font-light">
          <a href="shop.html" class="nav-link nav-link-underline">COLLECTIONS</a>
          <a href="shop.html?category=Outerwear" class="nav-link nav-link-underline">OUTERWEAR</a>
          <a href="about.html" class="nav-link nav-link-underline font-normal text-stone-500">THE MAISON</a>
        </nav>

        <!-- LUXURY LOGO CENTERING -->
        <a href="index.html" class="text-center select-none flex flex-col items-center">
          <span class="font-serif-luxury text-2xl sm:text-3xl tracking-[0.22em] font-normal text-[#1C1C1C] translate-x-[4px]">AURAÉ</span>
          <span class="text-[8px] tracking-[0.55em] text-[#C5A880] uppercase -mt-0.5 font-light">HAUTE COUTURE</span>
        </a>

        <!-- RIGHT NAV: ACTIONS -->
        <div class="flex items-center gap-4 md:gap-7 text-[11px] tracking-[0.15em] font-light">
          <!-- SEARCH FIELD -->
          <button id="search-toggle" class="hidden md:flex items-center gap-2 hover:text-[#C5A880] transition-colors duration-300">
            <i data-lucide="search" class="w-4 h-4"></i>
            <span class="text-[10px]">SEARCH</span>
          </button>

          <!-- PROFILED CLUB LINK -->
          <div class="flex items-center gap-1.5 hover:text-[#C5A880] transition-colors duration-300 text-[10px] font-medium tracking-[0.1em]">
            <i data-lucide="user" class="w-4 h-4 text-stone-600"></i>
            <span class="hidden sm:inline" id="user-header-label">${userGreeting}</span>
          </div>

          <!-- WISHLIST ICON -->
          <a href="wishlist.html" class="relative group p-1.5" title="Wishlist">
            <i data-lucide="heart" class="w-4.5 h-4.5 text-[#1C1C1C] hover:text-red-500 transition-colors duration-300"></i>
            <span id="wishlist-count" class="absolute -top-1 -right-1 bg-[#C5A880] text-white text-[8px] font-bold rounded-full w-4 h-4 flex items-center justify-center opacity-0 scale-50 transition-all duration-300">0</span>
          </a>

          <!-- BAG ICON (CART) -->
          <button id="cart-drawer-toggle" class="relative group p-1.5 focus:outline-none" title="Shopping Bag">
            <i data-lucide="shopping-bag" class="w-4.5 h-4.5 text-[#1C1C1C] hover:text-[#C5A880] transition-colors duration-300"></i>
            <span id="cart-count" class="absolute -top-1 -right-1 bg-[#1C1C1C] text-[#FAF7F2] text-[8px] font-mono rounded-full w-4 h-4 flex items-center justify-center translate-x-1">0</span>
          </button>
        </div>
      </header>
    </div>

    <!-- MOB NAV OVERLAY PANEL -->
    <div id="mobile-nav-panel" class="fixed inset-y-0 left-0 z-50 w-80 bg-[#FAF7F2] shadow-2xl transform -translate-x-full transition-transform duration-500 ease-in-out">
      <div class="p-6 flex flex-col h-full">
        <div class="flex justify-between items-center mb-12">
          <span class="font-serif-luxury text-xl tracking-[0.2em] text-[#1C1C1C]">AURAÉ</span>
          <button id="mobile-menu-close" class="p-1 focus:outline-none">
            <i data-lucide="x" class="w-5 h-5 text-[#1C1C1C]"></i>
          </button>
        </div>
        <nav class="flex flex-col gap-6 text-[13px] tracking-[0.25em] font-light">
          <a href="index.html" class="hover:text-[#C5A880] transition-colors">HOME</a>
          <a href="shop.html" class="hover:text-[#C5A880] transition-colors">ALL COLLECTIONS</a>
          <a href="shop.html?category=Outerwear" class="hover:text-[#C5A880] transition-colors">OUTERWEAR</a>
          <a href="shop.html?category=Dresses" class="hover:text-[#C5A880] transition-colors">DRESSES</a>
          <a href="shop.html?category=Knitwear" class="hover:text-[#C5A880] transition-colors">KNITWEAR</a>
          <a href="about.html" class="hover:text-[#C5A880] transition-colors text-stone-500">THE MAISON STORY</a>
          <a href="contact.html" class="hover:text-[#C5A880] transition-colors">CONTACT BOUTIQUE</a>
          <a href="track-order.html" class="hover:text-[#C5A880] transition-colors">TRACK COUTURE ORDER</a>
        </nav>
        <div class="mt-auto pt-8 border-t border-stone-200">
          <p class="text-[10px] tracking-widest text-[#C5A880] uppercase mb-4 font-mono">My Account</p>
          <div id="mob-auth-box" class="flex flex-col gap-3">
            <!-- Dynamic Mob Auth injection -->
          </div>
        </div>
      </div>
    </div>
    
    <!-- SEARCH BACKDROP OVERLAY OVER -->
    <div id="search-overlay" class="fixed inset-0 z-50 bg-[#1C1C1C]/60 backdrop-blur-sm hidden flex-col justify-start pt-32 px-4 transition-all duration-300">
      <div class="max-w-3xl mx-auto w-full bg-[#FAF7F2] p-8 glow-champagne relative animate-fade-in-up">
        <button id="search-close" class="absolute top-6 right-6 p-1">
          <i data-lucide="x" class="w-5 h-5 hover:text-[#C5A880] transition-colors"></i>
        </button>
        <h3 class="font-serif-luxury text-lg tracking-[0.1em] text-[#1C1C1C] mb-4">SEARCH THE MAISON CATALOGUE</h3>
        <form action="shop.html" method="GET" class="flex border-b border-[#1C1C1C] pb-2">
          <input type="text" name="search" id="modal-search-input" placeholder="Enter keywords (e.g. Satin, Cashmere, Trench)..." class="w-full bg-transparent text-[#1C1C1C] text-sm tracking-widest uppercase py-1 border-none focus:ring-0 placeholder-stone-500 font-light">
          <button type="submit" class="p-1 text-[#1C1C1C] hover:text-[#C5A880]">
            <i data-lucide="search" class="w-5 h-5"></i>
          </button>
        </form>
        <div class="mt-6">
          <span class="text-[9px] font-mono tracking-widest uppercase text-stone-500 mr-4">Suggested:</span>
          <div class="inline-flex gap-4 text-[10px] tracking-wider text-amber-900/80 font-medium">
            <a href="shop.html?search=trench" class="hover:underline">TRENCH</a>
            <a href="shop.html?search=satin" class="hover:underline">SATIN DRESS</a>
            <a href="shop.html?search=cashmere" class="hover:underline">Knitwear</a>
          </div>
        </div>
      </div>
    </div>

    <!-- QUICK CART RIGHT DRAWER -->
    <div id="cart-drawer" class="fixed inset-y-0 right-0 z-50 w-full sm:w-112 bg-[#FAF7F2] shadow-2xl transform translate-x-full transition-transform duration-500 ease-in-out border-l border-[#DECABE]/30 flex flex-col">
      <div class="p-6 border-b border-stone-200 flex justify-between items-center">
        <div class="flex items-center gap-3">
          <i data-lucide="shopping-bag" class="w-5 h-5 text-[#C5A880]"></i>
          <span class="tracking-[0.15em] text-xs font-semibold uppercase">MY SHOPPING BAG</span>
          <span class="bg-[#1C1C1C] text-white text-[9px] font-mono px-1.5 py-0.5" id="cart-drawer-count">0</span>
        </div>
        <button id="cart-drawer-close" class="p-1 focus:outline-none">
          <i data-lucide="x" class="w-5 h-5 text-[#1C1C1C] hover:text-[#C5A880] transition-colors"></i>
        </button>
      </div>

      <!-- Drawer List -->
      <div id="cart-drawer-items" class="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
        <!-- Dyn contents -->
      </div>

      <!-- Drawer footer calculation -->
      <div class="p-6 border-t border-stone-200 bg-[#F4EFE6]/50">
        <div class="flex justify-between items-center mb-4 text-xs font-light tracking-widest uppercase text-[#1C1C1C]">
          <span>SUBTOTAL</span>
          <span class="font-medium font-mono text-[14px]" id="cart-drawer-subtotal">$0.00</span>
        </div>
        <p class="text-[9px] text-[#C5A880] tracking-widest mb-6 uppercase">Duties, insurance and express priority checkout calculated at cart next steps.</p>
        <div class="flex flex-col gap-3">
          <a href="cart.html" class="w-full text-center border border-[#1C1C1C] text-[#1C1C1C] py-3 text-xs tracking-[0.2em] font-light hover:bg-[#1C1C1C] hover:text-[#FAF7F2] transition-colors duration-500 uppercase">VIEW BAG DETAILS</a>
          <a href="checkout.html" class="w-full text-center bg-[#1C1C1C] text-[#FAF7F2] py-3 text-xs tracking-[0.2em] font-medium hover:bg-[#1C1C1C]/90 transition-all duration-300 shadow-md uppercase">PROCEED TO Priority CHECKOUT</a>
        </div>
      </div>
    </div>
    <!-- Cart drawer backdrop overlay -->
    <div id="cart-drawer-backdrop" class="fixed inset-0 z-40 bg-black/3.5 backdrop-blur-xs hidden"></div>
  `;

  // Apply Auth status in Mob items
  const mobAuthBox = document.getElementById("mob-auth-box");
  if (mobAuthBox) {
    if (loggedInUser) {
      mobAuthBox.innerHTML = `
        <span class="text-[11px] font-medium tracking-wide text-stone-700">Hello, ${loggedInUser.name}</span>
        <button id="btn-logout-mob" class="text-left text-[11px] text-red-500 hover:text-red-700 tracking-wider">LOGOUT OF CLUB</button>
      `;
      document.getElementById("btn-logout-mob").addEventListener("click", handleLogout);
    } else {
      mobAuthBox.innerHTML = `
        <a href="login.html" class="text-stone-700 text-[11px] tracking-widest uppercase hover:underline">SIGN IN</a>
        <a href="register.html" class="text-[11px] tracking-widest uppercase text-[#C5A880] hover:underline">JOIN THE CLUB</a>
      `;
    }
  }

  // Parse Icons
  if (window.lucide) {
    lucide.createIcons();
  }
}

// RENDER UNIFIED HIGH-END FOOTER
function renderGlobalFooter() {
  const footerPlaceholder = document.getElementById("global-footer");
  if (!footerPlaceholder) return;

  footerPlaceholder.innerHTML = `
    <footer class="bg-[#1C1C1C] text-[#FAF7F2] pt-20 pb-12 px-4 sm:px-8 border-t border-[#FAF7F2]/10 mt-auto">
      <div class="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-16">
        
        <!-- COLUMN 1: BRAND STORYTELLING -->
        <div class="flex flex-col gap-4">
          <span class="font-serif-luxury text-2xl tracking-[0.22em] text-[#FAF7F2]">AURAÉ</span>
          <p class="text-[11px] font-light tracking-wide text-stone-400 leading-relaxed max-w-xs">
            Maison Auraé is an international fashion atelier crafting premium sustainable garments in beautiful neutral, linen, and cashmere textures. Bridging Parisian bespoke luxury with modern, fluid, minimal silhouettes.
          </p>
          <div class="flex gap-4 text-stone-400 mt-2">
            <a href="#" class="hover:text-[#C5A880] transition-colors" title="Instagram"><i data-lucide="camera" class="w-4 h-4"></i></a>
            <a href="#" class="hover:text-[#C5A880] transition-colors" title="Facebook"><i data-lucide="globe" class="w-4 h-4"></i></a>
            <a href="#" class="hover:text-[#C5A880] transition-colors" title="Twitter"><i data-lucide="feather" class="w-4 h-4"></i></a>
          </div>
        </div>

        <!-- COLUMN 2: CUSTOMER CONCIERGE -->
        <div>
          <h4 class="text-xs font-semibold tracking-[0.2em] uppercase text-[#C5A880] mb-6">Concierge</h4>
          <ul class="flex flex-col gap-3 text-[10px] tracking-[0.15em] text-stone-400 font-light uppercase">
            <li><a href="contact.html" class="hover:text-[#FAF7F2] transition-colors">Book Private Appointment</a></li>
            <li><a href="track-order.html" class="hover:text-[#FAF7F2] transition-colors">Track Couture Order</a></li>
            <li><a href="contact.html" class="hover:text-[#FAF7F2] transition-colors">Shipping & Returns policy</a></li>
            <li><a href="contact.html" class="hover:text-[#FAF7F2] transition-colors">Bespoke Fittings Care</a></li>
            <li><a href="shop.html" class="hover:text-[#FAF7F2] transition-colors">Digital Boutique Guide</a></li>
          </ul>
        </div>

        <!-- COLUMN 3: THE COLLECTIONS -->
        <div>
          <h4 class="text-xs font-semibold tracking-[0.2em] uppercase text-[#C5A880] mb-6">The House</h4>
          <ul class="flex flex-col gap-3 text-[10px] tracking-[0.15em] text-stone-400 font-light uppercase">
            <li><a href="about.html" class="hover:text-[#FAF7F2] transition-colors">Atelier Heritage Story</a></li>
            <li><a href="about.html" class="hover:text-[#FAF7F2] transition-colors">Sustainable Craft Initiatives</a></li>
            <li><a href="shop.html?category=Outerwear" class="hover:text-[#FAF7F2] transition-colors">L'Élixir Outerwear</a></li>
            <li><a href="shop.html?category=Dresses" class="hover:text-[#FAF7F2] transition-colors">Couture Gowns</a></li>
            <li><a href="about.html" class="hover:text-[#FAF7F2] transition-colors">Maison Pressroom</a></li>
          </ul>
        </div>

        <!-- COLUMN 4: NEWSLETTER SIGNUP -->
        <div>
          <h4 class="text-xs font-semibold tracking-[0.2em] uppercase text-[#C5A880] mb-6">AURAÉ CLUB CLUB</h4>
          <p class="text-[10px] tracking-wide text-stone-400 leading-relaxed mb-4 uppercase">
            Subscribe to receive exclusive access to capsule collections, atelier notes and seasonal private viewings.
          </p>
          <div class="flex border-b border-stone-600 pb-2">
            <input type="email" id="footer-newsletter-input" placeholder="Your Couture Email" class="w-full bg-transparent text-sm font-light text-[#FAF7F2] tracking-wider py-1 border-none placeholder-stone-600 focus:outline-none">
            <button id="footer-newsletter-submit" class="p-1 text-stone-300 hover:text-[#C5A880] transition-colors focus:outline-none uppercase text-[9px] tracking-widest font-medium">SUBMIT</button>
          </div>
          <span class="text-[8px] text-stone-500 block mt-2 font-mono uppercase tracking-widest">Est. 2026 Maison Auraé. Crafted in Florence & Paris.</span>
        </div>
      </div>

      <!-- COPYRIGHT SUBBAND -->
      <div class="max-w-7xl mx-auto pt-8 border-t border-stone-800 flex flex-col sm:flex-row justify-between items-center gap-6 text-[9px] tracking-[0.2em] text-stone-500 uppercase font-light">
        <span>© 2026 MAISON AURAÉ COUTURE INC. ALL RIGHTS RESERVED.</span>
        <div class="flex gap-6">
          <a href="#" class="hover:text-stone-300 transition-colors">Privacy Charter</a>
          <a href="#" class="hover:text-stone-300 transition-colors">Terms of Atelier Usage</a>
          <a href="#" class="hover:text-stone-300 transition-colors">Cookie preferences</a>
        </div>
      </div>
    </footer>
  `;

  // Bind footer newsletter event
  document.getElementById("footer-newsletter-submit").addEventListener("click", () => {
    const input = document.getElementById("footer-newsletter-input");
    if (input && input.value.trim()) {
      showToast(`Welcome! Secret code AURAE10 sent to ${input.value.trim()}`, "sparkles");
      input.value = "";
    } else {
      showToast("Please input a valid email first.", "alert-triangle");
    }
  });

  if (window.lucide) {
    lucide.createIcons();
  }
}

// BIND ACTIONS GLOBALLY (DRAWER PANEL AND ACCORDIANS)
function setupGlobalActions() {
  // Mobile humburger menu triggers
  const btnMenuOpen = document.getElementById("mobile-menu-btn");
  const btnMenuClose = document.getElementById("mobile-menu-close");
  const mobilePanel = document.getElementById("mobile-nav-panel");

  if (btnMenuOpen && btnMenuClose && mobilePanel) {
    btnMenuOpen.addEventListener("click", () => {
      mobilePanel.classList.remove("-translate-x-full");
    });
    btnMenuClose.addEventListener("click", () => {
      mobilePanel.classList.add("-translate-x-full");
    });
  }

  // Modal search toggling
  const searchToggle = document.getElementById("search-toggle");
  const searchToggleMob = document.getElementById("search-toggle-mob");
  const searchClose = document.getElementById("search-close");
  const searchOverlay = document.getElementById("search-overlay");
  const modalSearchInput = document.getElementById("modal-search-input");

  function openSearch() {
    if (searchOverlay) {
      searchOverlay.classList.remove("hidden");
      searchOverlay.classList.add("flex");
      if (modalSearchInput) modalSearchInput.focus();
    }
  }

  function closeSearch() {
    if (searchOverlay) {
      searchOverlay.classList.remove("flex");
      searchOverlay.classList.add("hidden");
    }
  }

  if (searchToggle) searchToggle.addEventListener("click", openSearch);
  if (searchToggleMob) searchToggleMob.addEventListener("click", openSearch);
  if (searchClose) searchClose.addEventListener("click", closeSearch);

  // Cart Drawer opening / closing logic
  const cartToggle = document.getElementById("cart-drawer-toggle");
  const cartClose = document.getElementById("cart-drawer-close");
  const cartDrawer = document.getElementById("cart-drawer");
  const cartBackdrop = document.getElementById("cart-drawer-backdrop");

  function openCartDrawer() {
    if (cartDrawer && cartBackdrop) {
      renderCartDrawerItems();
      cartDrawer.classList.remove("translate-x-full");
      cartBackdrop.classList.remove("hidden");
    }
  }

  function closeCartDrawer() {
    if (cartDrawer && cartBackdrop) {
      cartDrawer.classList.add("translate-x-full");
      cartBackdrop.classList.add("hidden");
    }
  }

  if (cartToggle) cartToggle.addEventListener("click", (e) => { e.preventDefault(); openCartDrawer(); });
  if (cartClose) cartClose.addEventListener("click", closeCartDrawer);
  if (cartBackdrop) cartBackdrop.addEventListener("click", closeCartDrawer);
}

// UPDATE BAG AND FAVS COUNTERS
function updateHeaderCounters() {
  const wishBubble = document.getElementById("wishlist-count");
  const cartBubble = document.getElementById("cart-count");
  const drawerCount = document.getElementById("cart-drawer-count");

  // Wish count calc
  if (wishBubble) {
    const totalWish = wishlistState.length;
    wishBubble.textContent = totalWish;
    if (totalWish > 0) {
      wishBubble.classList.remove("opacity-0", "scale-50");
      wishBubble.classList.add("opacity-100", "scale-100");
    } else {
      wishBubble.classList.add("opacity-0", "scale-50");
      wishBubble.classList.remove("opacity-100", "scale-100");
    }
  }

  // Cart count calc
  if (cartBubble) {
    const totalItems = cartState.reduce((sum, item) => sum + item.quantity, 0);
    cartBubble.textContent = totalItems;
  }
}

// LOGOUT TRIGGER HANDLER
function handleLogout() {
  localStorage.removeItem('aurae_user');
  loggedInUser = null;
  saveCart();
  showToast("Logged out successfully from Club", "log-out");
  renderGlobalHeader();
  setTimeout(() => {
    window.location.reload();
  }, 1000);
}

// HIGHLIGHT ACTIVE LINK IN THE NAVIGATION BAR
function highlightActiveLink() {
  const currentPath = window.location.pathname;
  const navLinks = document.querySelectorAll(".nav-link");
  
  navLinks.forEach(link => {
    const href = link.getAttribute("href");
    if (!href) return;

    if (currentPath.endsWith(href) || (currentPath === "/" && href === "index.html")) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });
}

// CART DRAWER ITEM REAL-TIME RENDERER
function renderCartDrawerItems() {
  const itemsContainer = document.getElementById("cart-drawer-items");
  const subtotalLabel = document.getElementById("cart-drawer-subtotal");
  const drawerCountLabel = document.getElementById("cart-drawer-count");

  if (!itemsContainer) return;

  if (cartState.length === 0) {
    itemsContainer.innerHTML = `
      <div class="flex-1 flex flex-col items-center justify-center text-center gap-4 py-16">
        <i data-lucide="shopping-bag" class="w-12 h-12 text-[#DECABE]/60 stroke-[1.2]"></i>
        <h4 class="font-serif-luxury text-xl text-stone-500 italic max-w-xs">Your couture boutique bag is empty</h4>
        <a href="shop.html" class="text-[10px] tracking-widest text-amber-800 underline uppercase mt-2">Browse Curations</a>
      </div>
    `;
    if (subtotalLabel) subtotalLabel.textContent = "$0.00";
    if (drawerCountLabel) drawerCountLabel.textContent = "0";
    if (window.lucide) lucide.createIcons();
    return;
  }

  let subtotal = 0;
  let linesHtml = "";

  cartState.forEach((item, index) => {
    const targetProd = PRODUCTS_DATA.find(p => p.id === item.productId);
    if (!targetProd) return;

    const lineTotal = targetProd.price * item.quantity;
    subtotal += lineTotal;

    linesHtml += `
      <div class="flex gap-4 border-b border-stone-100 pb-5 animate-fade-in-up">
        <div class="w-16 h-20 bg-stone-100 overflow-hidden flex-shrink-0">
          <img src="${targetProd.image}" alt="${targetProd.name}" class="w-full h-full object-cover" onerror="handleImageError(this)" loading="lazy" referrerpolicy="no-referrer">
        </div>
        <div class="flex-1 flex flex-col justify-between">
          <div>
            <div class="flex justify-between items-start">
              <h5 class="text-[11px] font-semibold tracking-wider text-[#1C1C1C] uppercase leading-tight max-w-[130px]">${targetProd.name}</h5>
              <button onclick="deleteDrawerRow(${index})" class="text-stone-400 hover:text-stone-700 transition-colors p-0.5">
                <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
              </button>
            </div>
            <p class="text-[9px] text-[#C5A880] tracking-widest uppercase mt-1">Size: ${item.selectedSize} | Qty: ${item.quantity}</p>
          </div>
          <div class="flex justify-between items-end">
            <!-- quantity control button -->
            <div class="flex items-center border border-stone-200 bg-white">
              <button onclick="offsetDrawerRowQty(${index}, -1)" class="px-1.5 py-0.5 text-stone-500 hover:text-black hover:bg-stone-55 text-[10px] focus:outline-none">-</button>
              <span class="px-2 text-stone-700 font-mono text-[10px]">${item.quantity}</span>
              <button onclick="offsetDrawerRowQty(${index}, 1)" class="px-1.5 py-0.5 text-stone-500 hover:text-black hover:bg-stone-55 text-[10px] focus:outline-none">+</button>
            </div>
            <span class="font-mono text-xs text-stone-900 font-medium">$${lineTotal.toLocaleString()}</span>
          </div>
        </div>
      </div>
    `;
  });

  itemsContainer.innerHTML = linesHtml;
  if (subtotalLabel) subtotalLabel.textContent = `$${subtotal.toLocaleString()}`;
  if (drawerCountLabel) {
    const totalItems = cartState.reduce((sum, item) => sum + item.quantity, 0);
    drawerCountLabel.textContent = totalItems;
  }

  if (window.lucide) {
    lucide.createIcons();
  }
}

// DRAWER ACTIONS CALLS
window.deleteDrawerRow = function(index) {
  const prodName = PRODUCTS_DATA.find(p => p.id === cartState[index].productId)?.name || "Item";
  cartState.splice(index, 1);
  saveCart();
  showToast(`${prodName} removed from bag`, "trash-2");
  renderCartDrawerItems();
  
  // Also recreate cart page items if user is inside cart.html
  if (window.location.pathname.endsWith("cart.html")) {
    initCartPage();
  }
};

window.offsetDrawerRowQty = function(index, change) {
  const newQty = cartState[index].quantity + change;
  if (newQty <= 0) {
    window.deleteDrawerRow(index);
    return;
  }
  
  const targetProd = PRODUCTS_DATA.find(p => p.id === cartState[index].productId);
  if (newQty > 10) {
    showToast(`Sorry! Priority limited to 10 limits per luxury item.`, "info");
    return;
  }

  cartState[index].quantity = newQty;
  saveCart();
  renderCartDrawerItems();

  // Re-sync cart page elements
  if (window.location.pathname.endsWith("cart.html")) {
    initCartPage();
  }
};

// -------------------------------------------------------------
// 1. HOME PAGE INITIALIZATION
// -------------------------------------------------------------
function initHomePage() {
  const trendingGrid = document.getElementById("trending-products-grid");
  const bestsellersGrid = document.getElementById("bestsellers-products-grid");
  
  if (trendingGrid) {
    // Featured Collection (IDs 1, 3, 5, 7)
    const featuredProds = PRODUCTS_DATA.filter(p => [1, 3, 5, 7].includes(p.id));
    let featuredHtml = "";
    featuredProds.forEach(prod => {
      featuredHtml += renderShopCard(prod);
    });
    trendingGrid.innerHTML = featuredHtml;
  }

  if (bestsellersGrid) {
    // Best Sellers (IDs 2, 4, 6, 8)
    const bestProds = PRODUCTS_DATA.filter(p => [2, 4, 6, 8].includes(p.id));
    let bestHtml = "";
    bestProds.forEach(prod => {
      bestHtml += renderShopCard(prod);
    });
    bestsellersGrid.innerHTML = bestHtml;
  }

  // Setup homepage newsletter binder
  const hpNewsSubmit = document.getElementById("homepage-newsletter-submit");
  const hpNewsInput = document.getElementById("homepage-newsletter-input");
  if (hpNewsSubmit && hpNewsInput) {
    hpNewsSubmit.addEventListener("click", () => {
      const val = hpNewsInput.value.trim();
      if (val) {
        showToast(`Maison Society welcome AURAE10 sent to ${val}`, "sparkles");
        hpNewsInput.value = "";
      } else {
        showToast("Please enter a valid email.", "alert-triangle");
      }
    });
  }

  if (window.lucide) lucide.createIcons();
}

// -------------------------------------------------------------
// 2. SHOP PAGE INITIALIZATION
// -------------------------------------------------------------
let activeCategory = "All";
let activeSort = "popular";
let activeKeyword = "";
let sizeFilter = "All";

function initShopPage() {
  const gridContainer = document.getElementById("shop-products-grid");
  const filterSummary = document.getElementById("filter-summary");
  if (!gridContainer) return;

  // Set initial filters from URL queries (e.g. ?category=Outerwear, ?search=Satin)
  const urlParams = new URLSearchParams(window.location.search);
  const catParam = urlParams.get("category");
  const searchParam = urlParams.get("search");

  if (catParam) activeCategory = catParam;
  if (searchParam) activeKeyword = searchParam.toLowerCase();

  // Render filter buttons interactive toggling states
  setupShopFilters();
  renderFilteredProducts();
}

function setupShopFilters() {
  const catButtons = document.querySelectorAll(".filter-btn");
  const sortSelect = document.getElementById("sort-select");
  const sizeSelect = document.getElementById("size-filter-select");
  const searchInput = document.getElementById("shop-local-search");

  // Sync visual highlights with starting categories
  catButtons.forEach(btn => {
    const cat = btn.getAttribute("data-category");
    if (cat === activeCategory) {
      btn.classList.add("text-[#C5A880]", "border-[#C5A880]");
      btn.classList.remove("text-stone-500", "border-stone-200");
    } else {
      btn.classList.remove("text-[#C5A880]", "border-[#C5A880]");
      btn.classList.add("text-stone-500", "border-stone-200");
    }

    btn.addEventListener("click", () => {
      activeCategory = btn.getAttribute("data-category");
      catButtons.forEach(b => b.classList.remove("text-[#C5A880]", "border-[#C5A880]"));
      btn.classList.add("text-[#C5A880]", "border-[#C5A880]");
      renderFilteredProducts();
    });
  });

  if (sortSelect) {
    sortSelect.value = activeSort;
    sortSelect.addEventListener("change", (e) => {
      activeSort = e.target.value;
      renderFilteredProducts();
    });
  }

  if (sizeSelect) {
    sizeSelect.value = sizeFilter;
    sizeSelect.addEventListener("change", (e) => {
      sizeFilter = e.target.value;
      renderFilteredProducts();
    });
  }

  if (searchInput) {
    searchInput.value = activeKeyword;
    searchInput.addEventListener("input", (e) => {
      activeKeyword = e.target.value.toLowerCase();
      renderFilteredProducts();
    });
  }
}

function renderFilteredProducts() {
  const gridContainer = document.getElementById("shop-products-grid");
  const filterSummary = document.getElementById("filter-summary");
  if (!gridContainer) return;

  let filtered = [...PRODUCTS_DATA];

  // Category filtering
  if (activeCategory !== "All") {
    filtered = filtered.filter(p => p.category === activeCategory);
  }

  // Size filtering
  if (sizeFilter !== "All") {
    filtered = filtered.filter(p => p.sizes.includes(sizeFilter));
  }

  // Search keyword filtering
  if (activeKeyword.trim() !== "") {
    filtered = filtered.filter(p => 
      p.name.toLowerCase().includes(activeKeyword) || 
      p.description.toLowerCase().includes(activeKeyword) ||
      p.category.toLowerCase().includes(activeKeyword)
    );
  }

  // Sorting
  if (activeSort === "price-low") {
    filtered.sort((a,b) => a.price - b.price);
  } else if (activeSort === "price-high") {
    filtered.sort((a,b) => b.price - a.price);
  } else if (activeSort === "newest") {
    filtered = filtered.sort((a,b) => (b.new ? 1 : 0) - (a.new ? 1 : 0));
  }

  // Summary header display
  if (filterSummary) {
    filterSummary.textContent = `${filtered.length} products found`;
  }

  if (filtered.length === 0) {
    gridContainer.innerHTML = `
      <div class="col-span-full py-24 text-center flex flex-col items-center gap-4">
        <i data-lucide="compass" class="w-12 h-12 text-[#DECABE] stroke-[1]"></i>
        <h4 class="font-serif-luxury text-2xl italic text-stone-500">No premium items found matching indicators</h4>
        <button onclick="resetShopFilters()" class="text-[10px] tracking-widest text-[#C5A880] underline uppercase mt-2">Reset Filters</button>
      </div>
    `;
    if (window.lucide) lucide.createIcons();
    return;
  }

  let html = "";
  filtered.forEach(p => {
    html += renderShopCard(p);
  });

  gridContainer.innerHTML = html;
  if (window.lucide) lucide.createIcons();
}

window.resetShopFilters = function() {
  activeCategory = "All";
  activeSort = "popular";
  activeKeyword = "";
  sizeFilter = "All";
  
  const searchInput = document.getElementById("shop-local-search");
  if (searchInput) searchInput.value = "";
  
  const sortSelect = document.getElementById("sort-select");
  if (sortSelect) sortSelect.value = "popular";

  const sizeSelect = document.getElementById("size-filter-select");
  if (sizeSelect) sizeSelect.value = "All";

  setupShopFilters();
  renderFilteredProducts();
};

function renderShopCard(product) {
  const isFav = wishlistState.includes(product.id);
  const heartClass = isFav ? "fill-red-500 text-red-500 stroke-red-500" : "text-[#1C1C1C] hover:text-red-500";
  const label = product.new ? `<span class="absolute top-4 left-4 z-10 bg-[#FAF7F2] text-[#1C1C1C] text-[8px] font-mono tracking-[0.2em] uppercase px-2 py-1">NEW IN</span>` : "";

  return `
    <div class="group relative flex flex-col bg-[#FAF7F2] rounded-none overflow-hidden animate-fade-in-up">
      ${label}
      <!-- IMAGE BOX -->
      <div class="relative w-full aspect-[4/5] bg-stone-100 overflow-hidden hover-img-scale">
        <a href="product.html?id=${product.id}">
          <img src="${product.image}" alt="${product.name}" class="w-full h-full object-cover" onerror="handleImageError(this)" loading="lazy" referrerpolicy="no-referrer">
          <div class="overlay-fade absolute inset-0"></div>
        </a>
        
        <!-- HEART BTN -->
        <button onclick="toggleWishButton(${product.id})" class="absolute top-4 right-4 bg-white/70 backdrop-blur-md hover:bg-white p-2.5 rounded-full transition-all duration-300 focus:outline-none" title="Save to wishlist">
          <i data-lucide="heart" class="w-4 h-4 transition-colors ${heartClass}"></i>
        </button>

        <!-- QUICK ADD INJECT OVERLAY IN DESKTOP -->
        <div class="absolute bottom-0 left-0 right-0 p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500 cubic-bezier(0.16, 1, 0.3, 1) hidden md:block">
          <button onclick="quickAddBag(${product.id})" class="w-full bg-[#1C1C1C]/90 text-white py-3 text-[10px] tracking-[0.25em] font-medium uppercase hover:bg-[#1C1C1C] focus:outline-none flex items-center justify-center gap-2">
            <i data-lucide="shopping-bag" class="w-3.5 h-3.5"></i> QUICK ADD
          </button>
        </div>
      </div>

      <!-- PRODUCT LABELS -->
      <div class="pt-5 pb-2 flex flex-col flex-grow">
        <span class="text-[9px] font-mono uppercase tracking-[0.2em] text-[#C5A880] mb-1.5">${product.category}</span>
        <h3 class="font-serif-luxury text-base sm:text-lg text-stone-900 group-hover:text-[#C5A880] transition-colors leading-tight mb-2 uppercase">
          <a href="product.html?id=${product.id}">${product.name}</a>
        </h3>
        <span class="font-mono text-[12px] text-stone-600 font-medium mt-auto">$${product.price.toLocaleString()}</span>
      </div>

      <!-- MOBILE QUICK ADD FALLBACK BUTTON -->
      <div class="md:hidden pb-3">
        <button onclick="quickAddBag(${product.id})" class="w-full border border-stone-200 hover:border-black text-[9px] tracking-[0.2em] text-stone-800 py-2.5 uppercase font-medium flex items-center justify-center gap-1.5 focus:outline-none">
          <i data-lucide="shopping-bag" class="w-3.5 h-3.5"></i> BUY NOW
        </button>
      </div>
    </div>
  `;
}

// -------------------------------------------------------------
// 3. PRODUCT DETAILS PAGE INITIALIZATION
// -------------------------------------------------------------
let selectedSpecsSize = "";

function initProductPage() {
  const urlParams = new URLSearchParams(window.location.search);
  const prodId = parseInt(urlParams.get("id")) || 1;
  const product = PRODUCTS_DATA.find(p => p.id === prodId) || PRODUCTS_DATA[0];

  selectedSpecsSize = product.sizes[0]; // default size standard selection

  // Render Product Specs Container
  const infoEl = document.getElementById("product-info-details");
  if (infoEl) {
    infoEl.innerHTML = `
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
        
        <!-- LARGE COLUMN LEFT: IMAGE GALLERY WITH LUXURY HOVER ZOOM FRAMES -->
        <div class="flex flex-col gap-4">
          <div class="zoom-frame bg-stone-100 aspect-[4/5] w-full relative overflow-hidden group border border-[#DECABE]/20" id="main-product-zoom">
            <img src="${product.image}" id="main-product-image" alt="${product.name}" class="w-full h-full object-cover select-none" onerror="handleImageError(this)" loading="eager" referrerpolicy="no-referrer">
          </div>
        </div>

        <!-- RIGHT COLUMN SPECS METADATA -->
        <div class="flex flex-col justify-start">
          <div class="border-b border-stone-200 pb-6 mb-8">
            <span class="text-[10px] font-mono tracking-[0.25em] text-[#C5A880] uppercase block mb-2">${product.category} • LIMITED RUN COUTURE</span>
            <h1 class="font-serif-luxury text-4xl sm:text-5xl text-stone-900 tracking-wide uppercase leading-tight mb-4">${product.name}</h1>
            <div class="flex items-center gap-4">
              <span class="font-mono text-xl text-stone-800 font-semibold">$${product.price.toLocaleString()}</span>
              <span class="text-[9px] text-[#C5A880] tracking-widest font-medium uppercase bg-[#FAF7F2] border border-[#C5A880]/30 px-3 py-1 rounded-full glow-champagne">VAT & Import duties collateral covered</span>
            </div>
          </div>

          <!-- DESCRIPTION PARAGRAPH -->
          <p class="text-[13px] font-light text-stone-600 tracking-wide leading-relaxed mb-8">
            ${product.description}
          </p>

          <!-- INTERACTIVE SIZES SELECTION -->
          <div class="mb-8">
            <div class="flex justify-between items-center mb-3">
              <span class="text-[10px] font-semibold tracking-widest uppercase">Select Atelier Size</span>
              <button onclick="toggleSizeChart()" class="text-[9px] text-amber-900 tracking-wider hover:underline uppercase font-medium">Sizing Atelier Sheet</button>
            </div>
            <div class="flex flex-wrap gap-2" id="detail-sizes-box">
              ${product.sizes.map(sz => `
                <button onclick="switchSpecsSize('${sz}', this)" class="specs-size-btn border w-12 h-12 flex items-center justify-center text-[11px] tracking-wider uppercase font-light transition-all duration-300 ${sz === selectedSpecsSize ? 'bg-[#1C1C1C] text-[#FAF7F2] border-[#1C1C1C]' : 'border-stone-200 text-stone-700 hover:border-black'}">
                  ${sz}
                </button>
              `).join('')}
            </div>
          </div>

          <!-- QUANTITY SELECTOR AND MAIN ADDBAG CONTROLS -->
          <div class="flex flex-col sm:flex-row gap-4 mb-8">
            <div class="flex items-center border border-stone-300 bg-white h-14 w-full sm:w-32 justify-between px-4">
              <span class="text-[9px] tracking-widest uppercase text-stone-400">Qty</span>
              <div class="flex items-center gap-3">
                <button onclick="offsetSpecsQty(-1)" class="text-stone-500 hover:text-black font-semibold">-</button>
                <input type="text" id="specs-qty" value="1" readonly class="w-6 text-center select-none font-mono text-xs border-none focus:outline-none focus:ring-0 p-0">
                <button onclick="offsetSpecsQty(1)" class="text-stone-500 hover:text-black font-semibold">+</button>
              </div>
            </div>
            
            <button onclick="addCurrentToBag(${product.id})" class="flex-1 bg-[#1C1C1C] hover:bg-[#1C1C1C]/90 text-white h-14 tracking-[0.22em] text-xs font-semibold uppercase transition-all duration-300 shadow-md flex items-center justify-center gap-2">
              <i data-lucide="shopping-bag" class="w-4 h-4"></i> ADD TO COUTURE BAG
            </button>

            <!-- WISHLIST ICON -->
            <button onclick="toggleSpecsWish(${product.id})" class="border border-stone-200 text-stone-800 hover:border-black w-14 h-14 flex items-center justify-center transition-all duration-300">
              <i data-lucide="heart" id="detail-fav-icon" class="w-5 h-5 ${wishlistState.includes(product.id) ? 'fill-red-500 text-red-500' : ''}"></i>
            </button>
          </div>

          <!-- DETAILED ACCORDIANS MATS -->
          <div class="border-t border-stone-200 pt-6">
            <div class="mb-4">
              <button onclick="toggleSpecsAccordian('accordian-specs')" class="w-full flex justify-between items-center text-xs tracking-[0.15em] font-semibold uppercase text-stone-800 py-1 border-none bg-transparent">
                <span>Atelier specifications & Craft</span>
                <i data-lucide="chevron-down" id="accordian-specs-icon" class="w-4 h-4 text-stone-400"></i>
              </button>
              <div id="accordian-specs" class="hidden pl-2 pt-3 text-[11px] leading-relaxed tracking-wider text-stone-500 space-y-2">
                ${product.details.map(d => `<div class="flex items-center gap-2"><div class="w-1 h-1 rounded-full bg-[#C5A880]"></div><span>${d}</span></div>`).join('')}
              </div>
            </div>

            <div>
              <button onclick="toggleSpecsAccordian('accordian-delivery')" class="w-full flex justify-between items-center text-xs tracking-[0.15em] font-semibold uppercase text-stone-800 py-1 border-none bg-transparent">
                <span>Complimentary priority couture delivery</span>
                <i data-lucide="chevron-down" id="accordian-delivery-icon" class="w-4 h-4 text-stone-400"></i>
              </button>
              <div id="accordian-delivery" class="hidden pl-2 pt-3 text-[11px] leading-relaxed tracking-wider text-stone-500 text-left">
                <p>Enjoy free global shipment with premium eco-friendly wood packaging crates. Orders placed before 1:00 PM UTC will ship same-day from Florence. Return within 14 days is fully covered with complimentary prepaid DHL express tags.</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    `;

    // Hook zoom frames hover effect zoom-in magnifier
    setupMainProductZoom();
  }

  // Related products sliders
  const relatedGrid = document.getElementById("related-products-grid");
  if (relatedGrid) {
    const relateds = PRODUCTS_DATA.filter(p => p.id !== product.id).slice(0, 4);
    let html = "";
    relateds.forEach(p => {
      html += renderShopCard(p);
    });
    relatedGrid.innerHTML = html;
  }

  if (window.lucide) lucide.createIcons();
}

window.switchProductThumb = function(imgSrc, thumbEl) {
  const mainImage = document.getElementById("main-product-image");
  if (mainImage) mainImage.src = imgSrc;

  // Highlight border thumb
  const allThumbs = thumbEl.parentNode.children;
  for (let t of allThumbs) {
    t.classList.remove("border-stone-950/70");
    t.classList.add("border-transparent");
  }
  thumbEl.classList.add("border-stone-950/70");
};

function setupMainProductZoom() {
  const zoomFrame = document.getElementById("main-product-zoom");
  const mainImage = document.getElementById("main-product-image");

  if (!zoomFrame || !mainImage) return;

  zoomFrame.addEventListener("mousemove", (e) => {
    const bbox = zoomFrame.getBoundingClientRect();
    const x = e.clientX - bbox.left;
    const y = e.clientY - bbox.top;

    const xPct = (x / bbox.width) * 100;
    const yPct = (y / bbox.height) * 100;

    mainImage.style.transformOrigin = `${xPct}% ${yPct}%`;
    mainImage.style.transform = "scale(1.8)";
  });

  zoomFrame.addEventListener("mouseleave", () => {
    mainImage.style.transform = "scale(1)";
    mainImage.style.transformOrigin = "center center";
  });
}

window.switchSpecsSize = function(size, btnEl) {
  selectedSpecsSize = size;
  const btns = document.querySelectorAll(".specs-size-btn");
  btns.forEach(b => {
    b.classList.remove("bg-[#1C1C1C]", "text-[#FAF7F2]", "border-[#1C1C1C]");
    b.classList.add("border-stone-200", "text-stone-700");
  });
  btnEl.classList.remove("border-stone-200", "text-stone-700");
  btnEl.classList.add("bg-[#1C1C1C]", "text-[#FAF7F2]", "border-[#1C1C1C]");
};

window.offsetSpecsQty = function(change) {
  const qtyInput = document.getElementById("specs-qty");
  if (!qtyInput) return;
  let val = parseInt(qtyInput.value) || 1;
  val += change;
  if (val < 1) val = 1;
  if (val > 10) val = 10;
  qtyInput.value = val;
};

window.addCurrentToBag = function(id) {
  const qtyInput = document.getElementById("specs-qty");
  const qty = parseInt(qtyInput ? qtyInput.value : 1) || 1;
  const product = PRODUCTS_DATA.find(p => p.id === id);
  if (!product) return;

  // Insert or offset quantities standard lookup
  const currentIdx = cartState.findIndex(p => p.productId === id && p.selectedSize === selectedSpecsSize);
  if (currentIdx > -1) {
    cartState[currentIdx].quantity += qty;
  } else {
    cartState.push({
      productId: id,
      quantity: qty,
      selectedSize: selectedSpecsSize
    });
  }

  saveCart();
  showToast(`${product.name} (Size: ${selectedSpecsSize}) added to bag`, "shopping-bag");
  renderCartDrawerItems();
};

window.toggleSpecsWish = function(id) {
  const icon = document.getElementById("detail-fav-icon");
  const has = wishlistState.indexOf(id);
  if (has > -1) {
    wishlistState.splice(has, 1);
    if (icon) icon.classList.remove("fill-red-500", "text-red-500");
    showToast("Removed from wishlist", "heart");
  } else {
    wishlistState.push(id);
    if (icon) icon.classList.add("fill-red-500", "text-red-500");
    showToast("Saved to luxury wishlist", "heart");
  }
  saveWishlist();
};

window.toggleSpecsAccordian = function(id) {
  const content = document.getElementById(id);
  const icon = document.getElementById(`${id}-icon`);
  if (!content) return;

  if (content.classList.contains("hidden")) {
    content.classList.remove("hidden");
    if (icon) icon.classList.add("rotate-180");
  } else {
    content.classList.add("hidden");
    if (icon) icon.classList.remove("rotate-180");
  }
};

window.toggleSizeChart = function() {
  showToast("Atelier Sizing (Standard French/Italian sizing matches standard true-to-fit body size)", "info");
};

// -------------------------------------------------------------
// 4. CART PAGE INITIALIZATION
// -------------------------------------------------------------
function initCartPage() {
  const tableContainer = document.getElementById("cart-table-body");
  const summaryBox = document.getElementById("order-summary-box");
  const emptyView = document.getElementById("cart-empty-view");
  const fullView = document.getElementById("cart-full-view");

  if (!tableContainer || !summaryBox) return;

  if (cartState.length === 0) {
    if (emptyView) emptyView.classList.remove("hidden");
    if (fullView) fullView.classList.add("hidden");
    return;
  }

  if (emptyView) emptyView.classList.add("hidden");
  if (fullView) fullView.classList.remove("hidden");

  let subtotal = 0;
  let rowsHtml = "";

  cartState.forEach((item, index) => {
    const prod = PRODUCTS_DATA.find(p => p.id === item.productId);
    if (!prod) return;

    const rowTotal = prod.price * item.quantity;
    subtotal += rowTotal;

    rowsHtml += `
      <tr class="border-b border-stone-200/50 pb-6 mb-6">
        <!-- ITEM COL -->
        <td class="py-6 pr-4">
          <div class="flex gap-4 sm:gap-6">
            <div class="aspect-[4/5] w-16 sm:w-20 bg-stone-100 overflow-hidden flex-shrink-0">
              <img src="${prod.image}" alt="${prod.name}" class="w-full h-full object-cover" onerror="handleImageError(this)" loading="lazy" referrerpolicy="no-referrer">
            </div>
            <div class="flex flex-col justify-center">
              <span class="text-[9px] font-mono tracking-widest text-[#C5A880] uppercase">${prod.category}</span>
              <h3 class="font-serif-luxury text-sm sm:text-lg text-stone-900 leading-tight uppercase my-1">${prod.name}</h3>
              <p class="text-[10px] text-stone-500 font-light tracking-wide">Selected Size: <span class="text-stone-900 font-medium">${item.selectedSize}</span></p>
              <button onclick="deleteCartItem(${index})" class="text-left text-[9px] text-[#C5A880] hover:text-[#1C1C1C] transition-colors mt-2 tracking-widest uppercase">DISCARD ITEM</button>
            </div>
          </div>
        </td>

        <!-- UNIT PRICE COL -->
        <td class="py-6 px-4 hidden sm:table-cell">
          <span class="font-mono text-xs text-stone-800">$${prod.price.toLocaleString()}</span>
        </td>

        <!-- QTY COL -->
        <td class="py-6 px-4">
          <div class="inline-flex items-center border border-stone-200 bg-white">
            <button onclick="offsetCartItemQty(${index}, -1)" class="px-2 py-1 text-stone-500 hover:text-black font-semibold text-xs focus:outline-none">-</button>
            <span class="px-3 py-1 text-stone-700 font-mono text-xs">${item.quantity}</span>
            <button onclick="offsetCartItemQty(${index}, 1)" class="px-2 py-1 text-stone-500 hover:text-black font-semibold text-xs focus:outline-none">+</button>
          </div>
        </td>

        <!-- TOTAL PRICE COL -->
        <td class="py-6 pl-4 text-right">
          <span class="font-mono text-sm sm:text-base text-stone-900 font-medium">$${rowTotal.toLocaleString()}</span>
        </td>
      </tr>
    `;
  });

  tableContainer.innerHTML = rowsHtml;

  // Calcul totals inside right pane
  let shipping = 0; // free high priority Couture
  let tax = Math.round(subtotal * 0.08); // virtual VAT
  let discount = 0;

  if (appliedCoupon) {
    discount = Math.round(subtotal * 0.10); // AURAE10 triggers 10% coupon promo
  }

  let grandTotal = subtotal + tax - discount;

  summaryBox.innerHTML = `
    <h3 class="font-serif-luxury text-2xl tracking-wide uppercase text-[#1C1C1C] mb-6 border-b border-stone-200 pb-3">BAG TOTALS</h3>
    <div class="space-y-4 text-xs font-light tracking-wider text-stone-600 mb-8 pb-6 border-b border-stone-200 leading-normal">
      <div class="flex justify-between">
        <span>Subtotal</span>
        <span class="font-mono text-stone-900 font-medium">$${subtotal.toLocaleString()}</span>
      </div>
      <div class="flex justify-between">
        <span>Exclusive Couture VIP Delivery</span>
        <span class="text-[#C5A880] uppercase tracking-widest font-semibold">Complimentary</span>
      </div>
      <div class="flex justify-between">
        <span>Atelier Security Insurance</span>
        <span class="text-[#C5A880] uppercase tracking-widest font-semibold">Complimentary</span>
      </div>
      <div class="flex justify-between">
        <span>VAT / Tax (8%)</span>
        <span class="font-mono text-stone-900">$${tax.toLocaleString()}</span>
      </div>
      ${appliedCoupon ? `
        <div class="flex justify-between text-[#C5A880] font-medium">
          <span>Atelier Code Promo (AURAE10)</span>
          <span class="font-mono">-$${discount.toLocaleString()}</span>
        </div>
      ` : ''}
    </div>

    <!-- GRAND TOTAL -->
    <div class="flex justify-between items-baseline mb-8">
      <span class="text-[11px] font-semibold tracking-widest uppercase text-stone-800">TOTAL DUE</span>
      <span class="font-mono text-xl sm:text-2xl text-stone-900 font-bold">$${grandTotal.toLocaleString()}</span>
    </div>

    <!-- ACTIONS -->
    <div class="flex flex-col gap-4">
      <a href="checkout.html" class="w-full text-center bg-[#1C1C1C] text-white py-4 text-xs tracking-[0.22em] font-semibold uppercase hover:bg-[#1C1C1C]/95 transition-colors duration-300">SECURE PRIORITY CHECKOUT</a>
      <a href="shop.html" class="w-full text-center border border-stone-200 hover:border-black text-[#1C1C1C] py-3.5 text-xs tracking-[0.2em] font-light uppercase transition-colors">CONTINUE COLLECTION BROWSING</a>
    </div>

    <!-- COUPON FORM CODE OVERPLAY -->
    <div class="mt-8 pt-6 border-t border-stone-200/50">
      <div class="flex justify-between items-center mb-2">
        <label class="text-[9px] font-mono tracking-widest text-stone-500 uppercase">Input Promotion Tag</label>
        <span class="text-[8px] text-stone-400 font-medium uppercase font-mono">CODE: AURAE10</span>
      </div>
      <div class="flex gap-2">
        <input type="text" id="coupon-field" placeholder="Enter couture tag..." class="border border-stone-200 bg-white px-3 py-2 text-xs uppercase tracking-wide flex-1 focus:outline-none">
        <button onclick="applyPromoTag()" class="bg-[#1C1C1C] text-white px-4 text-[10px] tracking-widest font-semibold uppercase hover:bg-black focus:outline-none">APPLY</button>
      </div>
    </div>
  `;

  if (window.lucide) lucide.createIcons();
}

window.deleteCartItem = function(index) {
  const prodName = PRODUCTS_DATA.find(p => p.id === cartState[index].productId)?.name || "Item";
  cartState.splice(index, 1);
  saveCart();
  showToast(`${prodName} discarded from shop bag`, "trash-2");
  initCartPage();
};

window.offsetCartItemQty = function(index, change) {
  const newQty = cartState[index].quantity + change;
  if (newQty <= 0) {
    window.deleteCartItem(index);
    return;
  }
  if (newQty > 10) {
    showToast("Maximum quantity is 10 units per couture piece.", "info");
    return;
  }

  cartState[index].quantity = newQty;
  saveCart();
  initCartPage();
};

window.applyPromoTag = function() {
  const field = document.getElementById("coupon-field");
  if (!field) return;

  const code = field.value.trim().toUpperCase();
  if (code === "AURAE10") {
    appliedCoupon = "AURAE10";
    localStorage.setItem("aurae_coupon", JSON.stringify(appliedCoupon));
    showToast("Couture promo code AURAE10 applied! 10% Saved.", "sparkles");
    initCartPage();
  } else {
    showToast("Invalid promo code. Try tag AURAE10", "alert-triangle");
  }
};

// -------------------------------------------------------------
// 5. CHECKOUT PAGE INITIALIZATION
// -------------------------------------------------------------
function initCheckoutPage() {
  const summaryBox = document.getElementById("checkout-summary-box");
  const billingCardNum = document.getElementById("billing-card-number-input");
  const billingCardName = document.getElementById("billing-card-name-input");
  const virtualCardDigits = document.getElementById("virtual-card-digits");
  const virtualCardNameLabel = document.getElementById("virtual-card-name-label");

  if (!summaryBox) return;

  if (cartState.length === 0) {
    summaryBox.innerHTML = `
      <div class="text-center py-8">
        <p class="text-stone-500 italic text-sm">Your couture bag is empty. Please shop first!</p>
        <a href="shop.html" class="text-xs text-amber-800 underline uppercase mt-4 block tracking-wider">Browse Shop</a>
      </div>
    `;
    return;
  }

  // Draw prices totals sum
  let subtotal = cartState.reduce((sum, item) => {
    const prod = PRODUCTS_DATA.find(p => p.id === item.productId);
    return sum + (prod ? prod.price * item.quantity : 0);
  }, 0);

  let tax = Math.round(subtotal * 0.08);
  let discount = appliedCoupon ? Math.round(subtotal * 0.10) : 0;
  let totalDue = subtotal + tax - discount;

  // Render items list inside summary checkout right side
  let listHtml = `<div class="space-y-4 mb-6">`;
  cartState.forEach(item => {
    const p = PRODUCTS_DATA.find(x => x.id === item.productId);
    if (!p) return;
    listHtml += `
      <div class="flex items-center gap-4 text-xs">
        <div class="aspect-[4/5] w-12 bg-stone-100 overflow-hidden flex-shrink-0">
          <img src="${p.image}" alt="${p.name}" class="w-full h-full object-cover" onerror="handleImageError(this)" loading="lazy" referrerpolicy="no-referrer">
        </div>
        <div class="flex-1">
          <p class="font-medium text-stone-900 uppercase leading-snug">${p.name}</p>
          <p class="text-[10px] text-stone-500 font-light mt-0.5 uppercase">Size: ${item.selectedSize} | Qty: ${item.quantity}</p>
        </div>
        <span class="font-mono text-stone-900 font-medium">$${(p.price * item.quantity).toLocaleString()}</span>
      </div>
    `;
  });
  listHtml += `</div>`;

  summaryBox.innerHTML = `
    <h3 class="font-serif-luxury text-xl sm:text-2xl tracking-wide uppercase text-[#1C1C1C] mb-6 pb-2 border-b border-stone-200">COUTURE ORDERS</h3>
    ${listHtml}
    
    <div class="space-y-3.5 text-xs font-light tracking-wider text-stone-500 mb-6 pb-4 border-b border-stone-200 border-dashed leading-normal">
      <div class="flex justify-between">
        <span>Cart Subtotal</span>
        <span class="font-mono text-stone-900">$${subtotal.toLocaleString()}</span>
      </div>
      <div class="flex justify-between">
        <span>Couture Priority Delivery</span>
        <span class="text-[#C5A880] uppercase tracking-wider font-semibold">Complimentary</span>
      </div>
      <div class="flex justify-between">
        <span>VAT / Tax (8%)</span>
        <span class="font-mono text-stone-900">$${tax.toLocaleString()}</span>
      </div>
      ${appliedCoupon ? `
        <div class="flex justify-between text-[#C5A880] font-medium">
          <span>Coupon Saved (10%)</span>
          <span class="font-mono">-$${discount.toLocaleString()}</span>
        </div>
      ` : ''}
    </div>

    <!-- GRAND FINAL TOTAL -->
    <div class="flex justify-between items-baseline mb-6">
      <span class="text-[11px] font-semibold tracking-widest uppercase text-stone-800">PAYMENT TOTAL</span>
      <span class="font-mono text-xl text-stone-900 font-bold">$${totalDue.toLocaleString()}</span>
    </div>

    <div class="bg-[#F4EFE6]/50 p-4 border border-[#DECABE]/30 rounded-none mb-6">
      <div class="flex gap-3 items-start">
        <i data-lucide="shield-check" class="w-5 h-5 text-stone-500 flex-shrink-0 mt-0.5"></i>
        <div class="text-[10px] tracking-wide text-stone-500 uppercase leading-relaxed font-light">
          <p class="text-stone-800 font-medium font-sans mb-1">AES 256-BIT BANK-GRADE ENCRYPTION SECURED</p>
          Your delicate bank connections are never stored. Covered by Allianz checkout protection policies.
        </div>
      </div>
    </div>
  `;

  // Sync visual card updates
  if (billingCardNum && virtualCardDigits) {
    billingCardNum.addEventListener("input", (e) => {
      let val = e.target.value.replace(/\s+/g, '');
      if (val.length > 16) val = val.substring(0, 16);
      
      // format with spaces
      let formatted = "";
      for (let i = 0; i < val.length; i++) {
        if (i > 0 && i % 4 === 0) formatted += " ";
        formatted += val[i];
      }
      e.target.value = formatted;

      // Update virtual digits card template
      const templateDigits = formatted || "•••• •••• •••• ••••";
      virtualCardDigits.textContent = templateDigits;
    });
  }

  if (billingCardName && virtualCardNameLabel) {
    billingCardName.addEventListener("input", (e) => {
      virtualCardNameLabel.textContent = e.target.value.toUpperCase() || "OWNER NAME";
    });
  }

  // Order Submission simulator
  const form = document.getElementById("checkout-address-payment-form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const emailVal = document.getElementById("shipping-email-field")?.value;
      const fNameVal = document.getElementById("shipping-fullname-field")?.value;

      if (!emailVal || !fNameVal) {
        showToast("Please fulfill required coordinates sheets", "alert-triangle");
        return;
      }

      // Simulate formal loading spinner
      const submitBtn = form.querySelector("button[type='submit']");
      const submitBtnText = submitBtn ? submitBtn.querySelector("span") : null;
      
      if (submitBtn) {
        submitBtn.disabled = true;
        if (submitBtnText) submitBtnText.textContent = "VERIFYING CRYPTOGRAPHY & BALANCES...";
      }

      setTimeout(() => {
        // Save simulated active orders data into local for tracker timeline checking
        const mockOrderNum = "AO-" + Math.floor(100000 + Math.random() * 900000);
        const orderSummaryObj = {
          orderNum: mockOrderNum,
          timestamp: "2026-05-22 19:45:14 UTC",
          customerName: fNameVal,
          customerEmail: emailVal,
          items: [...cartState],
          grandTotal: totalDue,
          shippingAddress: document.getElementById("shipping-address-field")?.value || "International HQ",
          status: "Order Received"
        };

        localStorage.setItem("aurae_active_order", JSON.stringify(orderSummaryObj));

        // Clear bag
        cartState = [];
        saveCart();
        localStorage.removeItem("aurae_coupon");
        appliedCoupon = null;

        showToast("PAYMENT AUTHORIZED! SECURING SHIPMENT AT ATELIER.", "shield");

        setTimeout(() => {
          window.location.href = "track-order.html";
        }, 1500);

      }, 2500);
    });
  }

  if (window.lucide) lucide.createIcons();
}

// -------------------------------------------------------------
// 6. TRACK ORDER PAGE INITIALIZATION
// -------------------------------------------------------------
function initTrackOrderPage() {
  const contentContainer = document.getElementById("active-tracker-box");
  const fallbackBox = document.getElementById("tracker-fallback-empty");

  if (!contentContainer) return;

  const currentOrder = JSON.parse(localStorage.getItem("aurae_active_order"));

  if (!currentOrder) {
    if (fallbackBox) fallbackBox.classList.remove("hidden");
    contentContainer.classList.add("hidden");
    return;
  }

  if (fallbackBox) fallbackBox.classList.add("hidden");
  contentContainer.classList.remove("hidden");

  // Calculate items list detail
  let trackingRows = "";
  currentOrder.items.forEach(item => {
    const prod = PRODUCTS_DATA.find(p => p.id === item.productId);
    if (!prod) return;
    trackingRows += `
      <div class="flex justify-between items-center text-xs text-stone-600 border-b border-stone-100 py-3 leading-snug">
        <span class="uppercase">${prod.name} (x${item.quantity})</span>
        <span class="font-mono text-stone-900">$${(prod.price * item.quantity).toLocaleString()}</span>
      </div>
    `;
  });

  contentContainer.innerHTML = `
    <!-- MAIN HEADING -->
    <div class="border-b border-stone-200 pb-6 mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
      <div>
        <span class="text-[9px] font-mono tracking-[0.25em] text-[#C5A880] uppercase block mb-1">Live Shipment Tracking</span>
        <h2 class="font-serif-luxury text-3xl text-stone-950 uppercase">ORDER ID: ${currentOrder.orderNum}</h2>
        <span class="text-[10px] text-stone-400 font-mono">AUTHORIZED AT: ${currentOrder.timestamp}</span>
      </div>
      <div>
        <span class="text-[10px] tracking-widest text-stone-500 uppercase block mb-1">VIP EXPEDITED ROUTING</span>
        <span class="bg-[#1C1C1C] text-white text-[10px] tracking-widest font-bold uppercase py-1 px-4">READY FOR COURIER PICKUP</span>
      </div>
    </div>

    <!-- TIMELINE MAP PROGRESS SECTIONS VISUAL CONTROLS -->
    <div class="mb-12 bg-white border border-[#DECABE]/30 p-8">
      <h3 class="text-xs font-semibold tracking-[0.2em] text-[#1C1C1C] uppercase mb-8">DELIVERY PROGRESS TRACK</h3>
      
      <div class="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
        <!-- Connecting line track inside desktop background -->
        <div class="hidden md:block absolute top-[15px] left-1/8 right-1/8 h-0.5 bg-stone-100 z-0">
          <div class="h-full bg-[#C5A880] w-1/3 transition-all duration-1000"></div>
        </div>

        <!-- Milestones list -->
        <div class="flex md:flex-col items-center gap-4 text-left md:text-center z-10 relative">
          <div class="w-8 h-8 rounded-full bg-[#1C1C1C] text-[#FAF7F2] font-mono text-xs flex items-center justify-center font-bold ring-4 ring-[#1C1C1C]/10 ring-offset-1">1</div>
          <div class="flex-1">
            <h4 class="text-[11px] font-semibold tracking-wider text-[#1C1C1C] uppercase mb-0.5">Order Received</h4>
            <p class="text-[9px] text-stone-500">Atelier validation complete</p>
          </div>
        </div>

        <div class="flex md:flex-col items-center gap-4 text-left md:text-center z-10 relative">
          <div class="w-8 h-8 rounded-full bg-[#C5A880] text-[#FAF7F2] font-mono text-xs flex items-center justify-center font-bold ring-4 ring-[#C5A880]/10 ring-offset-1">2</div>
          <div class="flex-1">
            <h4 class="text-[11px] font-semibold tracking-wider text-[#C5A880] uppercase mb-0.5">Custom Packaging</h4>
            <p class="text-[9px] text-[#C5A880]">Wooden crate crafting phase</p>
          </div>
        </div>

        <div class="flex md:flex-col items-center gap-4 text-left md:text-center z-10 block text-stone-400">
          <div class="w-8 h-8 rounded-full bg-stone-100 text-stone-400 font-mono text-xs flex items-center justify-center">3</div>
          <div class="flex-1">
            <h4 class="text-[11px] font-semibold tracking-wider uppercase mb-0.5">Customs Clearance</h4>
            <p class="text-[9px]">En-route departure customs</p>
          </div>
        </div>

        <div class="flex md:flex-col items-center gap-4 text-left md:text-center z-10 block text-stone-400">
          <div class="w-8 h-8 rounded-full bg-stone-100 text-stone-400 font-mono text-xs flex items-center justify-center">4</div>
          <div class="flex-1">
            <h4 class="text-[11px] font-semibold tracking-wider uppercase mb-0.5">Final Signature Delivery</h4>
            <p class="text-[9px]">Secured delivery verification</p>
          </div>
        </div>
      </div>
    </div>

    <!-- DETAILS PARCEL GRID -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-10">
      <div class="lg:col-span-7 bg-[#F4EFE6]/30 p-6 border border-[#DECABE]/25">
        <h3 class="font-serif-luxury text-lg tracking-widest text-[#1C1C1C] uppercase mb-4">MOCK SHIPMENT AUDITING</h3>
        <div class="space-y-4">
          <div class="text-xs">
            <span class="text-stone-400 uppercase tracking-widest font-mono text-[9px]">Consignee Client:</span>
            <p class="text-stone-800 uppercase font-medium mt-0.5">${currentOrder.customerName}</p>
          </div>
          <div class="text-xs">
            <span class="text-stone-400 uppercase tracking-widest font-mono text-[9px]">Destination Address Coordinates:</span>
            <p class="text-stone-800 uppercase font-medium mt-0.5">${currentOrder.shippingAddress}</p>
          </div>
          <div class="text-xs">
            <span class="text-stone-400 uppercase tracking-widest font-mono text-[9px]">Carrier Partner Assigned:</span>
            <p class="text-stone-800 uppercase font-medium mt-0.5">DHL EXPRESS priority AIR (Flight: DA-992)</p>
          </div>
        </div>
      </div>

      <div class="lg:col-span-5 flex flex-col justify-between">
        <div class="border border-stone-200 p-6 bg-white flex flex-col justify-start">
          <h3 class="text-xs font-semibold tracking-[0.2em] text-[#1C1C1C] uppercase mb-4">ITEMIZED INSIDE PARCEL</h3>
          ${trackingRows}
          <div class="flex justify-between items-baseline mt-5 pt-3 border-t border-stone-200">
            <span class="text-[10px] font-semibold tracking-widest text-[#1C1C1C] uppercase">CHARGES PAID OUT</span>
            <span class="font-mono text-sm text-stone-900 font-bold">$${currentOrder.grandTotal.toLocaleString()}</span>
          </div>
        </div>

        <!-- ACTIONS TO ABORT / TRIGGER BACK -->
        <div class="flex gap-4 mt-6">
          <button onclick="terminateOrderSimulator()" class="border border-red-200 text-red-700 hover:bg-red-50 hover:text-red-950 px-4 text-[10px] tracking-widest uppercase font-semibold h-11 transition-colors">ABORT COUTURE SHIPMENT</button>
          <a href="shop.html" class="flex-1 bg-[#1C1C1C] text-[#FAF7F2] hover:bg-black text-[10px] tracking-widest uppercase font-semibold h-11 flex items-center justify-center transition-colors">GO BACK SHOPPING</a>
        </div>
      </div>
    </div>
  `;

  if (window.lucide) lucide.createIcons();
}

window.terminateOrderSimulator = function() {
  if (confirm("Are you absolutely sure you want to cancel and refund your couture order?")) {
    localStorage.removeItem("aurae_active_order");
    showToast("COUTURE SHIPMENT TERMINATED successfully.", "alert-triangle");
    setTimeout(() => {
      window.location.reload();
    }, 1500);
  }
};

window.trackCustomId = function() {
  const idInput = document.getElementById("tracker-custom-id-input");
  if (idInput && idInput.value.trim() !== "") {
    // Generate a temporary fake order for tracking
    const orderNum = idInput.value.trim().toUpperCase();
    const orderSummaryObj = {
      orderNum: orderNum.startsWith("AO-") ? orderNum : "AO-" + orderNum,
      timestamp: "2026-05-22 UTC",
      customerName: loggedInUser ? loggedInUser.name : "CONCIERGE GUEST",
      customerEmail: loggedInUser ? loggedInUser.email : "guest@aurae.invalid",
      items: [
        { productId: 1, quantity: 1, selectedSize: "M" }
      ],
      grandTotal: 1850,
      shippingAddress: "Bespoke Boutique Collection",
      status: "Custom Packaging"
    };

    localStorage.setItem("aurae_active_order", JSON.stringify(orderSummaryObj));
    showToast("Couture order ID resolved!", "check-circle");
    setTimeout(() => {
      window.location.reload();
    }, 1000);
  } else {
    showToast("Please write a valid order ID tracking number first.", "info");
  }
};

// -------------------------------------------------------------
// 7. WISHLIST PAGE INITIALIZATION
// -------------------------------------------------------------
function initWishlistPage() {
  const grid = document.getElementById("wishlist-grid");
  const fallback = document.getElementById("wishlist-fallback-empty");

  if (!grid) return;

  if (wishlistState.length === 0) {
    if (fallback) fallback.classList.remove("hidden");
    grid.innerHTML = "";
    return;
  }

  if (fallback) fallback.classList.add("hidden");

  let html = "";
  wishlistState.forEach(id => {
    const p = PRODUCTS_DATA.find(x => x.id === id);
    if (!p) return;

    html += `
      <div class="group relative flex flex-col bg-[#FAF7F2] rounded-none overflow-hidden animate-fade-in-up">
        <!-- IMAGE BOX -->
        <div class="relative w-full aspect-[4/5] bg-stone-100 overflow-hidden hover-img-scale">
          <a href="product.html?id=${p.id}">
            <img src="${p.image}" alt="${p.name}" class="w-full h-full object-cover" onerror="handleImageError(this)" loading="lazy" referrerpolicy="no-referrer">
            <div class="overlay-fade absolute inset-0"></div>
          </a>
          
          <!-- DELETE BTN FROM SAVES -->
          <button onclick="deleteSpecsWish(${p.id}); initWishlistPage();" class="absolute top-4 right-4 bg-white/75 hover:bg-white p-2 text-red-500 rounded-full transition-all focus:outline-none" title="Remove">
            <i data-lucide="trash-2" class="w-4 h-4"></i>
          </button>
        </div>

        <div class="pt-5 pb-3 flex flex-col flex-grow">
          <span class="text-[9px] font-mono uppercase tracking-[0.2em] text-[#C5A880] mb-1.5">${p.category}</span>
          <h3 class="font-serif-luxury text-base sm:text-lg text-stone-900 leading-tight mb-2 uppercase">
            <a href="product.html?id=${p.id}">${p.name}</a>
          </h3>
          <div class="flex justify-between items-center mt-auto pt-2">
            <span class="font-mono text-[12px] text-stone-600 font-medium">$${p.price.toLocaleString()}</span>
            <button onclick="moveWishToBag(${p.id})" class="text-[10px] tracking-widest text-[#1C1C1C] hover:text-[#C5A880] uppercase font-semibold">ADD TO BAG</button>
          </div>
        </div>
      </div>
    `;
  });

  grid.innerHTML = html;
  if (window.lucide) lucide.createIcons();
}

window.moveWishToBag = function(id) {
  const p = PRODUCTS_DATA.find(x => x.id === id);
  if (!p) return;

  const size = p.sizes[0] || "M";
  const currentIdx = cartState.findIndex(x => x.productId === id && x.selectedSize === size);
  if (currentIdx > -1) {
    cartState[currentIdx].quantity += 1;
  } else {
    cartState.push({
      productId: id,
      quantity: 1,
      selectedSize: size
    });
  }

  // Remove from wish
  const wishIdx = wishlistState.indexOf(id);
  if (wishIdx > -1) wishlistState.splice(wishIdx, 1);

  saveCart();
  saveWishlist();
  showToast(`${p.name} relocated to couture bag!`, "shopping-bag");
  initWishlistPage();
  renderCartDrawerItems();
};

// -------------------------------------------------------------
// 8. LOGIN / REGISTER AUTH ONBOARDING INITIALIZATION
// -------------------------------------------------------------
function initAuthPage() {
  const loginForm = document.getElementById("club-login-form");
  const registerForm = document.getElementById("club-register-form");

  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("login-email")?.value;
      const pass = document.getElementById("login-pass")?.value;

      if (!email || !pass) {
        showToast("Credentials are required.", "alert-triangle");
        return;
      }

      // Simulate formal auth lookup
      loggedInUser = {
        name: email.split('@')[0].toUpperCase() + " CLUB MEMBER",
        email: email
      };

      localStorage.setItem("aurae_user", JSON.stringify(loggedInUser));
      showToast(`Welcome back, Royal ${loggedInUser.name}! Key secured.`, "sparkles");
      
      setTimeout(() => {
        window.location.href = "index.html";
      }, 1500);
    });
  }

  if (registerForm) {
    registerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const fullName = document.getElementById("reg-name")?.value;
      const email = document.getElementById("reg-email")?.value;
      const pass = document.getElementById("reg-pass")?.value;

      if (!fullName || !email || !pass) {
        showToast("Coordinates details must be fulfilled.", "alert-triangle");
        return;
      }

      loggedInUser = {
        name: fullName.toUpperCase(),
        email: email
      };

      localStorage.setItem("aurae_user", JSON.stringify(loggedInUser));
      showToast(`Atelier welcome verified! Key assigned.`, "check-circle");

      setTimeout(() => {
        window.location.href = "index.html";
      }, 1500);
    });
  }
}

// -------------------------------------------------------------
// 9. CONTACT BOUTIQUE INITIALIZATION
// -------------------------------------------------------------
function initContactPage() {
  const form = document.getElementById("boutique-contact-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const sub = form.querySelector("button[type='submit']");
    if (sub) {
      sub.disabled = true;
      sub.textContent = "DISPATCHING NOTES ENVELOPE...";
    }

    setTimeout(() => {
      showToast("Thank you. Concierge lead advisor notified. Relaying shortly.", "mail");
      form.reset();
      if (sub) {
        sub.disabled = false;
        sub.textContent = "SEND NOTES ENVELOPE";
      }
    }, 2000);
  });
}

// -------------------------------------------------------------
// HELPER EXPOSE STATE FOR CROSS CARD HOOK
// -------------------------------------------------------------
window.toggleWishButton = function(id) {
  const index = wishlistState.indexOf(id);
  if (index > -1) {
    wishlistState.splice(index, 1);
    showToast("Discarded item from Saved boutique list.", "heart");
  } else {
    wishlistState.push(id);
    showToast("Saved item to luxury wishlist.", "heart");
  }
  saveWishlist();

  // If we are currently inside the shop.html page, let's re-render products to update icon filling
  if (window.location.pathname.endsWith("shop.html")) {
    renderFilteredProducts();
  } else if (window.location.pathname.endsWith("wishlist.html")) {
    initWishlistPage();
  } else {
    // homepage update trigger fallback
    initHomePage();
  }
};

window.quickAddBag = function(id) {
  const product = PRODUCTS_DATA.find(x => x.id === id);
  if (!product) return;

  const size = product.sizes[0] || "M";

  const idx = cartState.findIndex(p => p.productId === id && p.selectedSize === size);
  if (idx > -1) {
    cartState[idx].quantity += 1;
  } else {
    cartState.push({
      productId: id,
      quantity: 1,
      selectedSize: size
    });
  }

  saveCart();
  showToast(`Added ${product.name} (Size: ${size}) to priority bag`, "shopping-bag");
  renderCartDrawerItems();
};
