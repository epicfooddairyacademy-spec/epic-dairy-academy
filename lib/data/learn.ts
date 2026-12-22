import type { Article, Category, Course, LearnArea } from '../types';

/* ==========================================================================
   EPIC DAIRY ACADEMY – COURSES, LEARNING CENTRE & FAQ
   Course pages: #course-<id>   Articles: #article-<id>
   Batch dates, duration, mode and fees are shared on WhatsApp enquiry.
   ========================================================================== */

export const COURSES: Course[] = [
  { id: 'basic-dairy-technology', name: 'Basic Dairy Technology', icon: 'bottle',
    overview: 'A foundation course that explains milk – what it is made of, how it spoils, how it is made safe and how it becomes different dairy products.',
    learn: ['Composition of milk and why it matters', 'Clean milk production and chilling', 'Pasteurisation and other heat treatments', 'Overview of all major dairy products', 'Basic quality tests'],
    syllabus: ['Introduction to the dairy industry', 'Milk composition: fat, SNF, protein, lactose', 'Milk microbiology basics', 'Reception, testing and chilling', 'Pasteurisation, homogenisation, standardisation', 'Product overview: liquid milk, fermented, fat-rich, frozen, powders', 'Platform and lab tests', 'Hygiene and food safety basics'],
    eligibility: 'Open to students, farmers and anyone interested in dairy. No prior technical background needed.' },
  { id: 'dairy-plant-operation', name: 'Dairy Plant Operation', icon: 'phe',
    overview: 'Learn how a dairy plant runs day-to-day – from receiving milk to dispatching finished products.',
    learn: ['Operating sequence of a dairy plant', 'Running PHE, separator and homogenizer safely', 'CIP cleaning procedures', 'Record keeping and shift handover'],
    syllabus: ['Plant layout and flow', 'Reception and chilling operations', 'Separator, clarifier, homogenizer operation', 'PHE pasteuriser operation and safety checks', 'CIP: principles and practice', 'Utilities: boiler, refrigeration, RO, compressed air', 'Documentation and SOP discipline'],
    eligibility: 'Plant operators, supervisors, dairy technology students and new entrepreneurs.' },
  { id: 'paneer-training', name: 'Paneer Manufacturing Training', icon: 'cube',
    overview: 'Hands-on understanding of how to make good, consistent paneer with good yield.',
    learn: ['Milk selection and standardisation for paneer', 'Correct heating and coagulation', 'Pressing, chilling, cutting and packing', 'Yield calculation and common faults'],
    syllabus: ['What is paneer – science of acid-heat coagulation', 'Milk standardisation for paneer', 'Coagulants and their preparation', 'Step-by-step process', 'Equipment: vat, press, cutter, vacuum packer', 'Quality tests and FSSAI standards', 'Costing and yield', 'Troubleshooting'],
    eligibility: 'Anyone planning a paneer unit; dairy workers; students.' },
  { id: 'ghee-training', name: 'Ghee Manufacturing Training', icon: 'jar',
    overview: 'Learn the methods of ghee making, how to control flavour and moisture, and how to test for purity.',
    learn: ['Cream, butter and direct-cream methods', 'Clarification temperature and flavour', 'Settling, filtration and filling', 'Purity tests (BR, RM, Baudouin)'],
    syllabus: ['Milk fat basics', 'Cream separation and butter making', 'Ghee-making methods compared', 'Equipment and operation', 'Packaging and granulation', 'Quality testing and adulteration detection', 'Storage and shelf life'],
    eligibility: 'Dairy entrepreneurs, farmers, students, plant staff.' },
  { id: 'curd-lassi-training', name: 'Curd and Lassi Manufacturing', icon: 'cup',
    overview: 'Learn fermentation – how cultures work and how to make consistent curd, lassi and chaas.',
    learn: ['Starter cultures and handling', 'Set vs stirred products', 'Incubation and chilling control', 'Preventing whey separation and yeast spoilage'],
    syllabus: ['Fermentation science made simple', 'Milk preparation for fermented products', 'Culture handling', 'Set curd process', 'Stirred curd, lassi and chaas', 'Equipment: fermentation tanks, incubators, cup fillers', 'Quality tests', 'Troubleshooting'],
    eligibility: 'Open to all.' },
  { id: 'machinery-training', name: 'Dairy Machinery Training', icon: 'separator',
    overview: 'Understand every major dairy machine – what it does, how it works and how to look after it.',
    learn: ['Working principles of dairy machines', 'Safe operation', 'Cleaning and preventive maintenance', 'How to choose the right capacity'],
    syllabus: ['Reception and chilling equipment', 'Pumps, tanks and valves', 'Centrifuges: clarifier and separator', 'Homogenizer', 'PHE and batch pasteuriser', 'Product equipment: paneer, butter, ghee, ice cream', 'Packing machines', 'Utilities and CIP', 'Maintenance planning'],
    eligibility: 'Operators, technicians, supervisors, students.' },
  { id: 'plant-setup-training', name: 'Dairy Plant Setup Training', icon: 'tank',
    overview: 'Learn how to plan a dairy plant: capacity, products, layout, machinery, utilities and approvals.',
    learn: ['Choosing capacity and product mix', 'Plant layout and hygiene zoning', 'Machinery and utility planning', 'Licences and compliance'],
    syllabus: ['Market study and product selection', 'Capacity planning', 'Site selection and layout', 'Machinery selection', 'Utilities: power, water, steam, refrigeration, effluent', 'FSSAI licensing and other approvals', 'Project cost heads and finance basics', 'Commissioning and start-up'],
    eligibility: 'Entrepreneurs, cooperatives, investors, students.' },
  { id: 'dairy-entrepreneurship', name: 'Dairy Entrepreneurship', icon: 'pack',
    overview: 'Turn dairy knowledge into a business – products, costing, branding, selling and managing.',
    learn: ['Choosing a profitable product', 'Costing and pricing', 'Milk procurement', 'Branding, packaging and distribution'],
    syllabus: ['Opportunities in the dairy sector', 'Business models: village unit, brand, B2B', 'Milk procurement and farmer relations', 'Product costing and yield', 'Branding and packaging', 'Sales channels and cold chain', 'Compliance', 'Preparing a project report'],
    eligibility: 'Anyone who wants to start or grow a dairy business.' }
];

