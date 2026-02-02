
import React, { useState, useEffect, useMemo } from 'react';
import { Product, CartItem } from './types';
import { saveOrderToFirestore } from './firebaseService';

// Original Product Data
const productsData: Record<string, Product[]> = {
  apple: [
    {id: 1, name: "iPhone 15 Pro Max", price: 1850000, image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500&auto=format", badge: "الأكثر طلباً"},
    {id: 2, name: "Apple Watch Series 9", price: 520000, image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=500&auto=format", badge: "الأكثر مبيعاً"},
    {id: 3, name: "AirPods Pro 2", price: 310000, image: "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=500&auto=format", badge: "تخفيض 15%"},
    {id: 4, name: "iPad Pro 12.9 M2", price: 1250000, image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500&auto=format", badge: "جديد"},
    {id: 5, name: "MacBook Pro 14 M3", price: 2450000, image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&auto=format", badge: "الأحدث"},
    {id: 6, name: "Apple Vision Pro", price: 4800000, image: "https://images.unsplash.com/photo-1700064760148-ec5b5b52f6b3?w=500&auto=format", badge: "متطور"},
    {id: 7, name: "شاحن Apple 20W", price: 35000, image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=500&auto=format", badge: ""},
    {id: 8, name: "كابل Apple USB-C", price: 25000, image: "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=500&auto=format", badge: "الأفضل"}
  ],
  samsung: [
    {id: 9, name: "Galaxy S24 Ultra", price: 1650000, image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500&auto=format", badge: "الأحدث"},
    {id: 10, name: "Galaxy Watch 6", price: 285000, image: "https://images.unsplash.com/photo-1610671914904-5d97d759cd7a?w=500&auto=format", badge: "جديد"},
    {id: 11, name: "Samsung Buds 2 Pro", price: 195000, image: "https://images.unsplash.com/photo-1612197527278-4caa7c35a3c4?w=500&auto=format", badge: ""},
    {id: 12, name: "Galaxy Tab S9", price: 850000, image: "https://images.unsplash.com/photo-1561154463-57b5c3a38d04?w=500&auto=format", badge: "متقدم"},
    {id: 13, name: "Galaxy Z Fold 5", price: 2250000, image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=500&auto=format", badge: "متطور"},
    {id: 14, name: "شاحن سامسونج 25W", price: 30000, image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=500&auto=format", badge: ""},
    {id: 15, name: "Samsung Wireless Pad", price: 45000, image: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=500&auto=format", badge: "سريع"}
  ],
  gaming: [
    {id: 16, name: "PlayStation 5 Pro", price: 850000, image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=500&auto=format", badge: "أحدث إصدار"},
    {id: 17, name: "Xbox Series X", price: 780000, image: "https://images.unsplash.com/photo-1605901309584-818e25960a8f?w=500&auto=format", badge: "Game Pass"},
    {id: 18, name: "Nintendo Switch OLED", price: 650000, image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=500&auto=format", badge: "محمول"},
    {id: 19, name: "Gaming PC RTX 4080", price: 3800000, image: "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=500&auto=format", badge: "4K Gaming"}
  ],
  accessories: [
    {id: 20, name: "باور بانك Anker 20,000mAh", price: 55000, image: "https://images.unsplash.com/photo-1609592424089-9890374108e7?w=500&auto=format", badge: "الأكثر مبيعاً"},
    {id: 21, name: "كابل Type-C سريع", price: 15000, image: "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=500&auto=format", badge: "عرض خاص"},
    {id: 22, name: "حامل هاتف سيارة", price: 20000, image: "https://images.unsplash.com/photo-1603383928972-9cbb15b8e00d?w=500&auto=format", badge: ""},
    {id: 23, name: "محول HDMI إلى USB-C", price: 25000, image: "https://images.unsplash.com/photo-1586816879363-db8b7b7fa8bc?w=500&auto=format", badge: "محمي"},
    {id: 24, name: "حافظة أبل سليكون", price: 18000, image: "https://images.unsplash.com/photo-1606107099421-0b0c5e87c8f1?w=500&auto=format", badge: "الأفضل"},
    {id: 25, name: "Sony WH-1000XM5", price: 385000, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format", badge: "قوي"},
    {id: 26, name: "JBL Flip 6", price: 95000, image: "https://images.unsplash.com/photo-1605464315542-bda3e2f4c6c6?w=500&auto=format", badge: "مقاوم للماء"}
  ],
  tech: [
    {id: 27, name: "Tesla Optimus Robot", price: 15000000, image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=500&auto=format", badge: "روبوت بشري"},
    {id: 28, name: "AI Assistant Glasses", price: 850000, image: "https://images.unsplash.com/photo-1543512214-318c7553f230?w=500&auto=format", badge: "نظارات ذكية"},
    {id: 29, name: "Smart Fridge AI", price: 2800000, image: "https://images.unsplash.com/photo-1584568694241-45c009b0e114?w=500&auto=format", badge: "ثلاجة ذكية"},
    {id: 30, name: "VR Gaming Headset Pro", price: 1250000, image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=500&auto=format", badge: "واقع افتراضي"}
  ]
};

const App: React.FC = () => {
  // State
  const [cart, setCart] = useState<Record<string, CartItem>>(() => {
    const saved = localStorage.getItem('mousaCart');
    return saved ? JSON.parse(saved) : {};
  });
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [customerData, setCustomerData] = useState({
    name: '',
    address: '',
    phone: '',
    notes: ''
  });
  const [isProcessing, setIsProcessing] = useState(false);

  // Persistence
  useEffect(() => {
    localStorage.setItem('mousaCart', JSON.stringify(cart));
  }, [cart]);

  // Derived Values
  // Fix: Explicitly cast Object.values(cart) to CartItem[] to prevent 'unknown' type inference errors
  const totalAmount = useMemo(() => {
    return (Object.values(cart) as CartItem[]).reduce((sum, item) => sum + (item.price * item.quantity), 0);
  }, [cart]);

  // Fix: Explicitly cast Object.values(cart) to CartItem[] to prevent 'unknown' type inference errors
  const itemCount = useMemo(() => {
    return (Object.values(cart) as CartItem[]).reduce((sum, item) => sum + item.quantity, 0);
  }, [cart]);

  // Handlers
  const addToCart = (product: Product) => {
    const cartItemId = `item_${product.id}`;
    setCart(prev => ({
      ...prev,
      [cartItemId]: prev[cartItemId] 
        ? { ...prev[cartItemId], quantity: prev[cartItemId].quantity + 1 }
        : { ...product, quantity: 1 }
    }));
    alert(`تمت إضافة "${product.name}" إلى السلة`);
  };

  const removeFromCart = (itemId: string) => {
    setCart(prev => {
      const newCart = { ...prev };
      delete newCart[itemId];
      return newCart;
    });
  };

  const clearCart = () => {
    if (confirm('هل تريد حذف سلة التسوق بالكامل؟')) {
      setCart({});
      setIsModalOpen(false);
    }
  };

  const sendWhatsAppOrder = async () => {
    if (!customerData.name || !customerData.address) {
      alert('❗ الرجاء إدخال الاسم والعنوان الكامل');
      return;
    }

    setIsProcessing(true);

    try {
      // 1. Sync to Firestore (Requirement 2 & 3)
      await saveOrderToFirestore({
        customer: customerData,
        // Fix: Explicitly cast Object.values(cart) to CartItem[]
        items: Object.values(cart) as CartItem[],
        totalAmount: totalAmount
      });

      // 2. Format WhatsApp Message
      let message = `🛒 *طلب جديد - متجر موسى*\n\n`;
      message += `👤 *العميل:* ${customerData.name}\n`;
      message += `📍 *العنوان:* ${customerData.address}\n`;
      if (customerData.phone) message += `📱 *الهاتف:* ${customerData.phone}\n`;
      
      message += `\n📦 *الطلبيات:*\n`;
      // Fix: Explicitly cast Object.values(cart) to CartItem[] to avoid property access on 'unknown'
      (Object.values(cart) as CartItem[]).forEach(item => {
        message += `\n• ${item.name}\n  العدد: ${item.quantity} | السعر: ${item.price.toLocaleString()} د.ع\n`;
      });
      
      message += `\n💰 *المجموع:* ${totalAmount.toLocaleString()} دينار عراقي\n`;
      if (customerData.notes) message += `\n📝 *ملاحظات:* ${customerData.notes}\n`;
      message += `\n🚚 *التوصيل:* داخل بغداد خلال 24 ساعة\n`;
      message += `💳 *الدفع:* عند الاستلام\n`;
      
      window.open(`https://wa.me/9647717538315?text=${encodeURIComponent(message)}`, '_blank');
      
      // 3. Cleanup
      setCart({});
      setIsModalOpen(false);
      setCustomerData({ name: '', address: '', phone: '', notes: '' });
      alert('✅ تم إرسال طلبك بنجاح وحفظه في النظام!');
    } catch (error) {
      alert('حدث خطأ أثناء حفظ الطلب. يرجى المحاولة مرة أخرى.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen pb-24">
      {/* Header */}
      <header className="bg-gradient-to-br from-blue-800 to-blue-900 text-white py-6 text-center shadow-lg">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold mb-1">متجر موسى للإلكترونيات</h1>
          <p className="text-sm opacity-90 mb-2">📍 بغداد - الكرادة | 🚚 توصيل سريع | 💳 دفع عند الاستلام</p>
          <div className="flex justify-center gap-6 text-sm">
            <div className="flex items-center gap-2">
              <i className="fas fa-phone text-blue-400"></i>
              <span>+964 771 753 8315</span>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Banner */}
      <section className="container mx-auto px-4 mt-8">
        <div className="bg-white p-8 text-center rounded-2xl border border-slate-200 shadow-sm max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-blue-700 mb-2">🚀 أفضل المنتجات التقنية</h2>
          <p className="text-slate-600">اكتشف أحدث الأجهزة الإلكترونية الأصلية مع ضمان الفحص قبل الدفع والتوصيل السريع</p>
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 mt-8 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl">
        {[
          { icon: 'fa-check-circle', title: 'منتجات أصلية', desc: '100% ضمان المصنع' },
          { icon: 'fa-search', title: 'فحص مجاني', desc: 'افحص قبل الدفع' },
          { icon: 'fa-truck', title: 'توصيل سريع', desc: 'بغداد 24 ساعة' },
          { icon: 'fa-exchange-alt', title: 'استبدال', desc: '7 أيام للخلل' }
        ].map((f, i) => (
          <div key={i} className="bg-white p-4 rounded-xl text-center border border-slate-200 hover:-translate-y-1 transition-transform">
            <i className={`fas ${f.icon} text-emerald-500 text-2xl mb-2 block`}></i>
            <h4 className="font-semibold text-sm mb-1">{f.title}</h4>
            <p className="text-xs text-slate-500">{f.desc}</p>
          </div>
        ))}
      </section>

      {/* Main Content */}
      <main className="container mx-auto px-4 mt-12">
        <section className="text-center mb-8">
          <h2 className="text-2xl font-bold text-blue-800 border-b-4 border-emerald-500 inline-block pb-1">منتجاتنا المتوفرة</h2>
        </section>

        {/* Category Tabs */}
        <div className="flex justify-center flex-wrap gap-2 mb-8">
          {['all', 'apple', 'samsung', 'gaming', 'accessories', 'tech'].map(cat => (
            <button 
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm transition-all ${
                activeCategory === cat 
                ? 'bg-blue-800 text-white shadow-md' 
                : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
              }`}
            >
              {cat === 'all' ? 'الكل' : cat === 'apple' ? 'أبل' : cat === 'samsung' ? 'سامسونج' : cat === 'gaming' ? 'أجهزة' : cat === 'accessories' ? 'إكسسوارات' : 'تقنيات حديثة'}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="space-y-12">
          {Object.entries(productsData).map(([key, products]) => (
            (activeCategory === 'all' || activeCategory === key) && (
              <div key={key}>
                <h3 className="text-xl font-bold text-blue-800 mb-6 pr-3 border-r-4 border-blue-800">
                  {key === 'apple' ? '📱 منتجات أبل' : key === 'samsung' ? '📱 منتجات سامسونج' : key === 'gaming' ? '🎮 أجهزة متنوعة' : key === 'accessories' ? '🎧 إكسسوارات' : '🚀 تقنيات حديثة'}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {products.map(product => (
                    <div key={product.id} className="bg-white rounded-2xl p-4 border border-slate-200 hover:shadow-xl transition-all group relative">
                      {product.badge && (
                        <span className="absolute top-3 right-3 bg-emerald-500 text-white text-[10px] font-bold px-2 py-1 rounded-full z-10 shadow-sm">
                          {product.badge}
                        </span>
                      )}
                      <div className="aspect-square mb-4 overflow-hidden rounded-xl">
                        <img 
                          src={product.image} 
                          alt={product.name} 
                          className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                        />
                      </div>
                      <h4 className="font-bold text-slate-800 mb-2 h-10 line-clamp-2">{product.name}</h4>
                      <p className="text-xl font-black text-blue-700 mb-4">{product.price.toLocaleString()} د.ع</p>
                      <button 
                        onClick={() => addToCart(product)}
                        className="w-full bg-blue-700 hover:bg-blue-800 text-white py-2.5 rounded-lg flex items-center justify-center gap-2 transition-colors"
                      >
                        <i className="fas fa-cart-plus"></i> أضف للسلة
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )
          ))}
        </div>
      </main>

      {/* Cart Summary (Sticky Bottom) */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t-2 border-blue-800 p-4 shadow-2xl z-40 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="text-slate-800">
          <span className="font-semibold">المجموع: </span>
          <span className="text-2xl font-black text-blue-800">{totalAmount.toLocaleString()}</span>
          <span className="text-sm ml-1 text-slate-500">د.ع</span>
          <span className="text-xs bg-slate-100 px-2 py-1 rounded-md mr-2">({itemCount} منتج)</span>
        </div>
        <button 
          disabled={itemCount === 0}
          onClick={() => setIsModalOpen(true)}
          className={`px-8 py-3 rounded-xl font-bold flex items-center gap-2 transition-all ${
            itemCount === 0 ? 'bg-slate-300 cursor-not-allowed' : 'bg-emerald-500 hover:bg-emerald-600 text-white shadow-lg'
          }`}
        >
          <i className="fab fa-whatsapp"></i> إتمام الطلب
        </button>
      </div>

      {/* Cart Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/70 z-[100] flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg rounded-3xl p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center border-b pb-4 mb-4">
              <h3 className="text-xl font-bold text-blue-800 flex items-center gap-2">
                <i className="fas fa-shopping-cart"></i> سلة التسوق
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-2xl text-slate-400 hover:text-slate-600">
                &times;
              </button>
            </div>

            {/* Cart Items List */}
            <div className="space-y-3 mb-6 border border-slate-100 p-3 rounded-2xl max-h-48 overflow-y-auto">
              {/* Fix: Explicitly cast Object.entries(cart) to [string, CartItem][] to prevent property access on 'unknown' */}
              {(Object.entries(cart) as [string, CartItem][]).map(([key, item]) => (
                <div key={key} className="flex justify-between items-center p-2 bg-slate-50 rounded-xl">
                  <div>
                    <p className="font-bold text-sm text-slate-800">{item.name}</p>
                    <p className="text-[10px] text-slate-500">{item.price.toLocaleString()} د.ع للقطعة</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="bg-white px-3 py-1 rounded-lg text-xs font-bold shadow-sm">{item.quantity}</span>
                    <button onClick={() => removeFromCart(key)} className="text-red-500 hover:text-red-600">
                      <i className="fas fa-trash"></i>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Customer Form */}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-bold mb-1">👤 الاسم الكامل *</label>
                <input 
                  type="text" 
                  value={customerData.name}
                  onChange={(e) => setCustomerData({...customerData, name: e.target.value})}
                  className="w-full p-3 border rounded-xl bg-slate-50 focus:ring-2 focus:ring-blue-500 outline-none" 
                  placeholder="أدخل اسمك الثلاثي"
                />
              </div>
              <div>
                <label className="block text-sm font-bold mb-1">📍 العنوان *</label>
                <input 
                  type="text" 
                  value={customerData.address}
                  onChange={(e) => setCustomerData({...customerData, address: e.target.value})}
                  className="w-full p-3 border rounded-xl bg-slate-50 focus:ring-2 focus:ring-blue-500 outline-none" 
                  placeholder="المحافظة، المدينة، الحي"
                />
              </div>
              <div>
                <label className="block text-sm font-bold mb-1">📱 رقم الهاتف</label>
                <input 
                  type="tel" 
                  value={customerData.phone}
                  onChange={(e) => setCustomerData({...customerData, phone: e.target.value})}
                  className="w-full p-3 border rounded-xl bg-slate-50 focus:ring-2 focus:ring-blue-500 outline-none" 
                  placeholder="+964 XXX XXX XXXX (اختياري)"
                />
              </div>
              <div>
                <label className="block text-sm font-bold mb-1">📝 ملاحظات</label>
                <textarea 
                  value={customerData.notes}
                  onChange={(e) => setCustomerData({...customerData, notes: e.target.value})}
                  className="w-full p-3 border rounded-xl bg-slate-50 focus:ring-2 focus:ring-blue-500 outline-none" 
                  placeholder="أوقات التوصيل المناسبة، إلخ..."
                  rows={2}
                />
              </div>
            </div>

            {/* Modal Actions */}
            <div className="flex flex-col gap-3 mt-8">
              <button 
                disabled={isProcessing}
                onClick={sendWhatsAppOrder}
                className="w-full py-4 bg-emerald-500 hover:bg-emerald-600 text-white rounded-2xl font-bold text-lg flex items-center justify-center gap-2 shadow-lg disabled:opacity-50"
              >
                {isProcessing ? (
                  <i className="fas fa-spinner fa-spin"></i>
                ) : (
                  <i className="fab fa-whatsapp"></i>
                )}
                تأكيد وإرسال الطلب
              </button>
              <button onClick={clearCart} className="text-slate-500 hover:text-red-500 text-sm flex items-center justify-center gap-1">
                <i className="fas fa-trash text-[10px]"></i> حذف السلة
              </button>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 text-sm font-semibold">
                مواصلة التسوق
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-slate-900 text-white text-center py-10 mt-12 px-4">
        <div className="container mx-auto">
          <p className="opacity-70 text-sm mb-2">© 2024 متجر موسى للإلكترونيات. جميع الحقوق محفوظة.</p>
          <p className="opacity-70 text-sm">📍 بغداد - الكرادة | 📞 +964 771 753 8315 | 🕒 10 ص - 11 م</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
