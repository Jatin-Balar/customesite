/* ==========================================================================
   KIN — product data
   Swap the `img` fields for real product photography when you deploy.
   Images are seeded placeholders (picsum.photos) so the template always
   renders even before you have final assets.
   ========================================================================== */

const PRODUCTS = [
  // ---------- MEN ----------
  { id: "m01", cat: "men", type: "outerwear", name: "Harbor Wool Overcoat", price: 248, sale: null, colors: ["Charcoal", "Camel"], sizes: ["S","M","L","XL"], tag: "NEW", img: "https://picsum.photos/seed/kin-m01/700/900", img2: "https://picsum.photos/seed/kin-m01b/700/900", desc: "A double-faced wool overcoat cut for a clean, straight silhouette. Fully lined, horn-effect buttons, deep welt pockets." },
  { id: "m02", cat: "men", type: "tops", name: "Fielder Cotton Shirt", price: 78, sale: 58, colors: ["White", "Slate Blue"], sizes: ["S","M","L","XL"], tag: "SALE", img: "https://picsum.photos/seed/kin-m02/700/900", img2: "https://picsum.photos/seed/kin-m02b/700/900", desc: "Brushed cotton poplin with a soft point collar. Relaxed through the body, tapered sleeve." },
  { id: "m03", cat: "men", type: "bottoms", name: "Rivet Straight Denim", price: 118, sale: null, colors: ["Rinse Indigo", "Washed Black"], sizes: ["30","32","34","36"], tag: null, img: "https://picsum.photos/seed/kin-m03/700/900", img2: "https://picsum.photos/seed/kin-m03b/700/900", desc: "Mid-weight Japanese denim, straight leg, sits at the natural waist. Built to break in, not break down." },
  { id: "m04", cat: "men", type: "knitwear", name: "Alder Merino Crewneck", price: 96, sale: null, colors: ["Forest", "Oat", "Ink"], sizes: ["S","M","L","XL"], tag: "NEW", img: "https://picsum.photos/seed/kin-m04/700/900", img2: "https://picsum.photos/seed/kin-m04b/700/900", desc: "14-gauge merino, fully fashioned shoulders, ribbed hem and cuff. Machine washable." },
  { id: "m05", cat: "men", type: "outerwear", name: "Sawyer Canvas Chore Jacket", price: 168, sale: 134, colors: ["Olive", "Rust"], sizes: ["S","M","L","XL"], tag: "SALE", img: "https://picsum.photos/seed/kin-m05/700/900", img2: "https://picsum.photos/seed/kin-m05b/700/900", desc: "Heavyweight cotton canvas, garment-washed for softness. Four patch pockets, corozo buttons." },
  { id: "m06", cat: "men", type: "bottoms", name: "Dune Cotton Chino", price: 88, sale: null, colors: ["Stone", "Navy", "Black"], sizes: ["30","32","34","36"], tag: null, img: "https://picsum.photos/seed/kin-m06/700/900", img2: "https://picsum.photos/seed/kin-m06b/700/900", desc: "A tapered chino in brushed twill with just enough stretch for the everyday." },
  { id: "m07", cat: "men", type: "tops", name: "Marsh Linen Camp Shirt", price: 82, sale: null, colors: ["Sage", "White"], sizes: ["S","M","L","XL"], tag: "NEW", img: "https://picsum.photos/seed/kin-m07/700/900", img2: "https://picsum.photos/seed/kin-m07b/700/900", desc: "100% linen with a camp collar and boxy fit — built for warm days and low effort." },
  { id: "m08", cat: "men", type: "accessories", name: "Kestrel Leather Belt", price: 58, sale: null, colors: ["Cognac", "Black"], sizes: ["S","M","L"], tag: null, img: "https://picsum.photos/seed/kin-m08/700/900", img2: "https://picsum.photos/seed/kin-m08b/700/900", desc: "Full-grain leather with a solid brass buckle. Ages beautifully with wear." },

  // ---------- WOMEN ----------
  { id: "w01", cat: "women", type: "dresses", name: "Linden Wrap Midi Dress", price: 148, sale: null, colors: ["Terracotta", "Ink"], sizes: ["XS","S","M","L","XL"], tag: "NEW", img: "https://picsum.photos/seed/kin-w01/700/900", img2: "https://picsum.photos/seed/kin-w01b/700/900", desc: "Fluid crepe with a self-tie wrap waist and bias-cut skirt that moves with you." },
  { id: "w02", cat: "women", type: "knitwear", name: "Aster Ribbed Cardigan", price: 118, sale: 89, colors: ["Oat", "Forest"], sizes: ["XS","S","M","L"], tag: "SALE", img: "https://picsum.photos/seed/kin-w02/700/900", img2: "https://picsum.photos/seed/kin-w02b/700/900", desc: "A fine-rib cotton-cashmere blend cardigan with mother-of-pearl buttons." },
  { id: "w03", cat: "women", type: "tops", name: "Willow Silk Blouse", price: 128, sale: null, colors: ["Ivory", "Dusty Rose"], sizes: ["XS","S","M","L","XL"], tag: null, img: "https://picsum.photos/seed/kin-w03/700/900", img2: "https://picsum.photos/seed/kin-w03b/700/900", desc: "Washed silk with a relaxed drape and hidden button placket." },
  { id: "w04", cat: "women", type: "bottoms", name: "Cove Wide-Leg Trouser", price: 108, sale: null, colors: ["Black", "Camel"], sizes: ["XS","S","M","L","XL"], tag: "NEW", img: "https://picsum.photos/seed/kin-w04/700/900", img2: "https://picsum.photos/seed/kin-w04b/700/900", desc: "High-rise wide-leg trouser in a soft Italian wool blend. Fully lined." },
  { id: "w05", cat: "women", type: "outerwear", name: "Bramble Wool Blazer", price: 218, sale: 174, colors: ["Charcoal", "Ivory"], sizes: ["XS","S","M","L"], tag: "SALE", img: "https://picsum.photos/seed/kin-w05/700/900", img2: "https://picsum.photos/seed/kin-w05b/700/900", desc: "A softly tailored blazer with a single button and gently padded shoulder." },
  { id: "w06", cat: "women", type: "dresses", name: "Poppy Cotton Poplin Dress", price: 128, sale: null, colors: ["White", "Wild Berry"], sizes: ["XS","S","M","L","XL"], tag: null, img: "https://picsum.photos/seed/kin-w06/700/900", img2: "https://picsum.photos/seed/kin-w06b/700/900", desc: "Crisp poplin shirt dress with a self-belt and dropped shoulder seam." },
  { id: "w07", cat: "women", type: "tops", name: "Reed Merino Turtleneck", price: 88, sale: null, colors: ["Forest", "Black", "Oat"], sizes: ["XS","S","M","L","XL"], tag: "NEW", img: "https://picsum.photos/seed/kin-w07/700/900", img2: "https://picsum.photos/seed/kin-w07b/700/900", desc: "Featherweight merino, close but not clingy, with a fold-over neck." },
  { id: "w08", cat: "women", type: "accessories", name: "Marlow Leather Tote", price: 168, sale: null, colors: ["Cognac", "Black"], sizes: ["One Size"], tag: null, img: "https://picsum.photos/seed/kin-w08/700/900", img2: "https://picsum.photos/seed/kin-w08b/700/900", desc: "Structured leather tote with an interior zip pocket and detachable strap." },

  // ---------- KIDS ----------
  { id: "k01", cat: "kids", type: "tops", name: "Pebble Organic Tee 2-Pack", price: 38, sale: null, colors: ["Sky/Oat", "Sage/White"], sizes: ["2Y","4Y","6Y","8Y"], tag: "NEW", img: "https://picsum.photos/seed/kin-k01/700/900", img2: "https://picsum.photos/seed/kin-k01b/700/900", desc: "Two organic cotton tees, pre-shrunk and garment-soft, built for daily wear and washing." },
  { id: "k02", cat: "kids", type: "outerwear", name: "Acorn Puffer Jacket", price: 98, sale: 78, colors: ["Mustard", "Navy"], sizes: ["2Y","4Y","6Y","8Y","10Y"], tag: "SALE", img: "https://picsum.photos/seed/kin-k02/700/900", img2: "https://picsum.photos/seed/kin-k02b/700/900", desc: "Lightweight recycled-fill puffer with a storm flap and adjustable hood." },
  { id: "k03", cat: "kids", type: "bottoms", name: "Rambler Jogger Pant", price: 46, sale: null, colors: ["Heather Grey", "Forest"], sizes: ["2Y","4Y","6Y","8Y"], tag: null, img: "https://picsum.photos/seed/kin-k03/700/900", img2: "https://picsum.photos/seed/kin-k03b/700/900", desc: "Brushed-back fleece joggers with an adjustable waist for room to grow." },
  { id: "k04", cat: "kids", type: "dresses", name: "Clover Corduroy Pinafore", price: 58, sale: null, colors: ["Rust", "Denim Blue"], sizes: ["2Y","4Y","6Y","8Y"], tag: "NEW", img: "https://picsum.photos/seed/kin-k04/700/900", img2: "https://picsum.photos/seed/kin-k04b/700/900", desc: "Fine-wale corduroy pinafore with adjustable straps and roomy front pocket." },
  { id: "k05", cat: "kids", type: "knitwear", name: "Sprout Knit Cardigan", price: 52, sale: 42, colors: ["Oat", "Dusty Rose"], sizes: ["2Y","4Y","6Y","8Y"], tag: "SALE", img: "https://picsum.photos/seed/kin-k05/700/900", img2: "https://picsum.photos/seed/kin-k05b/700/900", desc: "Soft cotton-blend knit cardigan with wooden buttons, easy over any tee." },
  { id: "k06", cat: "kids", type: "tops", name: "Meadow Long-Sleeve Henley", price: 34, sale: null, colors: ["Sage", "Sky"], sizes: ["2Y","4Y","6Y","8Y","10Y"], tag: null, img: "https://picsum.photos/seed/kin-k06/700/900", img2: "https://picsum.photos/seed/kin-k06b/700/900", desc: "Soft waffle-knit henley with reinforced knee-friendly stitching at the cuffs." },

  // ---------- SITE-WIDE PROMO ----------
];

const NEW_ARRIVAL_IDS = PRODUCTS.filter(p => p.tag === "NEW").map(p => p.id);
const BESTSELLER_IDS = ["m02","w01","m04","w05","k02","w07","m05","k04"];
const SALE_IDS = PRODUCTS.filter(p => p.sale).map(p => p.id);

function findProduct(id) {
  return PRODUCTS.find(p => p.id === id);
}

function formatPrice(n) {
  return "$" + n.toFixed(2);
}