export const LEARN_CATS: Category[] = [
  { id: 'basics', name: 'Dairy Technology Basics' },
  { id: 'chemistry', name: 'Milk Chemistry' },
  { id: 'microbiology', name: 'Milk Microbiology' },
  { id: 'engineering', name: 'Dairy Engineering' },
  { id: 'processing', name: 'Dairy Processing' },
  { id: 'testing', name: 'Dairy Quality Testing' },
  { id: 'manufacturing', name: 'Dairy Product Manufacturing' },
  { id: 'operation', name: 'Dairy Machinery Operation' },
  { id: 'safety', name: 'Food Safety and Hygiene' },
  { id: 'business', name: 'Dairy Business Management' }
];

/* type: Article | Study notes | Practical guide */
export const ARTICLES: Article[] = [
  { id: 'what-is-milk', cat: 'basics', type: 'Study notes', title: 'What is milk made of?',
    body: [
      ['Milk is mostly water', 'Cow and buffalo milk are roughly 83–87% water. The rest is called total solids.'],
      ['Total solids = fat + SNF', 'SNF means "solids-not-fat": protein, lactose (milk sugar) and minerals. Buffalo milk usually has more fat and SNF than cow milk, which is why it gives more paneer, mawa and ghee.'],
      ['Why fat and SNF matter', 'Farmers are paid on fat and SNF, products are standardised on fat and SNF, and legal standards are written in fat and SNF. Every dairy decision starts with these two numbers.'],
      ['Remember', 'Better milk in = better product out. No machine can improve poor raw milk.']] },
  { id: 'milk-proteins', cat: 'chemistry', type: 'Study notes', title: 'Milk proteins: casein and whey',
    body: [
      ['Two families of protein', 'About 80% of milk protein is casein; about 20% is whey protein.'],
      ['Casein makes cheese and paneer', 'Casein clumps together when acid is added (paneer, curd) or when rennet is added (cheese). That clump is the curd.'],
      ['Whey proteins stay in the whey', 'They do not clot with acid at room temperature, which is why whey is still nutritious and can be dried into whey powder.'],
      ['Heat changes proteins', 'Strong heating makes whey proteins attach to casein – this gives firmer curd and better yield, which is why curd milk is heated more than drinking milk.']] },
  { id: 'bacteria-in-milk', cat: 'microbiology', type: 'Article', title: 'Good and bad bacteria in milk',
    body: [
      ['Milk is food for bacteria too', 'Warm milk lets bacteria multiply very fast. That is why chilling within a short time of milking is so important.'],
      ['Bad bacteria', 'Spoilage bacteria sour or spoil milk; pathogens can make people ill. Pasteurisation kills pathogens; hygiene and chilling slow spoilage.'],
      ['Good bacteria', 'Lactic acid bacteria make curd, yogurt, lassi and cheese. Starter cultures are carefully selected good bacteria.'],
      ['Antibiotics stop good bacteria', 'Milk from animals under antibiotic treatment can stop curd from setting and is a safety issue – it must be kept out.']] },
  { id: 'heat-transfer-phe', cat: 'engineering', type: 'Study notes', title: 'How a plate heat exchanger saves energy',
    body: [
      ['Heat moves from hot to cold', 'In a PHE, hot and cold liquids flow on opposite sides of thin steel plates.'],
      ['Regeneration', 'Cold incoming milk is warmed by hot outgoing pasteurised milk. The incoming milk gets warmer and the outgoing milk gets cooler – saving both steam and refrigeration.'],
      ['Holding tube', 'After heating, milk flows through a tube sized so it stays at pasteurisation temperature for the required time.'],
      ['Flow diversion valve', 'If temperature drops below set point, this valve sends milk back to the balance tank instead of forward – a key safety device.']] },
  { id: 'pasteurisation-explained', cat: 'processing', type: 'Article', title: 'Pasteurisation explained simply',
    body: [
      ['Purpose', 'To kill disease-causing bacteria and reduce spoilage bacteria, while keeping taste and nutrition.'],
      ['Two common methods', 'Batch (LTLT): about 63 °C for 30 minutes. Continuous (HTST): about 72 °C for 15 seconds. Both must be followed by quick cooling.'],
      ['How do we know it worked?', 'The alkaline phosphatase test. This enzyme is destroyed by proper pasteurisation, so a negative test means milk was heated correctly.'],
      ['Pasteurised is not sterile', 'Pasteurised milk must still be kept cold and has a short shelf life.']] },
  { id: 'platform-tests', cat: 'testing', type: 'Practical guide', title: 'Platform tests every dairy should do',
    body: [
      ['Organoleptic (senses) test', 'Look, smell and taste. Reject sour, bitter, unclean or abnormal milk.'],
      ['Temperature', 'Record temperature of every lot.'],
      ['Clot-on-boiling (COB)', 'A small sample is boiled; if it curdles, milk is too acidic for processing.'],
      ['Alcohol test', 'Mixing milk with alcohol shows whether it will stand heat treatment.'],
      ['Fat & SNF', 'Using Gerber method / lactometer or an electronic milk analyser.'],
      ['Adulterant tests', 'Use kits and methods from the FSSAI manual for common adulterants such as water, starch, urea, detergents and neutralisers.']] },
  { id: 'choosing-a-product', cat: 'manufacturing', type: 'Practical guide', title: 'Which product should a small dairy start with?',
    body: [
      ['Start with what your market buys daily', 'Pouch milk, curd and paneer are bought daily in most towns.'],
      ['Look at your milk', 'High-fat buffalo milk suits paneer, mawa and ghee. Cow milk suits pouch milk and curd.'],
      ['Think about shelf life', 'Ghee keeps for months; curd and paneer need a cold chain and fast sale.'],
      ['Start small, then add', 'Many units begin with paneer + curd + ghee: ghee uses the cream, curd uses toned milk, and paneer gives good value.']] },
  { id: 'separator-operation', cat: 'operation', type: 'Practical guide', title: 'Running a cream separator correctly',
    body: [
      ['Warm the milk', 'Separation works best with warm milk (about 40–45 °C).'],
      ['Bring to full speed first', 'Feed milk only after the bowl reaches rated speed.'],
      ['Set cream fat', 'Adjust cream screw / valve and check cream fat by testing.'],
      ['Clean every day', 'Dismantle bowl and discs (manual types), wash, sanitise and dry. Dirty separators lose fat and spread bacteria.'],
      ['Safety', 'Never open or touch the bowl until it has completely stopped.']] },
  { id: 'gmp-basics', cat: 'safety', type: 'Study notes', title: 'Good hygiene practices in a dairy',
    body: [
      ['People', 'Clean clothes, caps, hand washing, no jewellery, no sick workers handling product.'],
      ['Premises', 'Washable walls and floors, drains with slope, fly-proofing, separate raw and finished product areas.'],
      ['Equipment', 'Stainless steel, cleaned and sanitised after every use, with records.'],
      ['Water', 'Potable, tested regularly.'],
      ['Licence', 'Every food business must be registered or licensed under FSSAI as applicable to its size.']] },
  { id: 'costing-basics', cat: 'business', type: 'Article', title: 'Basic costing of a dairy product',
    body: [
      ['Raw material cost', 'Cost of milk used = litres × price. Paneer, mawa and ghee use many litres per kg, so yield is everything.'],
      ['Conversion cost', 'Labour, power, fuel, water, cleaning chemicals, depreciation.'],
      ['Packaging and distribution', 'Packs, cartons, transport, cold chain, retailer margin.'],
      ['By-products', 'Whey, buttermilk and ghee residue have value – plan how to use or sell them.'],
      ['Keep records', 'Daily yield and cost records show where money is being lost.']] }
];

