"use client";
import React, { useState } from "react";
import { 
  Search, SlidersHorizontal, ChevronLeft, BadgeCheck, 
  MessageCircle, Calculator, Info, ShieldCheck, MapPin 
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// Comprehensive Product Data (15+ Items)
const productsData = [
  { 
    id: 1, 
    title: "Premium Egyptian Cotton Fabric", 
    category: "Textiles",
    supplier: "Silk Road Manufacturers", 
    location: "Egypt",
    price: "$8.75", 
    moq: "100 Units", 
    image: "https://images.unsplash.com/photo-1528460033278-a6ba57020470?w=800",
    tiers: [
        { range: "100+ Units", price: "$12.50" },
        { range: "500+ Units", price: "$10.20" },
        { range: "2000+ Units", price: "$8.75" }
    ],
    specs: { material: "100% Giza 45 Cotton", threadCount: "600 TC", weight: "120 gsm", width: "150 cm", yarnCount: "80s/1", colorFastness: "Grade 4-5" }
  },
  { 
    id: 2, 
    title: "Pure Ceylon Cinnamon Bulks", 
    category: "Agriculture",
    supplier: "Ceylon Spices Hub", 
    location: "Sri Lanka",
    price: "$19.80", 
    moq: "50 Units", 
    image: "https://images.unsplash.com/photo-1599940824399-b87987cb971a?w=800",
    tiers: [
        { range: "50+ Units", price: "$22.00" },
        { range: "200+ Units", price: "$20.50" },
        { range: "1000+ Units", price: "$19.80" }
    ],
    specs: { grade: "Alba", moisture: "<12%", oilContent: "3.5%", ash: "4%", length: "12cm", packaging: "Vacuum Sealed" }
  },
  { 
    id: 3, 
    title: "Solar Panel Inverters (5kW)", 
    category: "Electronics",
    supplier: "VoltTech Industries", 
    location: "Germany",
    price: "$375.00", 
    moq: "10 Units", 
    image: "https://images.unsplash.com/photo-1509391366360-fe5bb658582b?w=800",
    tiers: [
        { range: "10+ Units", price: "$410.00" },
        { range: "50+ Units", price: "$390.00" },
        { range: "100+ Units", price: "$375.00" }
    ],
    specs: { efficiency: "98.4%", phase: "Single", voltage: "230V", frequency: "50/60Hz", ipRating: "IP65", warranty: "10 Years" }
  },
  { 
    id: 4, 
    title: "Organic Arabica Green Coffee", 
    category: "Agriculture",
    supplier: "Highland Beans", 
    location: "Ethiopia",
    price: "$6.40", 
    moq: "500kg", 
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800",
    tiers: [
        { range: "500kg+", price: "$7.20" },
        { range: "1000kg+", price: "$6.80" },
        { range: "5000kg+", price: "$6.40" }
    ],
    specs: { altitude: "1800-2200m", process: "Washed", variety: "Heirloom", screen: "14+", moisture: "11%", defects: "<3%" }
  },
  { 
    id: 5, 
    title: "Industrial LED High-Bay Lights", 
    category: "Electronics",
    supplier: "Lumina Industrial", 
    location: "Taiwan",
    price: "$42.00", 
    moq: "50 Units", 
    image: "https://images.unsplash.com/photo-1565814636199-ae8133055c1c?w=800",
    tiers: [
        { range: "50+ Units", price: "$55.00" },
        { range: "200+ Units", price: "$48.00" },
        { range: "1000+ Units", price: "$42.00" }
    ],
    specs: { power: "200W", lumens: "30,000lm", cri: ">80", cct: "5000K", beamAngle: "120°", lifespan: "50,000hrs" }
  },
  { 
    id: 6, 
    title: "Raw Mulberry Silk Yarn", 
    category: "Textiles",
    supplier: "Hangzhou Silks", 
    location: "China",
    price: "$45.00", 
    moq: "20kg", 
    image: "https://images.unsplash.com/photo-1615484477771-31c1279c1f58?w=800",
    tiers: [
        { range: "20kg+", price: "$52.00" },
        { range: "100kg+", price: "$48.00" },
        { range: "500kg+", price: "$45.00" }
    ],
    specs: { grade: "6A", denier: "20/22D", twist: "800 TPM", elasticity: "High", tenacity: "4.2g/d", uniformity: "98%" }
  },
  { 
    id: 7, 
    title: "CNC Precision Lathe Machine", 
    category: "Machinery",
    supplier: "PrecisionTools AG", 
    location: "Switzerland",
    price: "$12,400", 
    moq: "1 Unit", 
    image: "https://images.unsplash.com/photo-1513828583688-c52646db42da?w=800",
    tiers: [
        { range: "1 Unit", price: "$14,500" },
        { range: "3 Units", price: "$13,200" },
        { range: "5+ Units", price: "$12,400" }
    ],
    specs: { spindleSpeed: "4000rpm", controller: "Fanuc", travelX: "200mm", travelZ: "500mm", toolTurret: "12-Station", weight: "2500kg" }
  },
  { 
    id: 8, 
    title: "Lithium-Ion Battery Packs", 
    category: "Electronics",
    supplier: "NeoEnergy Corp", 
    location: "South Korea",
    price: "$85.00", 
    moq: "100 Units", 
    image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=800",
    tiers: [
        { range: "100+ Units", price: "$105.00" },
        { range: "500+ Units", price: "$95.00" },
        { range: "2000+ Units", price: "$85.00" }
    ],
    specs: { capacity: "100Ah", voltage: "12V", cycleLife: "2000+", bms: "Integrated", chemistry: "LiFePO4", weight: "12kg" }
  },
  { 
    id: 9, 
    title: "Cold Pressed Olive Oil", 
    category: "Agriculture",
    supplier: "Mediterranean Groves", 
    location: "Greece",
    price: "$9.20", 
    moq: "200L", 
    image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=800",
    tiers: [
        { range: "200L+", price: "$11.50" },
        { range: "1000L+", price: "$10.20" },
        { range: "5000L+", price: "$9.20" }
    ],
    specs: { acidity: "<0.3%", origin: "Peloponnese", harvest: "2025", type: "Extra Virgin", filter: "Natural", packaging: "Flexitank/Tin" }
  },
  { 
    id: 10, 
    title: "Recycled Denim Rolls", 
    category: "Textiles",
    supplier: "EcoWeave Solutions", 
    location: "Turkey",
    price: "$12.50", 
    moq: "50 Rolls", 
    image: "https://images.unsplash.com/photo-1582733711386-2131a1fe3932?w=800",
    tiers: [
        { range: "50+ Rolls", price: "$15.00" },
        { range: "200+ Rolls", price: "$13.50" },
        { range: "1000+ Rolls", price: "$12.50" }
    ],
    specs: { content: "70% Recycled Cotton", weight: "12oz", stretch: "2%", width: "160cm", dye: "Indigo Synthetic", finish: "Sanforized" }
  },
  { 
    id: 11, 
    title: "Hydraulic Excavator Parts", 
    category: "Machinery",
    supplier: "IronWorks Global", 
    location: "USA",
    price: "$240.00", 
    moq: "15 Units", 
    image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800",
    tiers: [
        { range: "15+ Units", price: "$290.00" },
        { range: "50+ Units", price: "$265.00" },
        { range: "150+ Units", price: "$240.00" }
    ],
    specs: { hardness: "450-500 HBW", material: "Boron Steel", compat: "Cat/Komatsu", type: "Heavy Duty", cert: "ISO 9001", finish: "Powder Coated" }
  },
  { 
    id: 12, 
    title: "Madagascar Vanilla Beans", 
    category: "Agriculture",
    supplier: "Island Spice Co.", 
    location: "Madagascar",
    price: "$120.00", 
    moq: "5kg", 
    image: "https://images.unsplash.com/photo-1626120032224-65f21796eeed?w=800",
    tiers: [
        { range: "5kg+", price: "$145.00" },
        { range: "25kg+", price: "$132.00" },
        { range: "100kg+", price: "$120.00" }
    ],
    specs: { length: "16-18cm", moisture: "30-35%", vanillin: "1.8%", grade: "Black Gourmet", aroma: "Floral/Woody", packaging: "Vacuum Bags" }
  },
  { 
    id: 13, 
    title: "Automated Packaging System", 
    category: "Machinery",
    supplier: "PackFlow Systems", 
    location: "Japan",
    price: "$8,900", 
    moq: "1 Unit", 
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800",
    tiers: [
        { range: "1 Unit", price: "$9,800" },
        { range: "5 Units", price: "$9,200" },
        { range: "10+ Units", price: "$8,900" }
    ],
    specs: { speed: "60ppm", filmWidth: "420mm", bagLength: "350mm", power: "3.5kW", material: "SUS304", accuracy: "±1g" }
  },
  { 
    id: 14, 
    title: "Smartphone Logic Boards", 
    category: "Electronics",
    supplier: "Shenzhen Tech", 
    location: "China",
    price: "$18.50", 
    moq: "1000 Units", 
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800",
    tiers: [
        { range: "1000+ Units", price: "$22.00" },
        { range: "5000+ Units", price: "$19.80" },
        { range: "20000+ Units", price: "$18.50" }
    ],
    specs: { chipset: "Octa-Core", ram: "8GB LPDDR5", layer: "12-Layer PCB", cert: "RoHS/CE", testing: "100% AOI", storage: "UFS 3.1 Support" }
  },
  { 
    id: 15, 
    title: "Industrial Air Compressors", 
    category: "Machinery",
    supplier: "AirForce Pneumatics", 
    location: "Italy",
    price: "$1,250", 
    moq: "5 Units", 
    image: "https://images.unsplash.com/photo-1597430302648-24d69b4d0b8e?w=800",
    tiers: [
        { range: "5 Units", price: "$1,500" },
        { range: "15 Units", price: "$1,380" },
        { range: "50+ Units", price: "$1,250" }
    ],
    specs: { pressure: "10 Bar", flowRate: "3.5m³/min", noise: "68dB", motor: "IP55", tank: "500L", cooling: "Air Cooled" }
  }
];

export default function DiscoverPage() {
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [activeCategory, setActiveCategory] = useState("All");
  const isLoggedIn = false;

  const handleNegotiation = () => {
    if (!isLoggedIn) {
      window.location.href = "/register";
    } else {
      console.log("Starting negotiation...");
    }
  };

  const filteredProducts = activeCategory === "All" 
    ? productsData 
    : productsData.filter(p => p.category === activeCategory);

  // --- PRODUCT DETAIL VIEW ---
  if (selectedProduct) {
    return (
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="max-w-6xl mx-auto px-6 pb-20">
        <button onClick={() => setSelectedProduct(null)} className="flex items-center gap-2 text-slate-400 font-bold text-xs uppercase tracking-widest mb-8 hover:text-[#0077b6] transition-colors">
            <ChevronLeft size={16}/> Back to Explore
        </button>

        <div className="grid lg:grid-cols-2 gap-16 mb-20">
            <div className="space-y-4">
                <div className="rounded-[2.5rem] overflow-hidden bg-slate-100 aspect-[4/3] shadow-inner">
                    <img src={selectedProduct.image} className="w-full h-full object-cover" alt={selectedProduct.title} />
                </div>
                <div className="grid grid-cols-4 gap-4">
                    {[1,2,3,4].map(i => <div key={i} className="aspect-square bg-slate-50 rounded-2xl border border-slate-100 shadow-sm"></div>)}
                </div>
            </div>

            <div>
                <div className="flex items-center gap-3 mb-4">
                    <span className="flex items-center gap-1 bg-blue-50 text-[#0077b6] px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
                        <BadgeCheck size={12}/> Verified Supplier
                    </span>
                    <span className="text-slate-300 text-[10px] font-bold uppercase">• {selectedProduct.category}</span>
                </div>
                <h1 className="text-4xl font-black text-[#001d3d] mb-2">{selectedProduct.title}</h1>
                <p className="text-slate-400 text-sm font-bold mb-8">
                  Supplied by <span className="text-[#0077b6] underline cursor-pointer">{selectedProduct.supplier}</span> 📍 {selectedProduct.location}
                </p>

                <div className="bg-slate-50/50 rounded-[2rem] p-8 border border-slate-100 mb-8">
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-4">Volume Pricing Tiers</p>
                    <div className="grid grid-cols-3 gap-4">
                        {selectedProduct.tiers.map((tier: any, i: number) => (
                            <div key={i} className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
                                <p className="text-[9px] font-black text-slate-400 uppercase mb-1">{tier.range}</p>
                                <p className="text-xl font-black text-[#0077b6]">{tier.price}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="flex gap-4 mb-8">
                    <div className="flex-1">
                        <p className="text-[10px] font-black uppercase mb-2 ml-2 text-slate-400">Enquiry Quantity</p>
                        <input type="number" defaultValue={parseInt(selectedProduct.moq)} className="w-full bg-white border border-slate-200 rounded-2xl py-4 px-6 font-black text-[#001d3d] focus:ring-2 ring-blue-100 outline-none" />
                    </div>
                    <div className="flex-1 bg-blue-50/50 border border-blue-100 rounded-2xl p-4 flex flex-col justify-center">
                        <p className="text-[9px] font-black text-[#0077b6] uppercase mb-1 text-center">Estimated Total</p>
                        <p className="text-2xl font-black text-[#001d3d] text-center">$1,250</p>
                    </div>
                </div>

                <button 
                    onClick={handleNegotiation}
                    className="w-full bg-[#001d3d] text-white py-6 rounded-2xl font-black uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-[#003566] shadow-xl shadow-blue-900/10 transition-all"
                >
                    <MessageCircle size={20}/> Open Negotiation
                </button>
            </div>
        </div>

        {/* --- TECHNICAL DATA SHEET --- */}
        <div className="border-t border-slate-100 pt-12">
            <div className="flex gap-10 border-b border-slate-100 mb-10 overflow-x-auto pb-4 scrollbar-hide">
                {["Product Specifications", "Compliance & Certifications", "Trade Policies"].map((tab, i) => (
                    <button key={i} className={`whitespace-nowrap text-[11px] font-black uppercase tracking-widest pb-4 ${i === 0 ? "text-[#0077b6] border-b-2 border-[#0077b6]" : "text-slate-400"}`}>{tab}</button>
                ))}
            </div>
            <div className="bg-slate-50/30 border border-slate-100 rounded-[2.5rem] p-12">
                <h3 className="text-2xl font-black text-[#001d3d] mb-10">Technical Data Sheet</h3>
                <div className="grid md:grid-cols-3 gap-8">
                    {Object.entries(selectedProduct.specs).map(([key, value]: any) => (
                        <div key={key} className="bg-white p-6 rounded-2xl border border-slate-50 shadow-sm hover:shadow-md transition-shadow">
                            <p className="text-[9px] font-black text-slate-300 uppercase mb-2 tracking-widest">
                              {key.replace(/([A-Z])/g, ' $1').trim()}
                            </p>
                            <p className="text-sm font-black text-[#001d3d]">{value}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
      </motion.div>
    );
  }

  // --- GRID VIEW ---
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-[1400px] mx-auto px-8 pb-20">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-black text-[#001d3d] mb-4 tracking-tighter">Discover Global Goods</h2>
        <p className="text-slate-400 font-medium">Browse verified wholesale products from across the globe.</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Sidebar */}
        <aside className="w-full lg:w-72 flex-shrink-0">
          <div className="bg-white border border-slate-100 rounded-[2.5rem] p-8 h-fit shadow-sm sticky top-32">
            <h4 className="font-black text-[12px] uppercase tracking-widest text-[#001d3d] mb-8 flex items-center gap-2">
              <SlidersHorizontal size={16} className="text-[#0077b6]"/> Categories
            </h4>
            <div className="space-y-2">
              {["All", "Textiles", "Agriculture", "Electronics", "Machinery"].map(cat => (
                <button 
                  key={cat} 
                  onClick={() => setActiveCategory(cat)}
                  className={`block w-full text-left px-5 py-3 rounded-xl text-sm font-black transition-all ${
                    activeCategory === cat 
                    ? 'bg-blue-50 text-[#0077b6] shadow-sm' 
                    : 'text-slate-400 hover:bg-slate-50 hover:text-[#001d3d]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Grid */}
        <div className="flex-1">
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredProducts.map(p => (
                <motion.div 
                  layout
                  key={p.id} 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  onClick={() => setSelectedProduct(p)} 
                  className="bg-white border border-slate-100 rounded-[2.5rem] p-4 shadow-sm hover:shadow-xl transition-all cursor-pointer group"
                >
                  <div className="h-56 rounded-[2rem] overflow-hidden mb-6 relative">
                    <img src={p.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt={p.title} />
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full flex items-center gap-1">
                      <MapPin size={10} className="text-[#0077b6]" />
                      <span className="text-[9px] font-black text-[#001d3d] uppercase">{p.location}</span>
                    </div>
                  </div>
                  <p className="text-[#0077b6] font-black text-[9px] uppercase tracking-widest mb-2">{p.category}</p>
                  <h3 className="text-xl font-black text-[#001d3d] mb-1 line-clamp-1">{p.title}</h3>
                  <p className="text-[10px] font-bold text-slate-400 uppercase mb-6">By {p.supplier}</p>
                  <div className="flex justify-between items-end pt-6 border-t border-slate-50">
                    <div>
                      <p className="text-[9px] font-bold text-slate-400 uppercase mb-1">Price</p>
                      <p className="text-2xl font-black text-[#001d3d]">{p.price}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[9px] font-bold text-slate-400 uppercase mb-1">MOQ</p>
                      <p className="text-sm font-black text-[#001d3d]">{p.moq}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.div>
  );
}