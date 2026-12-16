import { BASE } from '../config'
// =====================================================================
//  DEDA Perfume — بيانات البرفانات
//  عشان تحط الأسعار: غيّر price: null لرقم، مثلًا price: 450
//  أي حجم سعره null هيظهر عليه "السعر قريبًا" وزرار الطلب هيبقى استفسار.
//  الصور موجودة في public/images — تقدر تبدّل أي صورة باسم ملف تاني.
//  النوتس دي مبدئية، عدّلها براحتك.
// =====================================================================

export const SIZES = [
  { ml: 50, price: 300 },
  { ml: 100, price: 500 },
]

// المجموعات (Collections)
export const COLLECTIONS = [
  { id: 'for-her', name: { en: 'For Her', ar: 'للهوانم' }, image: BASE + 'images/elegant-girl.webp', tagline: { en: 'Soft, sweet & unforgettable', ar: 'ناعمة، حلوة، ومتتنسيش' } },
  { id: 'for-him', name: { en: 'For Him', ar: 'للرجالة' }, image: BASE + 'images/black-lexus.webp', tagline: { en: 'Bold presence, lasting trail', ar: 'هيبة وثبات وفوحان' } },
  { id: 'ready-to-glow', name: { en: 'Ready to Glow', ar: 'الكوليكشن الجديد' }, image: BASE + 'images/signature.webp', tagline: { en: 'Our newest collection', ar: 'أحدث روايحنا' } },
  { id: 'inspired', name: { en: 'Inspired Icons', ar: 'مستوحاة من العالمية' }, image: BASE + 'images/inspired-collection.webp', tagline: { en: 'Inspired by the scents you love', ar: 'مستوحاة من الروايح اللي بتحبها' } },
  { id: 'oud', name: { en: 'Oud & Oriental', ar: 'عود وشرقي' }, image: BASE + 'images/bottle-classic.webp', tagline: { en: 'Warm, deep & luxurious', ar: 'دافي وعميق وفخم' } },
]

// أنواع الروايح (Categories)
export const FAMILIES = [
  { id: 'sweet', name: { en: 'Sweet & Gourmand', ar: 'حلوة (جورماند)' }, icon: '🍬' },
  { id: 'floral', name: { en: 'Floral', ar: 'ورود وزهور' }, icon: '🌸' },
  { id: 'fruity', name: { en: 'Fruity', ar: 'فواكه' }, icon: '🍓' },
  { id: 'oriental', name: { en: 'Oud & Amber', ar: 'شرقي وعود' }, icon: '🪵' },
  { id: 'fresh', name: { en: 'Fresh & Aquatic', ar: 'منعشة' }, icon: '🌊' },
  { id: 'woody', name: { en: 'Woody', ar: 'خشبية' }, icon: '🌲' },
]

const p = (o) => ({ sizes: SIZES.map((s) => ({ ...s })), badges: [], collections: [], ...o })

