export const categories = [
  // ТУТ ЗМІНЕНО ШЛЯХИ. Збережіть ваші 4 фото під цими назвами у папці public/images/
  { slug: "hoodies", label: "Hoodies", img: "/images/cat-hoodies.jpg" },
  { slug: "tops", label: "Tops", img: "/images/cat-tops.jpg" },
  { slug: "shoes", label: "Shoes", img: "/images/cat-shoes.jpg" },
  { slug: "accessories", label: "Accessories", img: "/images/cat-accessories.jpg" },
];

function makeSizes(labels, outOf = []) {
  return labels.map((label) => ({ label, inStock: !outOf.includes(label) }));
}

const clothesSizes = ["XS", "S", "M", "L", "XL"];
const shoeSizes = ["36", "37", "38", "39", "40"];
const accessorySizes = ["S", "M", "L"];

export const products = [
  // 1. Cargo Hoodie
  { 
    id: "cargo-hoodie-1", category: "hoodies", name: "Cargo Hoodie", price: 199, img: "/images/kat1.jpg", 
    images: ["/images/kat1.jpg", "/images/dod1.jpg", "/images/dod2.jpg", "/images/dod3.jpg", "/images/dod4.jpg", "/images/dod5.jpg"],
    sizes: makeSizes(clothesSizes, ["M"]),
    shortDescription: "Heavy zip-up hoodie in black fleece and washed denim patchwork. Oversized, slightly cropped fit.",
    description: "Heavy zip-up hoodie built from black fleece and washed denim patchwork. Oversized cargo pockets on the front and sleeves, metal eyelets on the hood, raw edges and hand-drawn white graphics running down the arms. Every seam is deliberately rough, so the piece looks worn-in from day one. Layer it over anything or wear it alone.",
    details: "Fit: oversized, slightly cropped\nMaterial: 80% cotton, 20% polyester, washed denim panels\nClosure: metal zipper\nPockets: 2 front denim pockets, 2 cargo pockets on the sleeves"
  },
  // 2. Sweater Fur Hoodie
  { 
    id: "cargo-hoodie-2", category: "hoodies", name: "Sweater Fur Hoodie", price: 129, img: "/images/kat2.jpg", 
    images: ["/images/kat2.jpg", "/images/dod6.jpg", "/images/dod7.jpg", "/images/dod8.jpg", "/images/dod9.jpg", "/images/dod10.jpg"],
    sizes: makeSizes(clothesSizes),
    shortDescription: "Heavy zip-up hoodie in black fleece with faux fur hood trim, gothic graphic print, and lace-up sleeve stripes. Oversized, cropped fit with extended ribbed cuffs.",
    description: "Heavyweight black zip-up hoodie featuring a plush grey faux-fur trimmed hood and bold gothic white graphics across the back and sleeves. Designed with white contrast piping, laced-up detailing along the arms, and wide ribbed knit cuffs and hem for a structured, vintage-inspired silhouette.",
    details: "Fit: oversized, slightly cropped\nMaterial: 80% cotton, 20% polyester, faux-fur hood trim\nClosure: metal zipper\nFeatures: wide ribbed cuffs and waistband, lace-up sleeve accents"
  },
  // 3. Patch Hoodie
  { 
    id: "cargo-hoodie-3", category: "hoodies", name: "Patch Hoodie", price: 179, img: "/images/kat3.jpg", 
    images: ["/images/kat3.jpg", "/images/dod11.jpg", "/images/dod12.jpg", "/images/dod13.jpg", "/images/dod14.jpg", "/images/dod15.jpg"],
    sizes: makeSizes(clothesSizes, ["S", "XL"]),
    shortDescription: "Heavy zip-up hoodie in two-tone pink fleece with gothic graphic patchwork, raw-edge star appliqués, and metal grommet detailing along the hood and cuffs. Oversized, boxy fit.",
    description: "Pink zip-up hoodie featuring dark gothic graphics across the front and sleeves, lace-up detailing down the hood, and stitched star patches on the sleeves with metal grommets. Built with a relaxed fit and ribbed cuffs and hem.",
    details: "Fit: oversized, slightly cropped\nMaterial: cotton-polyester blend\nClosure: full zip front\nFeatures: lace-up hood, star patches, metal eyelets, ribbed trim"
  },
  // 4. Pentagram Hoodie
  { 
    id: "cargo-hoodie-4", category: "hoodies", name: "Pentagram Hoodie", price: 139, img: "/images/kat4.jpg", 
    images: ["/images/kat4.jpg", "/images/dod16.jpg", "/images/dod17.jpg", "/images/dod18.jpg", "/images/dod19.jpg", "/images/dod20.jpg"],
    sizes: makeSizes(clothesSizes),
    shortDescription: "Heavy zip-up hoodie in black fleece with a lilac gothic chest graphic, sleeve line-art prints, a raw-edge pink cross appliqué on the hood, and washed denim cargo side pockets. Oversized, cropped fit with zippered extended ribbed cuffs.",
    description: "Black zip-up hoodie featuring a white cross patch on the hood, gothic barbed-wire graphic print on the chest, and pentagram graphics along the sleeves. Designed with washed grey panel accents, long ribbed cuffs with zippers, and front welt pockets.",
    details: "Fit: oversized, slightly cropped\nMaterial: cotton-polyester blend with washed panel accents\nClosure: full zip front with zippered cuffs\nFeatures: cross hood patch, gothic chest and sleeve graphics, ribbed cuffs"
  },

  // 5. Ritual Tee
  { 
    id: "top-veil-1", category: "tops", name: "Ritual Tee", price: 69, img: "/images/kat5.jpg", 
    images: ["/images/kat5.jpg", "/images/dod21.jpg", "/images/dod22.jpg", "/images/dod23.jpg", "/images/dod24.jpg", "/images/dod25.jpg"],
    sizes: makeSizes(clothesSizes),
    shortDescription: "Washed black V-neck t-shirt in heavyweight cotton featuring a monochrome gothic angel and cross graphic print. Relaxed, vintage fit.",
    description: "Washed black graphic tee featuring a distressed gothic front print with winged figures, a cross motif, and sharp dark ornamentation. Finished with a V-neck collar and a worn vintage wash.",
    details: "Fit: relaxed, boxy\nMaterial: 100% cotton jersey\nNeckline: V-neck\nFeatures: distressed front graphic print, vintage wash finish"
  },
  // 6. Noir Tee
  { 
    id: "top-veil-2", category: "tops", name: "Noir Tee", price: 79, img: "/images/kat6.jpg", 
    images: ["/images/kat6.jpg", "/images/dod26.jpg", "/images/dod27.jpg", "/images/dod28.jpg", "/images/dod29.jpg", "/images/dod30.jpg"],
    sizes: makeSizes(clothesSizes, ["L"]),
    shortDescription: "Washed black crewneck t-shirt in heavyweight cotton featuring a distressed, grommet-studded collar, layered raw-edge chest patches with lilac gothic lettering, and a monochrome portrait graphic print. Relaxed, vintage fit.",
    description: "Washed black graphic tee featuring a dark patchwork front panel with gothic blackletter text (\"Mutiilation / Cursed nations Sacred tombs\"), high-contrast monochrome artwork, cross motifs, and distressed collar detailing.",
    details: "Fit: relaxed, boxy\nMaterial: 100% cotton jersey with patchwork panel accent\nNeckline: crew neck with distressed detailing\nFeatures: stitched chest patch, monochrome gothic graphics, vintage wash finish"
  },
  // 7. Spiked Tee
  { 
    id: "top-veil-3", category: "tops", name: "Spiked Tee", price: 99, img: "/images/kat7.jpg", 
    images: ["/images/kat7.jpg", "/images/dod31.jpg", "/images/dod32.jpg", "/images/dod33.jpg", "/images/dod34.jpg", "/images/dod35.jpg"],
    sizes: makeSizes(clothesSizes),
    shortDescription: "Washed black crewneck t-shirt in heavyweight cotton featuring a spike-studded collar, gothic metal lettering, a monochrome corpse-paint portrait graphic, and a small stitched logo chest patch. Relaxed, vintage fit.",
    description: "Washed black graphic tee featuring a high-contrast monochrome front print with gothic blackletter lettering and corpsepaint imagery, paired with a small stitched patch on the chest and distressed collar detailing. Finished with a worn vintage wash.",
    details: "Fit: relaxed, boxy\nMaterial: 100% cotton jersey\nNeckline: crew neck with distressed detailing\nFeatures: monochrome gothic print, stitched chest patch, vintage wash finish"
  },
  // 8. Top "Veil"
  { 
    id: "top-veil-4", category: "tops", name: "Top \"Veil\"", price: 79, img: "/images/kat8.jpg", 
    images: ["/images/kat8.jpg", "/images/dod36.jpg", "/images/dod37.jpg", "/images/dod38.jpg", "/images/dod39.jpg", "/images/dod40.jpg"],
    sizes: makeSizes(clothesSizes, ["XS", "M", "XL"]),
    shortDescription: "Corset-style camisole top in black stretch cotton featuring delicate lace trim, a front drawstring bow, adjustable spaghetti straps, and a full hook-and-eye closure. Fitted, structured silhouette.",
    description: "Black corset-style camisole top featuring delicate lace trim along the bust and underbust ruffle, a front tie bow detail, and a central hook-and-eye closure. Designed with adjustable spaghetti straps and structured seaming for a fitted silhouette.",
    details: "Fit: fitted, corset-style silhouette\nMaterial: cotton-elastane blend with lace trim\nClosure: front hook-and-eye closure\nFeatures: adjustable straps, lace ruffle trim, front tie bow"
  },

  // 9. Gaiters "Restraint"
  { 
    id: "ashes-shoes-1", category: "accessories", name: "Gaiters \"Restraint\"", price: 299, img: "/images/kat9.jpg", 
    images: ["/images/kat9.jpg", "/images/dod41.jpg", "/images/dod42.jpg", "/images/dod43.jpg", "/images/dod44.jpg", "/images/dod45.jpg"],
    sizes: makeSizes(accessorySizes),
    shortDescription: "Lace-up leg warmers in black heavy cotton featuring frayed raw-edge trim, metal grommets, and wrap-around tie cords at the top. Flared, adjustable fit.",
    description: "Heavyweight black canvas leg warmers featuring full lace-up front panels with silver metal eyelets, an adjustable drawstring tie at the upper cuff, and raw frayed edges. Designed with a flared silhouette for a structured, distressed streetwear look.",
    details: "Fit: flared, adjustable fit\nMaterial: 100% cotton canvas\nClosure: lace-up front with top tie closure\nFeatures: metal grommets, raw frayed trim, belted upper loops"
  },
  // 10. "Silent Hill" Scarf
  { 
    id: "ashes-shoes-2", category: "accessories", name: "\"Silent Hill\" Scarf", price: 239, img: "/images/kat10.jpg", 
    images: ["/images/kat10.jpg", "/images/dod46.jpg", "/images/dod47.jpg", "/images/dod48.jpg", "/images/dod49.jpg", "/images/dod50.jpg"],
    sizes: makeSizes(accessorySizes, ["S"]),
    shortDescription: "Jacquard knit scarf in monochrome black and white featuring distressed \"Silent Hill\" typography, high-contrast grunge collage graphics, and black fringed ends. Oversized, heavyweight knit construction.",
    description: "Heavyweight jacquard knit scarf featuring high-contrast monochrome artwork, distressed typography, and \"Silent Hill\" lettering across the body, finished with black fringed ends.",
    details: "Fit: long, oversized drape\nMaterial: 100% acrylic jacquard knit\nFeatures: double-sided monochrome graphic weave, fringed ends"
  },
  // 11. "Ryuk" Belt
  { 
    id: "ashes-shoes-3", category: "accessories", name: "\"Ryuk\" Belt", price: 289, img: "/images/kat11.jpg", 
    images: ["/images/kat11.jpg", "/images/dod51.jpg", "/images/dod52.jpg", "/images/dod53.jpg", "/images/dod54.jpg", "/images/dod55.jpg"],
    sizes: makeSizes(accessorySizes),
    shortDescription: "Statement belt in black embossed leather featuring jagged distressed edges, subtle star-shaped metal accents, and a sculpted silver-tone Ryuk head buckle with a dangling heart charm. Heavyweight, adjustable construction.",
    description: "Heavyweight black leather belt featuring an intricately sculpted antiqued silver-tone Ryuk head buckle with a dangling heart earring. Crafted with jagged, distressed edges, subtle star-like surface distressing along the strap, and an embossed leather keeper loop.",
    details: "Fit: adjustable standard waist sizing\nMaterial: 100% genuine leather strap, zinc alloy buckle\nClosure: stud-hook buckle fastening\nFeatures: sculpted 3D Ryuk buckle, jagged distressed edges, embossed keeper loop"
  },

  // 12. Boxer Shoes
  { 
    id: "gaiters-restraint-1", category: "shoes", name: "Boxer Shoes", price: 99, img: "/images/kat12.jpg", 
    images: ["/images/kat12.jpg", "/images/dod56.jpg", "/images/dod57.jpg", "/images/dod58.jpg", "/images/dod59.jpg", "/images/dod60.jpg"],
    sizes: makeSizes(shoeSizes),
    shortDescription: "Chunky platform ankle boots in matte black leather featuring a multi-strap cage upper, metal loop hardware, wrap-around cord lacing, and a sculpted lug sole. Elevated, statement silhouette.",
    description: "Chunky black platform ankle boots constructed from matte faux leather and textured mesh panels, featuring a wide front shroud with raised geometric accents and dual quick-release side buckle straps. Finished with a sculpted, grooved wedge sole and heavy welt stitching.",
    details: "Fit: true to size, high-top ankle silhouette\nMaterial: synthetic leather, breathable textured mesh, rubber wedge sole\nClosure: dual quick-release buckle straps\nFeatures: sculpted platform wedge, wide front shroud, contrast welt stitching"
  },
  // 13. Ashes Shoes
  { 
    id: "gaiters-restraint-2", category: "shoes", name: "Ashes Shoes", price: 149, img: "/images/kat13.jpg", 
    images: ["/images/kat13.jpg", "/images/dod61.jpg", "/images/dod62.jpg", "/images/dod63.jpg", "/images/dod64.jpg", "/images/dod65.jpg"],
    sizes: makeSizes(shoeSizes, ["38"]),
    shortDescription: "Chunky platform sneakers in black leather featuring silver-tone metallic lace clasps, cord lacing, and a heavy lugged platform sole with metal hardware accents. Bold, statement silhouette.",
    description: "Chunky black leather platform sneakers featuring three sculptural silver-tone metal lace clasps across the padded tongue, D-ring eyelets, and a heavy lugged rubber sole reinforced with metallic toe, side, and heel guards.",
    details: "Fit: true to size, low-top chunky silhouette\nMaterial: genuine leather upper, heavy-duty rubber platform sole, alloy hardware\nClosure: lace-up front with metal clasps\nFeatures: metallic sole guards, D-ring lacing system, padded tongue and collar"
  },
  // 14. Stomp Shoes
  { 
    id: "gaiters-restraint-3", category: "shoes", name: "Stomp Shoes", price: 129, img: "/images/kat14.jpg", 
    images: ["/images/kat14.jpg", "/images/dod66.jpg", "/images/dod67.jpg", "/images/dod68.jpg", "/images/dod69.jpg", "/images/dod70.jpg"],
    sizes: makeSizes(shoeSizes, ["37", "39", "40"]),
    shortDescription: "Chunky platform wedge sneakers in glossy white leather featuring tonal side stripes, cord lacing with a dark metal lace charm, scalloped welt trim, and a high sculpted lug sole. Elevated, retro-futuristic silhouette.",
    description: "Glossy white patent-finish platform sneakers featuring four tonal side stripes, a lace-up front with a metallic bottom lace charm, and a high sculpted wedge sole with grooved heel detailing and contrast welt stitching.",
    details: "Fit: true to size, low-top platform silhouette\nMaterial: glossy synthetic patent upper, rubber wedge sole\nClosure: lace-up front with metal eyelets\nFeatures: sculpted grooved wedge platform, tonal side stripes, metal lace charm"
  },
];

