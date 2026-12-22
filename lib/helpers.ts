import { SITE } from './data/site';
import { PRODUCTS, CATEGORIES } from './data/products';
import { MACHINES } from './data/machines';
import { COURSES, ARTICLES, LEARN_CATS } from './data/learn';

export const P = Object.fromEntries(PRODUCTS.map(p => [p.id, p]));
export const M = Object.fromEntries(MACHINES.map(m => [m.id, m]));
export const catName = (id: string) => CATEGORIES.find(c => c.id === id)!.name;
export const lcatName = (id: string) => LEARN_CATS.find(c => c.id === id)!.name;
export const course = (id: string) => COURSES.find(c => c.id === id);
export const article = (id: string) => ARTICLES.find(a => a.id === id);
export const machineName = (mid: string) => (mid.startsWith('x:') ? mid.slice(2) : M[mid].name);
export const shortName = (name: string) => name.replace(/ \(.*\)$/, '');
export const firstSentence = (s: string) => (s.match(/^.*?\.(\s|$)/) || [s])[0].trim();
export const clip = (t: string, n = 158) => (t.length <= n ? t : t.slice(0, t.lastIndexOf(' ', n - 1)) + '…');
export const productPhoto = (id: string) => '/images/products/' + ((SITE.productPhotos as Record<string, string>)[id] || id) + '.jpg';
export const coursePhoto = (id: string) => '/' + ((SITE.coursePhotos as Record<string, string>)[id] || SITE.photos.processing);
export const abs = (p: string) => (p.startsWith('/') ? p : '/' + p);

/* ---------- WhatsApp: every enquiry goes here ---------- */
const wa = (lines: string[]) => 'https://wa.me/' + SITE.whatsapp + '?text=' + encodeURIComponent([SITE.waGreeting, ...lines, 'Please contact me with more information.'].join('\n'));
export const WA = {
  general: () => wa(['I am interested in learning about your dairy training programs.']),
  course: (name: string) => wa([`I would like to enquire about the "${name}" course.`]),
  admission: () => wa(['I would like to know about admission to your dairy training programs.']),
  product: (name: string) => wa([`I would like dairy product training for ${name} manufacturing.`]),
  material: (name: string) => wa([`Please share the study material: ${name}.`]),
  info: () => wa(['I would like to request more information about the academy.']),
  consult: () => wa(['I would like dairy consultancy support from Nirvi Dairy Consultancy (NDC) for my dairy project.'])
};
export function enquiryLink(f: { name: string; mobile: string; email: string; course: string; message: string }, interest: string) {
  return 'https://wa.me/' + SITE.whatsapp + '?text=' + encodeURIComponent([SITE.waGreeting, 'I am interested in learning about your dairy training programs.', '',
    `My Name: ${f.name.trim()}`, `My Mobile Number: ${f.mobile.trim()}`, ...(f.email.trim() ? [`My Email: ${f.email.trim()}`] : []),
    `Interested Course: ${interest}`, `My Message: ${f.message.trim()}`, '', 'Please contact me with more information.'].join('\n'));
}

