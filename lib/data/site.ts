/* ==========================================================================
   EPIC DAIRY ACADEMY – SITE SETTINGS  (edit this file first)
   Official contact details, partners, WhatsApp messages and photo files.
   ========================================================================== */

export const SITE = {
  name: 'EPIC DAIRY ACADEMY',
  byline: 'By NDC – Nirvi Dairy Consultancy',

  /* Official contact details */
  whatsapp: '919328868261',                       // digits only, used for https://wa.me/...
  phone: '+91 9328868261',                        // shown on the site
  phoneLink: 'tel:+919328868261',
  email: 'epicfooddairyacademy@gmail.com',
  instagram: 'https://www.instagram.com/epicfooddairyacademy?knvt=eDJjOHEzNWw2NXc3&utm_source=qr',
  instagramHandle: 'epicfooddairyacademy',
  address: ['Plot No. 32/F,', 'Near Dantali Talav,', 'Dantali, Kalol,', 'Gandhinagar, Gujarat – 382721, India.'],
  mapLink: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Plot No. 32/F, Near Dantali Talav, Dantali, Kalol, Gandhinagar, Gujarat 382721, India'),

  /* Nirvi Dairy Consultancy (NDC) – official website */
  ndcWebsite: 'https://nirvidairyconsultantncy.com',
  /* Facts below are taken from the official NDC website (checked December 2026). */
  ndc: {
    logo: 'images/ndc/ndc-logo',                       // -96 / -192 / -320 .webp and .png (official logo, unchanged)
    tagline: 'One Stop Solution for all Dairy Needs',
    promise: 'From Dairy Farm to Dairy Brand — We Help You Build It.',
    about: 'Complete consultancy solutions for dairy farms, milk processing plants and dairy product businesses.',
    serving: 'Serving Gujarat, India · Consultancy across India.',
    founder: { name: 'Er. Sanjay Patel', role: 'Founder & Principal Dairy Consultant', note: 'Dairy Technologist · Ex-Amul Production Manager · Auditor', focus: 'Specializing in technical feasibility, modern dairy farm engineering, high-efficiency milk processing plant architecture, and commercial dairy product formulation.' },
    phone: '+91 81540 48087', phoneLink: 'tel:+918154048087', hours: 'Monday – Saturday · 9:00 AM – 7:00 PM IST',
    email: 'nirvidairyconsultantncy@gmail.com',
    instagram: 'https://www.instagram.com/nirvi_dairy_consultancy/'
  },

  /* Opening line of every WhatsApp enquiry */
  waGreeting: 'Hello EPIC Dairy Academy,',

  /* Partners – only Mr. Sanjay Patel has a photograph */
  partners: [
    { name: 'Mr. Sanjay Patel', photo: 'images/partners/sanjay-patel.jpg', featured: true },
    { name: 'Mr. Amit Bhagat' },
    { name: 'Mr. Rohit Sharma' }
  ],

  /* Photographs. Put the files in images/ with these names. */
  photos: {
    hero: 'images/site/dairy-manufacturing.jpg',
    processing: 'images/site/milk-processing.jpg',
    manufacturing: 'images/site/dairy-manufacturing.jpg',
    products: 'images/site/dairy-products.jpg',
    plantExterior: 'images/site/plant-exterior.jpg',
    learning: 'images/site/dairy-products.jpg',
    ndc: 'images/site/milk-processing.jpg'
  },
  /* Which photo each product page uses (file in images/products/) */
  productPhotos: {
    'pasteurized-milk': 'pasteurized-milk', 'standardized-milk': 'fresh-milk', 'toned-milk': 'fresh-milk', 'double-toned-milk': 'fresh-milk',
    'flavoured-milk': 'flavoured-milk', 'uht-milk': 'pasteurized-milk',
    'curd': 'curd', 'buttermilk': 'buttermilk', 'lassi': 'lassi', 'shrikhand': 'shrikhand', 'mawa': 'khoya', 'rabri': 'rabri',
    'cream': 'cream', 'butter': 'butter', 'ghee': 'ghee', 'butter-oil': 'ghee',
    'paneer': 'paneer', 'cheese': 'cheese', 'mozzarella': 'mozzarella', 'processed-cheese': 'cheese', 'whey-powder': 'milk-powder', 'casein': 'milk-powder',
    'ice-cream': 'ice-cream', 'kulfi': 'kulfi', 'frozen-dessert': 'ice-cream',
    'milk-powder': 'milk-powder', 'smp': 'milk-powder', 'dairy-whitener': 'milk-powder', 'flavoured-yogurt': 'curd', 'probiotic-yogurt': 'curd'
  },
  /* Photo credits – one entry per downloaded photo (shown on the Photo credits page)
     { file: 'images/products/paneer.jpg', title: '…', author: '…', source: 'Unsplash', link: 'https://…', license: 'Unsplash License' } */
  photoCredits: [
    { title: 'NDC – Nirvi Dairy Consultancy logo (header, footer, NDC page)', author: 'Nirvi Dairy Consultancy', source: 'Official NDC website', link: 'https://nirvidairyconsultantncy.com', license: 'Official logo of NDC, used unchanged' },
    { title: 'Dairy processing facility interior (courses, NDC page)', author: 'Supplied by EPIC Dairy Academy', source: 'AI-generated illustration', link: '', license: 'Illustrative image – not a photograph of a real facility' },
    { title: 'Paneer, butter, cheese and cream (homepage hero, manufacturing page)', author: 'Supplied by EPIC Dairy Academy', source: 'AI-generated illustration', link: '', license: 'Illustrative image' },
    { title: 'Dairy products assortment (products, learning centre, NDC)', author: 'Supplied by EPIC Dairy Academy', source: 'AI-generated illustration', link: '', license: 'Illustrative image' },
    { title: '18 dairy product images (product cards and product pages)', author: 'Supplied by EPIC Dairy Academy', source: 'AI-generated illustration', link: '', license: 'Illustrative images' },
    { title: 'Stainless steel dairy tanks (NDC page)', author: 'Supplied by EPIC Dairy Academy', source: 'AI-generated illustration', link: '', license: 'Illustrative image – not a photograph of a real facility' },
    { title: 'Modern dairy plant exterior (NDC page)', author: 'Supplied by EPIC Dairy Academy', source: 'AI-generated illustration', link: '', license: 'Illustrative image – not the academy\'s own building' }
  ],

  /* Course and plant pages reuse product / site photos */
  coursePhotos: {
    'basic-dairy-technology': 'images/products/fresh-milk.jpg', 'dairy-plant-operation': 'images/site/milk-processing.jpg',
    'paneer-training': 'images/products/paneer.jpg', 'ghee-training': 'images/products/ghee.jpg', 'curd-lassi-training': 'images/products/lassi.jpg',
    'machinery-training': 'images/site/dairy-manufacturing.jpg', 'plant-setup-training': 'images/site/milk-processing.jpg', 'dairy-entrepreneurship': 'images/site/dairy-products.jpg'
  },
  plantPhotos: {
    'paneer-plant': 'images/plants/paneer-plant.jpg', 'ghee-plant': 'images/plants/ghee-plant.jpg', 'curd-plant': 'images/plants/curd-plant.jpg', 'lassi-plant': 'images/plants/lassi-plant.jpg',
    'ice-cream-plant': 'images/plants/ice-cream-plant.jpg', 'cheese-plant': 'images/plants/cheese-plant.jpg', 'chilling-centre': 'images/site/milk-processing.jpg'
  }
} as const;