// Масиви ID товарів для кожної клітинки лукбука
export const lookbookLinks = {
  // Клітинка 1 та 2 (перша колонка, верхнє та нижнє фото) -> Patch Hoodie, Top "Veil", Boxer Shoes
  look1: ["cargo-hoodie-3", "top-veil-4", "gaiters-restraint-1"], 
  look2: ["cargo-hoodie-3", "top-veil-4", "gaiters-restraint-1"],
  
  // Клітинка 3 (перша колонка, середнє фото) -> Patch Hoodie, Top "Veil"
  look3: ["cargo-hoodie-3", "top-veil-4"],
  
  // Клітинка 4 (третя колонка, верхнє фото) -> Pentagram Hoodie, Gaiters "Restraint", Ashes Shoes
  look5: ["cargo-hoodie-4", "ashes-shoes-1", "gaiters-restraint-2"],
  
  // Клітинка 5 (друга колонка, верхнє фото) -> Pentagram Hoodie
  look4: ["cargo-hoodie-1", "gaiters-restraint-3"],
  
  // Клітинка 6 (друга колонка, середнє фото) -> Gaiters "Restraint", Ashes Shoes
  look6: ["gaiters-restraint-3"],
  
  // Клітинка 7 (третя колонка, нижнє фото) -> Stomp Shoes, Cargo Hoodie
  look7: ["cargo-hoodie-4"],
  
  // Клітинка 8 (друга колонка, нижнє фото) -> нічого (порожньо, або можна додати щось)
  look8: ["gaiters-restraint-2", "ashes-shoes-1"],
};