export const RESOURCES: { videos: string[]; pdfs: string[] } = {
  videos: ['Milk reception and platform tests', 'How paneer is made – step by step', 'How a cream separator works', 'Ghee making and purity testing', 'Inside a PHE pasteuriser'],
  pdfs: ['Paneer process sheet', 'Ghee process sheet', 'Curd process sheet', 'Platform test checklist', 'Dairy product quality checklist']
};

export const FAQS: [string, string][] = [
  ['Can I make paneer from cow milk?', 'Yes. Cow milk gives softer paneer and slightly lower yield than buffalo milk. Standardise fat and SNF and control coagulation temperature for good results.'],
  ['Why does my curd not set?', 'Common reasons: antibiotic or detergent residues in milk, a weak culture, incubation temperature too low, or milk not heated enough.'],
  ['What is the difference between ghee and butter oil?', 'Ghee is heat-clarified at high temperature and has a cooked, nutty flavour. Butter oil is made at low temperature and has a bland flavour.'],
  ['Why does my paneer turn hard and rubbery?', 'Usually too much acid, adding the acid too fast, or coagulating at too high a temperature. Add a weak coagulant solution slowly at the right temperature and stop when clear whey separates.'],
  ['Do I need an FSSAI licence?', 'Yes. Every food business needs FSSAI registration or a licence depending on its size and activity. Check the current FSSAI rules or ask NDC.'],
  ['Is pasteurised milk the same as UHT milk?', 'No. Pasteurised milk is mildly heated and must be kept in the fridge for a few days. UHT milk is heated very strongly and aseptically packed so it can be stored unopened at room temperature for months.'],
  ['Which dairy product should a beginner learn first?', 'Curd, paneer and ghee are good first products: they use simple methods, sell every day and teach the basics of milk quality, heating, fermentation and coagulation.'],
  ['Why is CIP important?', 'Milk residue in pipes and tanks grows bacteria. CIP cleans the inside of equipment the same way every time, which protects product quality and shelf life.'],
  ['Can I call my product "ice cream" if I use vegetable oil?', 'No. In India it must be labelled "Frozen Dessert". Check the current FSSAI labelling rules.'],
  ['Are the temperatures on this website an SOP?', 'No. They are illustrative teaching values from standard dairy practice. A commercial plant must use validated SOPs prepared with a qualified dairy technologist and the equipment supplier.']
];