/* ---------- homepage / manufacturing content ---------- */
export const HOME_PRODUCTS = ['paneer', 'ghee', 'curd', 'lassi', 'butter', 'cheese', 'ice-cream', 'shrikhand', 'milk-powder', 'flavoured-milk'];
export const HERO_CHIPS = ['paneer', 'ghee', 'curd', 'lassi', 'butter', 'cheese', 'ice-cream', 'shrikhand'];
export const LEARN_STEPS: [string, string][] = [
  ['Milk Reception & Testing', 'Learn how to judge raw milk – smell, taste, temperature, fat, SNF, acidity and adulteration tests – and why good products start with good milk.'],
  ['Milk Standardization', 'Learn to adjust fat and SNF to the right level for each product and calculate the mix with the Pearson square.'],
  ['Pasteurization & Processing', 'Learn the heat treatments that make milk safe – temperatures, holding times and quick cooling – and how heating changes the final product.'],
  ['Ingredient Addition', 'Learn which ingredients each product needs – cultures, coagulants, sugar, stabilisers, flavours and fruit – and how much to add.'],
  ['Product Manufacturing', 'Learn the step-by-step method for each product: setting curd, coagulating paneer, churning butter, clarifying ghee, freezing ice cream and more.'],
  ['Quality Testing', 'Learn the tests that prove a product is right: acidity, moisture, fat, texture, taste and microbial checks, and the FSSAI standards to meet.'],
  ['Packaging', 'Learn how each product is filled, sealed and labelled – cups, pouches, bottles, tins and vacuum packs – to protect quality.'],
  ['Storage & Distribution', 'Learn storage temperatures, shelf life and the cold chain that keeps every product fresh until it reaches the customer.']
];
export const PRODUCT_COURSE: Record<string, string> = { paneer: 'paneer-training', ghee: 'ghee-training', butter: 'ghee-training', 'butter-oil': 'ghee-training', cream: 'ghee-training', curd: 'curd-lassi-training', lassi: 'curd-lassi-training', buttermilk: 'curd-lassi-training', shrikhand: 'curd-lassi-training', 'flavoured-yogurt': 'curd-lassi-training', 'probiotic-yogurt': 'curd-lassi-training' };
export const courseFor = (pid: string) => PRODUCT_COURSE[pid] || 'basic-dairy-technology';

/* ---------- NDC (facts from the official NDC website) ---------- */
export const NDC_DESC = 'Nirvi Dairy Consultancy provides dairy industry knowledge and consultancy support related to dairy processing, product manufacturing, plant planning, machinery selection and dairy business development.';
export const NDC_SERVICES: [string, string, string][] = [
  ['room', 'Dairy Farm Setup & Planning', 'Farm concept, capacity, location assessment and scientific shed design.'],
  ['hand', 'Dairy Farm Management', 'Herd health, fodder & TMR planning, farm SOPs and staffing.'],
  ['tank', 'Dairy Project Consultancy', 'Turnkey dairy plant projects, DPRs, plant design and layout.'],
  ['shield', 'Cattle Selection & Breeding', 'Animal selection, breeding protocol and herd health planning.'],
  ['pack', 'Dairy Business Development', 'Business models, product basket, branding and route-to-market.'],
  ['separator', 'Infrastructure & Equipment', 'Machinery selection, utilities, CIP, packing and storage solutions.'],
  ['cube', 'Product Recipes & Standardization', 'Paneer, ghee, curd, lassi, shrikhand and new product development.'],
  ['flask', 'Lab Testing & Quality', 'Fat/SNF, MBRT, adulteration screening, QA/QC lab manuals.'],
  ['user', 'Staff Requirement & Training', 'Dairy staff planning, operator training and production SOPs.']
];

/* ---------- routes and SEO text ---------- */
export const NAV: [string, string][] = [['/', 'Home'], ['/about/', 'About Academy'], ['/products/', 'Dairy Products'], ['/manufacturing/', 'Manufacturing Process'], ['/courses/', 'Courses'], ['/learning/', 'Learning Centre'], ['/contact/', 'Contact Us'], ['/partners/', 'Our Partners'], ['/nirvi-dairy-consultancy/', 'By NDC']];
export const DETAIL_SLUGS = () => [...PRODUCTS.map(p => 'product-' + p.id), ...COURSES.map(c => 'course-' + c.id), ...ARTICLES.map(a => 'article-' + a.id)];
export const PAGE_ROUTES = ['', 'about', 'products', 'manufacturing', 'courses', 'learning', 'contact', 'partners', 'nirvi-dairy-consultancy', 'credits'];
export const SITE_URL = (process.env.SITE_URL || process.env.URL || '').replace(/\/+$/, '');
