"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Plus, MoreVertical, Trash2, Edit3, 
  Package, X, LayoutGrid, Check 
} from "lucide-react";

export default function ManageInventory() {
  // 1. STATE FOR PRODUCTS
  const [products, setProducts] = useState([
    { id: 1, name: "High-Density Connectors", cat: "ELECTRONICS", stock: 1420, price: 12.50 },
    { id: 2, name: "Grade A Steel Plates", cat: "RAW MATERIALS", stock: 85, price: 45.00 },
    { id: 3, name: "Industrial Cooling Fans", cat: "MACHINERY", stock: 530, price: 210.00 }
  ]);

  // 2. STATE FOR MODAL & MENUS
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<number | null>(null);
  const [newProduct, setNewProduct] = useState({ name: "", cat: "MACHINERY", stock: "", price: "" });

  // 3. HANDLERS
  const addProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const product = {
      id: Date.now(),
      name: newProduct.name,
      cat: newProduct.cat,
      stock: parseInt(newProduct.stock),
      price: parseFloat(newProduct.price)
    };
    setProducts([...products, product]);
    setIsModalOpen(false); // Close modal
    setNewProduct({ name: "", cat: "MACHINERY", stock: "", price: "" }); // Reset
  };

  const deleteProduct = (id: number) => {
    setProducts(products.filter(p => p.id !== id));
    setActiveMenu(null);
  };

  return (
    <div className="min-h-screen bg-[#020617] text-white p-12">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-16">
        <div>
          <h1 className="text-6xl font-black italic tracking-tighter uppercase leading-none">
            Manage <span className="text-orange-500 underline decoration-white/10 underline-offset-8">Inventory</span>
          </h1>
          <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.4em] mt-4">Active Factory Output & SKU Control</p>
        </div>
        
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-orange-500 hover:bg-orange-600 px-8 py-4 rounded-2xl flex items-center gap-3 shadow-2xl shadow-orange-500/20 transition-all group"
        >
          <Plus size={20} className="group-hover:rotate-90 transition-transform" />
          <span className="text-[10px] font-black uppercase tracking-widest">Add New Product</span>
        </button>
      </div>

      {/* TABLE */}
      <div className="bg-[#0a0f18] border border-white/5 rounded-[3rem] overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-white/5 text-[10px] font-black text-slate-500 uppercase tracking-widest">
              <th className="p-8">Product Identity</th>
              <th className="p-8">Category</th>
              <th className="p-8">Stock Status</th>
              <th className="p-8">Unit Price</th>
              <th className="p-8 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} className="border-b border-white/5 group hover:bg-white/[0.02] transition-colors">
                <td className="p-8">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center group-hover:bg-orange-500/10 group-hover:text-orange-500 transition-colors">
                      <Package size={20} />
                    </div>
                    <div>
                      <p className="font-bold text-sm">{p.name}</p>
                      <p className="text-[9px] text-slate-500 font-bold tracking-tighter uppercase">MOD-{p.id.toString().slice(-4)}</p>
                    </div>
                  </div>
                </td>
                <td className="p-8"><span className="text-[10px] font-black text-slate-400">{p.cat}</span></td>
                <td className="p-8">
                  <span className={`text-[10px] font-black ${p.stock < 100 ? 'text-rose-500' : 'text-emerald-500'}`}>
                    {p.stock} UNITS {p.stock < 100 && "⚠️"}
                  </span>
                </td>
                <td className="p-8 font-black text-orange-500">${p.price.toFixed(2)}</td>
                <td className="p-8 text-right relative">
                  <button 
                    onClick={() => setActiveMenu(activeMenu === p.id ? null : p.id)}
                    className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                  >
                    <MoreVertical size={20} />
                  </button>
                  
                  {/* --- THE THREE DOTS MENU --- */}
                  <AnimatePresence>
                    {activeMenu === p.id && (
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.9, y: 10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="absolute right-8 top-16 w-48 bg-slate-900 border border-white/10 rounded-2xl shadow-2xl z-50 p-2 overflow-hidden"
                      >
                        <button className="w-full flex items-center gap-3 px-4 py-3 text-[10px] font-black uppercase text-slate-300 hover:bg-white/5 hover:text-white rounded-xl transition-all">
                          <Edit3 size={14} /> Edit SKU
                        </button>
                        <button 
                          onClick={() => deleteProduct(p.id)}
                          className="w-full flex items-center gap-3 px-4 py-3 text-[10px] font-black uppercase text-rose-500 hover:bg-rose-500/10 rounded-xl transition-all"
                        >
                          <Trash2 size={14} /> Remove Item
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* --- THE ADD PRODUCT MODAL --- */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }}
              className="relative bg-[#0a0f18] border border-white/10 w-full max-w-lg rounded-[3rem] p-12 shadow-3xl"
            >
              <h2 className="text-3xl font-black italic uppercase mb-8">New <span className="text-orange-500">Identity</span></h2>
              <form onSubmit={addProduct} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[9px] font-black uppercase tracking-widest text-slate-500 ml-4">Product Name</label>
                  <input required value={newProduct.name} onChange={e => setNewProduct({...newProduct, name: e.target.value})} placeholder="e.g. Precision Gears" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm focus:border-orange-500 outline-none" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[9px] font-black uppercase tracking-widest text-slate-500 ml-4">Stock Units</label>
                    <input required type="number" value={newProduct.stock} onChange={e => setNewProduct({...newProduct, stock: e.target.value})} placeholder="0" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm focus:border-orange-500 outline-none" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[9px] font-black uppercase tracking-widest text-slate-500 ml-4">Price ($)</label>
                    <input required type="number" step="0.01" value={newProduct.price} onChange={e => setNewProduct({...newProduct, price: e.target.value})} placeholder="0.00" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm focus:border-orange-500 outline-none" />
                  </div>
                </div>
                <button className="w-full bg-white text-black py-6 rounded-2xl font-black uppercase text-xs tracking-widest hover:bg-orange-500 hover:text-white transition-all mt-4">
                  Register SKU to Chain
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}