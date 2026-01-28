import { Product } from '../types';

export const products: Product[] = [
// Furniture - Living Room
{
  id: '1',
  name: 'NMF Luxury Teak Sofa Set (3-2-1)',
  price: 185000,
  category: 'Furniture',
  subCategory: 'Living Room',
  description:
  'Handcrafted solid teak box sofa set with high-density foam cushions. Includes 3-seater, 2-seater, and 1-seater.',
  image:
  'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=800'
},
{
  id: '2',
  name: 'Modern L-Shape Fabric Corner Sofa',
  price: 145000,
  category: 'Furniture',
  subCategory: 'Living Room',
  description:
  'Contemporary L-shape design in grey linen fabric. Perfect for modern apartments.',
  image:
  'https://images.unsplash.com/photo-1550254478-ead40cc54513?auto=format&fit=crop&q=80&w=800'
},
{
  id: '3',
  name: 'Wooden Coffee Table with Glass Top',
  price: 28500,
  category: 'Furniture',
  subCategory: 'Living Room',
  description:
  'Elegant center table featuring a tempered glass top and storage shelf.',
  image:
  'https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?auto=format&fit=crop&q=80&w=800'
},
{
  id: '4',
  name: 'Damro Style Melamine TV Unit',
  price: 42000,
  category: 'Furniture',
  subCategory: 'Living Room',
  description:
  'Spacious TV stand with glass display cabinets and cable management.',
  image:
  'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&q=80&w=800'
},
// Furniture - Bedroom
{
  id: '5',
  name: 'King Size Teak Bed Frame (6x6)',
  price: 85000,
  category: 'Furniture',
  subCategory: 'Bedroom',
  description:
  'Heavy-duty solid teak bed frame with intricate headboard carving. (Mattress sold separately).',
  image:
  'https://images.unsplash.com/photo-1505693416388-b0346efee539?auto=format&fit=crop&q=80&w=800'
},
{
  id: '6',
  name: '4-Door Wardrobe with Mirror',
  price: 110000,
  category: 'Furniture',
  subCategory: 'Bedroom',
  description:
  'Large melamine wardrobe with hanger space, drawers, and full-length dressing mirror.',
  image:
  'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&q=80&w=800'
},
{
  id: '7',
  name: 'Dressing Table with Stool',
  price: 35000,
  category: 'Furniture',
  subCategory: 'Bedroom',
  description:
  'Compact dressing table with LED mirror lighting and matching cushioned stool.',
  image:
  'https://images.unsplash.com/photo-1618377388978-868f68a2c503?auto=format&fit=crop&q=80&w=800'
},
// Furniture - Dining
{
  id: '8',
  name: '6-Seater Dining Table (Mahogany)',
  price: 125000,
  category: 'Furniture',
  subCategory: 'Dining',
  description:
  'Classic oval dining table with 6 cushion-backed chairs. Made from treated Mahogany.',
  image:
  'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&q=80&w=800'
},
// Furniture - Office
{
  id: '9',
  name: 'Ergonomic Office Chair (High Back)',
  price: 22500,
  category: 'Furniture',
  subCategory: 'Office',
  description:
  'Mesh back revolving chair with hydraulic height adjustment and lumbar support.',
  image:
  'https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?auto=format&fit=crop&q=80&w=800'
},
{
  id: '10',
  name: 'Student Study Desk with Drawer',
  price: 18500,
  category: 'Furniture',
  subCategory: 'Office',
  description:
  'Simple wooden study desk, perfect for students or home office setups.',
  image:
  'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&q=80&w=800'
},
// Electronics - Kitchen
{
  id: '11',
  name: 'Innovex 1.8L Rice Cooker',
  price: 8500,
  category: 'Electronics',
  subCategory: 'Kitchen',
  description:
  'Durable rice cooker with steamer attachment and "Keep Warm" function. Stainless steel lid.',
  image:
  'https://images.unsplash.com/photo-1544233726-9f1d2b27be8b?auto=format&fit=crop&q=80&w=800'
},
{
  id: '12',
  name: 'Abans 16" Pedestal Stand Fan',
  price: 9200,
  category: 'Electronics',
  subCategory: 'Cooling',
  description:
  '3-speed stand fan with oscillation and height adjustment. Energy saving copper motor.',
  image:
  'https://images.unsplash.com/photo-1618941716939-553df0c69028?auto=format&fit=crop&q=80&w=800'
},
{
  id: '13',
  name: 'Singer 2-Door Refrigerator',
  price: 115000,
  category: 'Electronics',
  subCategory: 'Kitchen',
  description:
  'Spacious double-door fridge with vegetable crisper and toughened glass shelves.',
  image:
  'https://images.unsplash.com/photo-1571175443880-49e1d58b794a?auto=format&fit=crop&q=80&w=800'
},
{
  id: '14',
  name: 'Damro Semi-Auto Washing Machine (7kg)',
  price: 65000,
  category: 'Electronics',
  subCategory: 'Home',
  description:
  'Twin tub washing machine with powerful pulsator and rust-proof body.',
  image:
  'https://images.unsplash.com/photo-1626806775351-538af440648e?auto=format&fit=crop&q=80&w=800'
},
{
  id: '15',
  name: 'Gas Cooker (2-Burner Stainless Steel)',
  price: 12500,
  category: 'Electronics',
  subCategory: 'Kitchen',
  description:
  'Heavy-duty double burner gas cooker with automatic ignition and blue flame technology.',
  image:
  'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800'
},
{
  id: '16',
  name: 'Electric Kettle (Stainless Steel 1.5L)',
  price: 3800,
  category: 'Electronics',
  subCategory: 'Kitchen',
  description:
  'Fast-boiling electric kettle with auto-cutoff safety feature.',
  image:
  'https://images.unsplash.com/photo-1594213114663-d94db9b17126?auto=format&fit=crop&q=80&w=800'
},
{
  id: '17',
  name: 'Mixer Grinder / Blender (3 Jars)',
  price: 14500,
  category: 'Electronics',
  subCategory: 'Kitchen',
  description:
  'Heavy-duty 750W motor mixer with stainless steel jars for dry and wet grinding.',
  image:
  'https://images.unsplash.com/photo-1570222094114-28a9d88a27e6?auto=format&fit=crop&q=80&w=800'
},
{
  id: '18',
  name: '32-inch LED TV (Android Smart)',
  price: 48000,
  category: 'Electronics',
  subCategory: 'Electronics',
  description:
  'HD Ready Smart TV with YouTube, Netflix, and Screen Mirroring support.',
  image:
  'https://images.unsplash.com/photo-1593784991095-a20506948430?auto=format&fit=crop&q=80&w=800'
},
{
  id: '19',
  name: 'Iron (Dry Iron - Heavy Weight)',
  price: 4500,
  category: 'Electronics',
  subCategory: 'Home',
  description:
  'Classic heavy-weight dry iron with non-stick coating for crisp ironing.',
  image:
  'https://images.unsplash.com/photo-1544654030-919011c76546?auto=format&fit=crop&q=80&w=800'
},
{
  id: '20',
  name: 'Ceiling Fan (56 inch / White)',
  price: 12000,
  category: 'Electronics',
  subCategory: 'Cooling',
  description:
  'High-speed ceiling fan with aluminum blades and 5-step regulator.',
  image:
  'https://images.unsplash.com/photo-1618941716939-553df0c69028?auto=format&fit=crop&q=80&w=800'
},
{
  id: '21',
  name: 'Pressure Cooker (5 Liters)',
  price: 7800,
  category: 'Electronics',
  subCategory: 'Kitchen',
  description: 'Safety-valve aluminum pressure cooker. Cooks food 3x faster.',
  image:
  'https://images.unsplash.com/photo-1584992236310-6edddc08acff?auto=format&fit=crop&q=80&w=800'
},
{
  id: '22',
  name: 'Oven Toaster Griller (OTG - 19L)',
  price: 24000,
  category: 'Electronics',
  subCategory: 'Kitchen',
  description:
  'Electric oven for baking cakes, grilling chicken, and toasting bread.',
  image:
  'https://images.unsplash.com/photo-1588854337444-688a1cb1f6c6?auto=format&fit=crop&q=80&w=800'
},
{
  id: '23',
  name: 'Bluetooth Soundbar Speaker',
  price: 18500,
  category: 'Electronics',
  subCategory: 'Electronics',
  description:
  'Wireless soundbar with subwoofer output. USB/FM/Bluetooth connectivity.',
  image:
  'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&q=80&w=800'
},
{
  id: '24',
  name: 'Water Filter / Purifier (Non-Electric)',
  price: 9500,
  category: 'Electronics',
  subCategory: 'Kitchen',
  description:
  'Ceramic water filter container. Removes bacteria and impurities without electricity.',
  image:
  'https://images.unsplash.com/photo-1521910901009-322301904374?auto=format&fit=crop&q=80&w=800'
},
{
  id: '25',
  name: 'Air Fryer (4.5L Digital)',
  price: 28000,
  category: 'Electronics',
  subCategory: 'Kitchen',
  description:
  'Oil-free frying for healthier meals. Digital touch control panel.',
  image:
  'https://images.unsplash.com/photo-1626179374457-46383637651a?auto=format&fit=crop&q=80&w=800'
}];