const categories = ["Energy", "Machinery", "PPE", "Raw Materials", "Electronics"];
const images = [
  "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1579450841234-49135814c444?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1537462715879-360eeb61a0ad?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1584622781564-1d9876a13d00?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=800"
];

export const ALL_PRODUCTS = Array.from({ length: 60 }).map((_, i) => {
  const cat = categories[i % categories.length];
  return {
    id: i + 1,
    name: `${cat} Unit #${100 + i}`,
    category: cat,
    grade: i % 2 === 0 ? "Industrial Grade" : "Premium Tier",
    leadTime: `${(i % 10) + 5} Days`,
    img: images[i % images.length],
    sku: `SKU-MOD-${1000 + i}`,
    description: "High-performance industrial equipment optimized for 2025 manufacturing standards."
  };
});