export const PRODUCTS = [
  // ------------------------- FOR HER -------------------------
  p({
    id: 'coconut', name: 'Coconut Passion', inspiredBy: "Coconut Passion — Victoria's Secret",
    gender: 'her', family: 'sweet', image: BASE + 'images/products/coconut.webp', gallery: [BASE + 'images/coconut-bottle.webp', BASE + 'images/coconut-poster.webp'],
    notes: { top: ['Juicy Fruits', 'Coconut Milk'], heart: ['Coconut', 'Frangipani'], base: ['Warm Vanilla', 'Musk'] },
    tagline: { en: 'Escape to paradise — coconut, juicy fruits & warm vanilla.', ar: 'هروب للجنة… جوز هند وفواكه وفانيليا دافية، لأيام الشمس والليالي الدهبي.' },
    badges: ['best'], collections: ['for-her', 'ready-to-glow'],
  }),
  p({
    id: 'candy-love', name: 'Candy Love', gender: 'her', family: 'sweet', image: BASE + 'images/products/candy-love.webp',
    notes: { top: ['Strawberry', 'Candy'], heart: ['Praline', 'Pink Flowers'], base: ['Vanilla', 'Musk'] },
    tagline: { en: 'Playful, sugary and irresistible.', ar: 'ريحة حلوة ودلّوعة، زي الكاندي.' },
    badges: ['best'], collections: ['for-her', 'ready-to-glow'],
  }),
  p({
    id: 'oud-bouquet', name: 'Oud Bouquet', gender: 'her', family: 'oriental', image: BASE + 'images/products/oud-bouquet.webp',
    notes: { top: ['Saffron', 'Rose'], heart: ['Oud', 'Bouquet of Flowers'], base: ['Amber', 'Musk'] },
    tagline: { en: 'A bouquet of roses wrapped in precious oud.', ar: 'بوكيه ورد ملفوف في عود فاخر.' },
    badges: ['best'], collections: ['for-her', 'ready-to-glow', 'oud'],
  }),
  p({
    id: 'khamra', name: 'Khamra', inspiredBy: 'Khamrah — Lattafa', gender: 'her', family: 'oriental', image: BASE + 'images/products/khamra.webp',
    notes: { top: ['Cinnamon', 'Bergamot'], heart: ['Dates', 'Praline'], base: ['Tonka', 'Vanilla', 'Oud'] },
    tagline: { en: 'Warm spices, dates and praline — pure addiction.', ar: 'قرفة وتمر وبرالين… ريحة تدمن عليها.' },
    badges: ['best'], collections: ['for-her', 'oud'],
  }),
  p({
    id: 'crazy-love', name: 'Crazy Love', gender: 'her', family: 'sweet', image: BASE + 'images/products/crazy-love.webp',
    notes: { top: ['Red Berries', 'Pink Pepper'], heart: ['Rose', 'Jasmine'], base: ['Vanilla', 'Caramel'] },
    tagline: { en: 'Fall in love with every spray.', ar: 'هتحبيها من أول رشة.' },
    collections: ['for-her', 'ready-to-glow'],
  }),
  p({
    id: 'burberry-her', name: 'Burberry Her', inspiredBy: 'Burberry Her — Burberry', gender: 'her', family: 'fruity', image: BASE + 'images/products/burberry-her.webp',
    notes: { top: ['Strawberry', 'Raspberry', 'Blackberry'], heart: ['Jasmine', 'Violet'], base: ['Musk', 'Vanilla'] },
    tagline: { en: 'A burst of red berries with a soft musky trail.', ar: 'فواكه حمرا وريحة مسك ناعمة.' },
    collections: ['for-her', 'ready-to-glow', 'inspired'],
  }),
  p({
    id: 'black-opium', name: 'Black Opium', inspiredBy: 'Black Opium — YSL', gender: 'her', family: 'sweet', image: BASE + 'images/products/black-opium.webp',
    notes: { top: ['Pear', 'Pink Pepper'], heart: ['Coffee', 'Jasmine'], base: ['Vanilla', 'Patchouli'] },
    tagline: { en: 'Coffee, vanilla and white flowers — the night scent.', ar: 'قهوة وفانيليا وورد أبيض… ريحة السهرة.' },
    badges: ['best'], collections: ['for-her', 'ready-to-glow', 'inspired'],
  }),
  p({
    id: 'caramel', name: 'Caramel', gender: 'her', family: 'sweet', image: BASE + 'images/products/caramel.webp',
    notes: { top: ['Caramel', 'Milk'], heart: ['Praline', 'Almond'], base: ['Vanilla', 'Tonka'] },
    tagline: { en: 'Golden caramel melting on warm skin.', ar: 'كراميل دهبي بيدوب على البشرة.' },
    collections: ['for-her', 'ready-to-glow'],
  }),
  p({
    id: 'wesal', name: 'Wesal', gender: 'her', family: 'floral', image: BASE + 'images/products/wesal.webp',
    notes: { top: ['White Flowers', 'Bergamot'], heart: ['Jasmine', 'Gardenia'], base: ['White Musk', 'Amber'] },
    tagline: { en: 'Soft white flowers with an elegant oriental touch.', ar: 'ورد أبيض ناعم بلمسة شرقية راقية.' },
    collections: ['for-her', 'ready-to-glow'],
  }),
  p({
    id: 'money-sparkle', name: 'Money Sparkle', gender: 'her', family: 'fruity', image: BASE + 'images/products/money-sparkle.webp',
    notes: { top: ['Pear', 'Mandarin'], heart: ['Peony', 'Freesia'], base: ['Musk', 'Sugar'] },
    tagline: { en: 'Bright, sparkling and full of confidence.', ar: 'ريحة لامعة ومليانة ثقة.' },
    collections: ['for-her', 'ready-to-glow'],
  }),
  p({
    id: 'narciso', name: 'Narciso Poudrée', inspiredBy: 'Narciso Poudrée — Narciso Rodriguez', gender: 'her', family: 'floral', image: BASE + 'images/products/narciso.webp',
    notes: { top: ['Rose', 'Peach'], heart: ['Musk'], base: ['Amber', 'Patchouli'] },
    tagline: { en: 'Clean, sensual musk — your skin but better.', ar: 'مسك نضيف وأنثوي، زي ريحة بشرتك بس أحلى.' },
    collections: ['for-her', 'ready-to-glow', 'inspired'],
  }),
  p({
    id: 'la-vie-est-belle', name: 'La Vie Est Belle', inspiredBy: 'La Vie Est Belle — Lancôme', gender: 'her', family: 'sweet', image: BASE + 'images/products/la-vie-est-belle.webp',
    notes: { top: ['Pear', 'Blackcurrant'], heart: ['Iris', 'Jasmine'], base: ['Praline', 'Vanilla', 'Patchouli'] },
    tagline: { en: 'Iris and praline — a sweet declaration of happiness.', ar: 'إيريس وبرالين… ريحة السعادة.' },
    badges: ['best'], collections: ['for-her', 'ready-to-glow', 'inspired'],
  }),
  p({
    id: 'burberry-body', name: 'Burberry Body', inspiredBy: 'Body — Burberry', gender: 'her', family: 'floral', image: BASE + 'images/products/burberry-body.webp',
    notes: { top: ['Peach', 'Green Notes'], heart: ['Rose', 'Freesia'], base: ['Sandalwood', 'Cashmere', 'Vanilla'] },
    tagline: { en: 'Soft peach and rose wrapped in cashmere.', ar: 'خوخ وورد ملفوفين في كشمير.' },
    collections: ['for-her', 'ready-to-glow', 'inspired'],
  }),
  p({
    id: 'very-sexy-now', name: 'Very Sexy Now', inspiredBy: "Very Sexy Now — Victoria's Secret", gender: 'her', family: 'fruity', image: BASE + 'images/products/very-sexy-now.webp',
    notes: { top: ['Pineapple', 'Coconut'], heart: ['Peach', 'White Flowers'], base: ['Musk', 'Woods'] },
    tagline: { en: 'Tropical, sunny and daring.', ar: 'ريحة صيفية استوائية وجريئة.' },
    collections: ['for-her', 'ready-to-glow', 'inspired'],
  }),
  p({
    id: 'rose-vanilla', name: 'Rose Vanilla', gender: 'her', family: 'floral', image: BASE + 'images/products/rose-vanilla.webp',
    notes: { top: ['Rose Petals'], heart: ['Damask Rose', 'Peony'], base: ['Vanilla', 'Musk'] },
    tagline: { en: 'Velvet roses on a bed of vanilla.', ar: 'ورد بلدي على فانيليا ناعمة.' },
    collections: ['for-her', 'ready-to-glow'],
  }),
  p({
    id: 'libre', name: 'Libre', inspiredBy: 'Libre — YSL', gender: 'her', family: 'floral', image: BASE + 'images/products/libre.webp',
    notes: { top: ['Lavender', 'Mandarin'], heart: ['Orange Blossom', 'Jasmine'], base: ['Vanilla', 'Musk', 'Cedar'] },
    tagline: { en: 'Lavender and orange blossom — free and fearless.', ar: 'لافندر وزهر برتقال… حرية وثقة.' },
    collections: ['for-her', 'ready-to-glow', 'inspired'],
  }),
  p({
    id: 'si', name: 'Sì', inspiredBy: 'Sì — Giorgio Armani', gender: 'her', family: 'fruity', image: BASE + 'images/products/si.webp',
    notes: { top: ['Blackcurrant'], heart: ['Rose', 'Freesia'], base: ['Vanilla', 'Patchouli', 'Woods'] },
    tagline: { en: 'Blackcurrant nectar with a modern chypre soul.', ar: 'كشمش أسود وفانيليا بأناقة عصرية.' },
    collections: ['for-her', 'ready-to-glow', 'inspired'],
  }),
  p({
    id: 'coco-vanilla', name: 'Coco Vanilla', gender: 'her', family: 'sweet', image: BASE + 'images/products/coco-vanilla.webp',
    notes: { top: ['Coconut'], heart: ['Vanilla Orchid'], base: ['Vanilla Bean', 'Sandalwood'] },
    tagline: { en: 'Creamy coconut meets rich vanilla.', ar: 'جوز هند كريمي مع فانيليا غنية.' },
    collections: ['for-her', 'ready-to-glow'],
  }),
  p({
    id: 'chance-eau-tendre', name: 'Chance Eau Tendre', inspiredBy: 'Chance Eau Tendre — Chanel', gender: 'her', family: 'fresh', image: BASE + 'images/products/chance-eau-tendre.webp', gallery: [BASE + 'images/products/chance-eau-tendre-poster.webp'],
    notes: { top: ['Grapefruit', 'Quince'], heart: ['Jasmine', 'Hyacinth'], base: ['White Musk', 'Iris'] },
    tagline: { en: 'Fresh, tender and luminous.', ar: 'منعشة وناعمة ومنورة.' },
    collections: ['for-her', 'inspired'],
  }),
  p({
    id: 'good-girl', name: 'Good Girl', inspiredBy: 'Good Girl — Carolina Herrera', gender: 'her', family: 'oriental', image: BASE + 'images/products/good-girl.webp', gallery: [BASE + 'images/products/good-girl-poster.webp'],
    notes: { top: ['Almond', 'Coffee'], heart: ['Tuberose', 'Jasmine'], base: ['Tonka', 'Cocoa'] },
    tagline: { en: "It's so good to be bad.", ar: 'جرأة وأنوثة في زجاجة.' },
    badges: ['best'], collections: ['for-her', 'inspired'],
  }),
  p({
    id: 'yara-elixir', name: 'Yara Elixir', inspiredBy: 'Yara Elixir — Lattafa', gender: 'her', family: 'sweet', image: BASE + 'images/products/yara-elixir.webp', gallery: [BASE + 'images/products/yara-elixir-poster.webp'],
    notes: { top: ['Red Fruits'], heart: ['Orchid', 'Heliotrope'], base: ['Vanilla', 'Musk'] },
    tagline: { en: 'Creamy, fruity and dreamy.', ar: 'كريمي وفواكه وحالمة.' },
    collections: ['for-her', 'inspired'],
  }),
  p({
    id: 'miss-lavern', name: 'Miss Lavern', inspiredBy: 'Mon Paris — YSL', gender: 'her', family: 'fruity', image: BASE + 'images/products/miss-lavern.webp', gallery: [BASE + 'images/products/miss-lavern-poster.webp'],
    notes: { top: ['Strawberry', 'Raspberry', 'Pear'], heart: ['Datura', 'Jasmine'], base: ['Patchouli', 'White Musk'] },
    tagline: { en: 'A love story in Paris.', ar: 'قصة حب في باريس.' },
    collections: ['for-her', 'inspired'],
  }),
  p({
    id: 'scandal-intense', name: 'Scandal Intense', inspiredBy: 'Scandal — Jean Paul Gaultier', gender: 'her', family: 'sweet', image: BASE + 'images/products/scandal-intense.webp', gallery: [BASE + 'images/products/scandal-intense-poster.webp'],
    notes: { top: ['Blood Orange'], heart: ['Honey', 'Gardenia'], base: ['Beeswax', 'Patchouli'] },
    tagline: { en: 'Honey-sweet and boldly seductive.', ar: 'عسل وجرأة وأنوثة.' },
    collections: ['for-her', 'inspired'],
  }),
  p({
    id: 'little-black-dress', name: 'Little Black Dress', inspiredBy: 'Little Black Dress — Avon', gender: 'her', family: 'floral', image: BASE + 'images/products/little-black-dress.webp', gallery: [BASE + 'images/products/little-black-dress-poster.webp'],
    notes: { top: ['Pink Pepper', 'Plum'], heart: ['Magnolia', 'Rose'], base: ['Woods', 'Musk'] },
    tagline: { en: 'Timeless elegance for every evening.', ar: 'أناقة كلاسيك لكل سهرة.' },
    collections: ['for-her', 'inspired'],
  }),
  p({
    id: '212-vip', name: '212 VIP', inspiredBy: '212 VIP — Carolina Herrera', gender: 'her', family: 'sweet', image: BASE + 'images/products/212-vip.webp',
    notes: { top: ['Passion Fruit', 'Rum'], heart: ['Gardenia'], base: ['Vanilla', 'Musk'] },
    tagline: { en: 'The party never stops.', ar: 'ريحة البارتي.' },
    collections: ['for-her', 'inspired'],
  }),
  p({
    id: 'jadore', name: "J'adore", inspiredBy: "J'adore — Dior", gender: 'her', family: 'floral', image: BASE + 'images/products/jadore.webp', gallery: [BASE + 'images/products/jadore-poster.webp'],
    notes: { top: ['Pear', 'Bergamot'], heart: ['Ylang-Ylang', 'Jasmine', 'Rose'], base: ['Musk', 'Vanilla'] },
    tagline: { en: 'A golden bouquet of the finest flowers.', ar: 'بوكيه ورد دهبي من أفخم الزهور.' },
    collections: ['for-her', 'inspired'],
  }),
  p({
    id: 'olympia-absolu', name: 'Olympia Absolu', inspiredBy: 'Olympéa — Paco Rabanne', gender: 'her', family: 'oriental', image: BASE + 'images/products/olympia-absolu.webp', gallery: [BASE + 'images/products/olympia-absolu-poster.webp'],
    notes: { top: ['Mandarin', 'Water Jasmine'], heart: ['Ginger Flower'], base: ['Salted Vanilla', 'Sandalwood'] },
    tagline: { en: 'Salty vanilla for a modern goddess.', ar: 'فانيليا مملحة لإلهة عصرية.' },
    collections: ['for-her', 'inspired'],
  }),
  p({
    id: 'bombshell', name: 'Bombshell', inspiredBy: "Bombshell — Victoria's Secret", gender: 'her', family: 'fruity', image: BASE + 'images/products/bombshell.webp',
    notes: { top: ['Passion Fruit', 'Grapefruit'], heart: ['Peony', 'Vanilla Orchid'], base: ['Musk', 'Woods'] },
    tagline: { en: 'Fresh, flirty and fabulous.', ar: 'منعشة ودلّوعة وواثقة.' },
    collections: ['for-her', 'inspired'],
  }),
  p({
    id: 'flora-gardenia', name: 'Flora Gorgeous Gardenia', inspiredBy: 'Flora Gorgeous Gardenia — Gucci', gender: 'her', family: 'floral', image: BASE + 'images/products/flora-gardenia.webp',
    notes: { top: ['Pear', 'Red Berries'], heart: ['Gardenia', 'Jasmine'], base: ['Brown Sugar', 'Patchouli'] },
    tagline: { en: 'A garden of white gardenias.', ar: 'جنينة جاردينيا بيضا.' },
    collections: ['for-her', 'inspired'],
  }),
  p({
    id: 'si-passione', name: 'Sì Passione', inspiredBy: 'Sì Passione — Giorgio Armani', gender: 'her', family: 'fruity', image: BASE + 'images/products/si-passione.webp',
    notes: { top: ['Blackcurrant', 'Pear', 'Pink Pepper'], heart: ['Rose', 'Heliotrope'], base: ['Vanilla', 'Cedar'] },
    tagline: { en: 'Red, intense and passionate.', ar: 'حمرا وقوية ومليانة شغف.' },
    collections: ['for-her', 'inspired'],
  }),
  p({
    id: 'giorgina', name: "Giorgina", gender: 'her', family: 'floral', image: BASE + 'images/products/giorgina.webp', gallery: [BASE + 'images/products/giorgina-poster.webp'],
    notes: { top: ['Pear'], heart: ['Jasmine', 'Peony'], base: ['Vanilla', 'Amber Woods'] },
    tagline: { en: "Feminine, luxurious and modern.", ar: "أنثوية وفخمة وعصرية." },
    badges: ["new"], collections: ['for-her', 'ready-to-glow'],
  }),
  p({
    id: 'rumba', name: "Rumba", inspiredBy: "Rumba — Ted Lapidus", gender: 'her', family: 'oriental', image: BASE + 'images/products/rumba.webp', gallery: [BASE + 'images/products/rumba-poster.webp'],
    notes: { top: ['Plum', 'Peach'], heart: ['Jasmine', 'Rose'], base: ['Vanilla', 'Amber', 'Sandalwood'] },
    tagline: { en: "A fragrance that moves with you.", ar: "ريحة بتتحرك معاكي." },
    badges: ["new"], collections: ['for-her', 'inspired'],
  }),
  p({
    id: '212-sexy', name: "212 Sexy", inspiredBy: "212 Sexy — Carolina Herrera", gender: 'her', family: 'sweet', image: BASE + 'images/products/212-sexy.webp',
    notes: { top: ['Pink Pepper', 'Mandarin'], heart: ['Gardenia', 'Rose'], base: ['Vanilla', 'Musk'] },
    tagline: { en: "Sweet, warm and flirty.", ar: "حلوة ودافية ودلوعة." },
    collections: ['for-her', 'inspired'],
  }),
  p({
    id: 'roberto-cavalli', name: "Roberto Cavalli", inspiredBy: "Roberto Cavalli EDP — Roberto Cavalli", gender: 'her', family: 'oriental', image: BASE + 'images/products/roberto-cavalli.webp',
    notes: { top: ['Pink Pepper'], heart: ['Orange Blossom'], base: ['Benzoin', 'Vanilla'] },
    tagline: { en: "Wild, warm and glamorous.", ar: "جريئة ودافية وفخمة." },
    collections: ['for-her', 'inspired'],
  }),
  p({
    id: 'si-fiori', name: "Sì Fiori", inspiredBy: "Sì Fiori — Giorgio Armani", gender: 'her', family: 'floral', image: BASE + 'images/products/si-fiori.webp',
    notes: { top: ['Blackcurrant', 'Mandarin'], heart: ['Rose', 'Jasmine'], base: ['Vanilla', 'Musk'] },
    tagline: { en: "A bouquet of joyful flowers.", ar: "بوكيه ورد مليان بهجة." },
    collections: ['for-her', 'inspired'],
  }),
  p({
    id: 'organza', name: "Organza", inspiredBy: "Organza — Givenchy", gender: 'her', family: 'floral', image: BASE + 'images/products/organza.webp',
    notes: { top: ['Gardenia', 'Peony'], heart: ['Tuberose', 'Jasmine'], base: ['Vanilla', 'Amber'] },
    tagline: { en: "Timeless floral elegance.", ar: "أناقة ورد كلاسيكية." },
    collections: ['for-her', 'inspired'],
  }),
  p({
    id: 'idole', name: "Idôle", inspiredBy: "Idôle — Lancôme", gender: 'her', family: 'floral', image: BASE + 'images/products/idole.webp',
    notes: { top: ['Pear', 'Bergamot'], heart: ['Rose', 'Jasmine'], base: ['White Musk', 'Vanilla'] },
    tagline: { en: "Clean, luminous rose.", ar: "ورد نضيف ومنوّر." },
    collections: ['for-her', 'inspired'],
  }),
  p({
    id: 'marshmallow', name: "Marshmallow", gender: 'her', family: 'sweet', image: BASE + 'images/products/marshmallow.webp',
    notes: { top: ['Sugar', 'Red Berries'], heart: ['Marshmallow', 'Caramel'], base: ['Vanilla', 'Musk'] },
    tagline: { en: "Soft, sugary and cozy.", ar: "ناعمة وسكرية ودافية." },
    badges: ["new"], collections: ['for-her', 'ready-to-glow'],
  }),
  p({
    id: 'hugo-woman', name: "Hugo Woman", inspiredBy: "Hugo Woman — Hugo Boss", gender: 'her', family: 'fruity', image: BASE + 'images/products/hugo-woman.webp',
    notes: { top: ['Apple', 'Blackcurrant'], heart: ['Jasmine', 'Lily'], base: ['Sandalwood', 'Musk'] },
    tagline: { en: "Fresh, fruity and confident.", ar: "منعشة وفواكه وواثقة." },
    collections: ['for-her', 'inspired'],
  }),

  // ------------------------- UNISEX -------------------------
  p({
    id: 'megamare', name: 'Megamare', inspiredBy: 'Megamare — Orto Parisi', gender: 'unisex', family: 'fresh', image: BASE + 'images/products/megamare.webp', gallery: [BASE + 'images/products/megamare-poster.webp'],
    notes: { top: ['Sea Notes', 'Citrus'], heart: ['Seaweed'], base: ['Ambergris', 'Musk'] },
    tagline: { en: 'The power of the deep ocean.', ar: 'قوة البحر في زجاجة.' },
    collections: ['inspired'],
  }),

  // ------------------------- FOR HIM -------------------------
  p({
    id: 'black-lexus', name: 'Black Lexus', gender: 'him', family: 'oriental', image: BASE + 'images/products/black-lexus.webp', gallery: [BASE + 'images/black-lexus.webp'],
    notes: { top: ['Black Pepper', 'Bergamot'], heart: ['Leather', 'Oud'], base: ['Amber', 'Woods'] },
    tagline: { en: 'Different by DEDA — luxury blend, strong presence.', ar: 'ثبات عالي • فوحان قوي • هيبة.' },
    badges: ['best', 'new'], collections: ['for-him', 'oud'],
  }),
  p({
    id: 'dunhill', name: 'Dunhill', inspiredBy: 'Desire — Dunhill', gender: 'him', family: 'woody', image: BASE + 'images/products/dunhill.webp',
    notes: { top: ['Apple', 'Bergamot'], heart: ['Rose', 'Patchouli'], base: ['Vanilla', 'Musk', 'Teak'] },
    tagline: { en: 'A classic of confidence.', ar: 'كلاسيك الثقة والجاذبية.' },
    collections: ['for-him', 'inspired'],
  }),
  p({
    id: 'bleu-de-chanel', name: 'Bleu de Chanel', inspiredBy: 'Bleu de Chanel — Chanel', gender: 'him', family: 'woody', image: BASE + 'images/products/bleu-de-chanel.webp',
    notes: { top: ['Grapefruit', 'Lemon', 'Mint'], heart: ['Ginger', 'Jasmine'], base: ['Incense', 'Cedar', 'Sandalwood'] },
    tagline: { en: 'Fresh, woody and effortlessly elegant.', ar: 'منعش وخشبي وأنيق من غير مجهود.' },
    badges: ['best'], collections: ['for-him', 'inspired'],
  }),
  p({
    id: 'bad-boy', name: 'Bad Boy', inspiredBy: 'Bad Boy — Carolina Herrera', gender: 'him', family: 'oriental', image: BASE + 'images/products/bad-boy.webp',
    notes: { top: ['Black Pepper', 'Bergamot'], heart: ['Cedar', 'Sage'], base: ['Tonka', 'Cocoa'] },
    tagline: { en: 'Dark, spicy and magnetic.', ar: 'غامق وحار وجذاب.' },
    collections: ['for-him', 'inspired'],
  }),
  p({
    id: 'oud-kalimat', name: 'Oud Kalimat', inspiredBy: 'Kalemat — Arabian Oud', gender: 'him', family: 'oriental', image: BASE + 'images/products/oud-kalimat.webp',
    notes: { top: ['Berries', 'Cardamom'], heart: ['Honey', 'Amber'], base: ['Oud', 'Musk', 'Woods'] },
    tagline: { en: 'Honeyed oud with a royal trail.', ar: 'عود بالعسل وريحة ملكية.' },
    badges: ['best'], collections: ['for-him', 'oud', 'inspired'],
  }),
  p({
    id: 'jaguar-green', name: 'Jaguar Green', inspiredBy: 'Jaguar Classic Green — Jaguar', gender: 'him', family: 'fresh', image: BASE + 'images/products/jaguar-green.webp',
    notes: { top: ['Green Apple', 'Bergamot'], heart: ['Lavender', 'Geranium'], base: ['Vetiver', 'Musk'] },
    tagline: { en: 'Green, crisp and energetic.', ar: 'منعش وأخضر ومليان طاقة.' },
    collections: ['for-him', 'inspired'],
  }),
  p({
    id: 'jaguar-black', name: 'Jaguar Black', inspiredBy: 'Jaguar Classic Black — Jaguar', gender: 'him', family: 'woody', image: BASE + 'images/products/jaguar-black.webp',
    notes: { top: ['Green Apple', 'Mandarin'], heart: ['Cardamom', 'Tea'], base: ['Sandalwood', 'Vetiver'] },
    tagline: { en: 'Smooth, modern and refined.', ar: 'ناعم وعصري وراقي.' },
    collections: ['for-him', 'inspired'],
  }),
  p({
    id: 'amr-diab', name: 'Amr Diab', gender: 'him', family: 'woody', image: BASE + 'images/products/amr-diab.webp',
    notes: { top: ['Citrus', 'Lavender'], heart: ['Spices'], base: ['Woods', 'Musk'] },
    tagline: { en: 'The legendary Egyptian favorite.', ar: 'الريحة المصرية الأسطورية.' },
    collections: ['for-him'],
  }),
  p({
    id: 'hugo', name: "Hugo", inspiredBy: "Hugo Man — Hugo Boss", gender: 'him', family: 'fresh', image: BASE + 'images/products/hugo.webp',
    notes: { top: ['Green Apple', 'Mint'], heart: ['Lavender', 'Sage'], base: ['Fir', 'Cedar'] },
    tagline: { en: "Fresh, green and rebellious.", ar: "منعش وأخضر ومتمرد." },
    collections: ['for-him', 'inspired'],
  }),
  p({
    id: 'lacoste-white', name: "Lacoste White", inspiredBy: "L.12.12 Blanc — Lacoste", gender: 'him', family: 'fresh', image: BASE + 'images/products/lacoste-white.webp',
    notes: { top: ['Grapefruit', 'Cardamom'], heart: ['Tuberose', 'Ylang-Ylang'], base: ['Cedar', 'Suede'] },
    tagline: { en: "Clean like a white polo.", ar: "نضيف زي تيشيرت بولو أبيض." },
    collections: ['for-him', 'inspired'],
  }),
  p({
    id: 'sauvage', name: "Sauvage", inspiredBy: "Sauvage — Dior", gender: 'him', family: 'fresh', image: BASE + 'images/products/sauvage.webp',
    notes: { top: ['Bergamot', 'Pepper'], heart: ['Lavender', 'Sichuan Pepper'], base: ['Ambroxan', 'Cedar'] },
    tagline: { en: "Raw, fresh and powerful.", ar: "منعش وقوي وجامد." },
    badges: ["best"], collections: ['for-him', 'inspired'],
  }),
  p({
    id: 'platinum', name: "Platinum", inspiredBy: "Égoïste Platinum — Chanel", gender: 'him', family: 'woody', image: BASE + 'images/products/platinum.webp',
    notes: { top: ['Lavender', 'Rosemary'], heart: ['Geranium', 'Clary Sage'], base: ['Vetiver', 'Oakmoss'] },
    tagline: { en: "Elegant, aromatic and sharp.", ar: "أنيق وعطري وحاد." },
    collections: ['for-him', 'inspired'],
  }),
  p({
    id: 'silver-scent', name: "Silver Scent", inspiredBy: "Silver Scent — Jacques Bogart", gender: 'him', family: 'oriental', image: BASE + 'images/products/silver-scent.webp',
    notes: { top: ['Orange Blossom', 'Bitter Orange'], heart: ['Lavender', 'Jasmine'], base: ['Tonka', 'Benzoin'] },
    tagline: { en: "Warm, sweet and long-lasting.", ar: "دافي وحلو وثابت." },
    collections: ['for-him', 'inspired'],
  }),
  p({
    id: 'sculpture', name: "Sculpture", inspiredBy: "Sculpture Homme — Nikos", gender: 'him', family: 'woody', image: BASE + 'images/products/sculpture.webp',
    notes: { top: ['Bergamot', 'Lavender'], heart: ['Cinnamon', 'Jasmine'], base: ['Vanilla', 'Amber'] },
    tagline: { en: "Smooth, spicy and classic.", ar: "ناعم وحار وكلاسيك." },
    collections: ['for-him', 'inspired'],
  }),
  p({
    id: 'cigar', name: "Cigar", inspiredBy: "Cigar — Remy Latour", gender: 'him', family: 'oriental', image: BASE + 'images/products/cigar.webp',
    notes: { top: ['Bergamot', 'Tobacco'], heart: ['Honey'], base: ['Tobacco Leaf', 'Vanilla'] },
    tagline: { en: "Rich tobacco with a sweet finish.", ar: "دخان غني بلمسة حلوة." },
    collections: ['for-him', 'oud', 'inspired'],
  }),
]

export const findProduct = (id) => PRODUCTS.find((x) => x.id === id)