/* Home page "What will you learn?" cards (translations: TR.<lang>.areas, same order) */
export const LEARN_AREAS: LearnArea[] = [
  { icon: 'bottle', name: 'Milk Processing Fundamentals', d: 'Milk testing, standardization, pasteurization and cooling.', go: 'product-pasteurized-milk' },
  { icon: 'cube', name: 'Dairy Product Manufacturing', d: '30 products from curd to cheese, step by step.', go: 'products' },
  { icon: 'flask', name: 'Ingredients & Formulations', d: 'Cultures, coagulants, sugar, stabilisers and recipes for each product.', go: 'products' },
  { icon: 'phe', name: 'Manufacturing Process', d: 'The eight steps from raw milk to the finished product.', go: 'manufacturing' },
  { icon: 'shield', name: 'Quality Testing & Standards', d: 'Platform tests, lab tests and FSSAI standards.', go: 'article-platform-tests' },
  { icon: 'pack', name: 'Packaging & Storage', d: 'Packs, storage temperatures, shelf life and the cold chain.', go: 'manufacturing' },
  { icon: 'info', name: 'Product Troubleshooting', d: 'Why curd does not set, paneer turns rubbery or ghee smells – and how to fix it.', go: 'learning' },
  { icon: 'hand', name: 'Commercial Production', d: 'Costing, scaling up and hands-on courses for real production.', go: 'courses' }
];
