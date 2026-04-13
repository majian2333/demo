import { useState } from 'react';
import { 
  Search, 
  ShoppingCart, 
  User, 
  ChevronRight, 
  ChevronLeft, 
  ArrowUpDown, 
  Home, 
  LayoutGrid, 
  MessageSquare, 
  ShoppingBag, 
  Globe, 
  Share2, 
  Smartphone, 
  QrCode,
  Play,
  Heart,
  Bell
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Mock data for products
const PRODUCTS = [
  {
    id: 1,
    name: "Sony WF-1000XM5 Noise Cancelling Earbuds",
    price: 1999,
    originalPrice: 2499,
    rating: 4.9,
    reviews: 1200,
    image: "https://picsum.photos/seed/earbuds1/400/400",
    tags: ["Noise Cancelling", "LDAC"],
    isNew: true
  },
  {
    id: 2,
    name: "Apple AirPods Pro (2nd Gen) with MagSafe",
    price: 1899,
    originalPrice: 1999,
    rating: 4.8,
    reviews: 3500,
    image: "https://picsum.photos/seed/earbuds2/400/400",
    tags: ["Spatial Audio", "H2 Chip"],
    isNew: false
  },
  {
    id: 3,
    name: "Bose QuietComfort Ultra Earbuds",
    price: 2299,
    originalPrice: 2699,
    rating: 4.9,
    reviews: 850,
    image: "https://picsum.photos/seed/earbuds3/400/400",
    tags: ["Best ANC", "Comfort"],
    isNew: true
  },
  {
    id: 4,
    name: "Sennheiser Momentum True Wireless 4",
    price: 2199,
    originalPrice: 2399,
    rating: 4.7,
    reviews: 420,
    image: "https://picsum.photos/seed/earbuds4/400/400",
    tags: ["Audiophile", "AptX"],
    isNew: false
  },
  {
    id: 5,
    name: "Jabra Elite 10 Gen 2 Earbuds",
    price: 1599,
    originalPrice: 1799,
    rating: 4.6,
    reviews: 600,
    image: "https://picsum.photos/seed/earbuds5/400/400",
    tags: ["Multipoint", "Dolby"],
    isNew: false
  }
];

export default function App() {
  const [searchQuery, setSearchQuery] = useState("TWS Earbuds");
  const [activeSort, setActiveSort] = useState("综合");

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Navigation Bar */}
      <nav className="bg-white/80 backdrop-blur-xl sticky top-0 z-50 border-b border-neutral-100 shadow-[0px_12px_32px_rgba(172,43,0,0.05)]">
        <div className="flex justify-between items-center px-4 md:px-6 py-3 w-full max-w-screen-2xl mx-auto">
          <div className="flex items-center gap-4 md:gap-8">
            <span className="text-xl md:text-2xl font-black italic text-primary tracking-tighter cursor-pointer">
              Digital Pulse
            </span>
            <div className="hidden lg:flex gap-6 font-headline text-sm font-medium">
              {["限时秒杀", "新品上架", "品牌专区", "全球购"].map((item) => (
                <a key={item} className="text-on-surface-variant hover:text-primary transition-colors duration-200" href="#">
                  {item}
                </a>
              ))}
            </div>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-xl mx-4 md:mx-8">
            <div className="relative group">
              <input 
                className="w-full bg-surface-container-high border-none rounded-full py-2.5 pl-10 pr-4 text-sm focus:ring-2 focus:ring-primary/20 transition-all outline-none" 
                placeholder="搜索脉动..." 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant w-4 h-4" />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-gradient-to-r from-primary to-primary-container text-white px-4 py-1.5 rounded-full text-xs font-bold hover:opacity-90 transition-opacity">
                搜索
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2 md:gap-4">
            <button className="p-2 text-on-surface-variant hover:text-primary transition-colors rounded-full hover:bg-surface">
              <ShoppingCart className="w-5 h-5" />
            </button>
            <button className="p-2 text-on-surface-variant hover:text-primary transition-colors rounded-full hover:bg-surface">
              <User className="w-5 h-5" />
            </button>
          </div>
        </div>
      </nav>

      <main className="flex-1 max-w-screen-2xl mx-auto px-4 md:px-6 py-6 md:py-8 w-full">
        {/* Breadcrumbs */}
        <div className="flex items-center gap-2 text-xs text-on-surface-variant mb-6 overflow-x-auto no-scrollbar whitespace-nowrap">
          <span>电子产品</span>
          <ChevronRight className="w-3 h-3" />
          <span>音频设备</span>
          <ChevronRight className="w-3 h-3" />
          <span className="text-on-surface font-semibold">真无线耳机</span>
          <span className="ml-4 text-outline-variant italic">找到 12,403 条结果</span>
        </div>

        {/* Filter Bar */}
        <section className="mb-8 space-y-4">
          <div className="bg-surface-container-low rounded-xl p-1 shadow-sm">
            <div className="bg-surface-container-lowest rounded-lg p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
              {/* Sorting Group */}
              <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
                {["综合", "销量", "信用", "价格"].map((sort) => (
                  <button 
                    key={sort}
                    onClick={() => setActiveSort(sort)}
                    className={`px-5 py-2 rounded-lg font-bold text-sm transition-all whitespace-nowrap flex items-center gap-1 ${
                      activeSort === sort 
                        ? "bg-primary text-white shadow-sm" 
                        : "text-on-surface-variant hover:bg-surface-container font-medium"
                    }`}
                  >
                    {sort}
                    {sort === "价格" && <ArrowUpDown className="w-3.5 h-3.5" />}
                  </button>
                ))}
              </div>

              {/* Filter Options */}
              <div className="flex items-center gap-4 border-t md:border-t-0 md:border-l border-outline-variant/20 pt-4 md:pt-0 md:pl-4">
                <div className="flex items-center gap-2">
                  <input className="w-20 bg-surface-container border-none rounded-md py-1.5 px-3 text-xs focus:ring-1 focus:ring-primary/30" placeholder="¥ Min" type="text"/>
                  <span className="text-outline-variant text-xs">-</span>
                  <input className="w-20 bg-surface-container border-none rounded-md py-1.5 px-3 text-xs focus:ring-1 focus:ring-primary/30" placeholder="¥ Max" type="text"/>
                </div>
                <div className="hidden md:block h-4 w-[1px] bg-outline-variant/20"></div>
                <label className="flex items-center gap-2 cursor-pointer group">
                  <input type="checkbox" className="w-4 h-4 rounded border-outline text-primary focus:ring-primary/30 cursor-pointer" />
                  <span className="text-xs font-medium text-on-surface-variant">包邮</span>
                </label>
              </div>
            </div>
          </div>

          {/* Suggestion Tags */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2">
            <span className="text-xs font-bold text-on-surface-variant mr-2 whitespace-nowrap">快捷标签：</span>
            <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full hover:bg-primary/20 transition-colors cursor-pointer whitespace-nowrap">主动降噪</span>
            {["蓝牙 5.3", "入耳式游戏", "IPX7 防水", "重低音"].map(tag => (
              <span key={tag} className="px-3 py-1 bg-surface-container-high text-on-surface-variant text-xs font-medium rounded-full hover:bg-surface-container-highest transition-colors cursor-pointer whitespace-nowrap">
                {tag}
              </span>
            ))}
          </div>
        </section>

        {/* Video Placeholder Section */}
        <div className="flex items-center gap-2 text-sm font-medium mb-4">
          <Play className="w-4 h-4 fill-current" />
          <span>视频</span>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
          {PRODUCTS.map((product) => (
            <motion.div 
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ y: -4 }}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all group cursor-pointer border border-neutral-100"
            >
              <div className="relative aspect-square overflow-hidden bg-neutral-50">
                <img 
                  src={product.image} 
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                {product.isNew && (
                  <span className="absolute top-3 left-3 bg-primary text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                    NEW
                  </span>
                )}
                <button className="absolute top-3 right-3 p-2 bg-white/80 backdrop-blur-md rounded-full text-on-surface-variant hover:text-primary transition-colors opacity-0 group-hover:opacity-100">
                  <Heart className="w-4 h-4" />
                </button>
              </div>
              <div className="p-4 space-y-2">
                <div className="flex gap-1">
                  {product.tags.map(tag => (
                    <span key={tag} className="text-[10px] text-primary bg-primary/5 px-1.5 py-0.5 rounded">
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-sm font-medium line-clamp-2 group-hover:text-primary transition-colors h-10">
                  {product.name}
                </h3>
                <div className="flex items-baseline gap-2">
                  <span className="text-lg font-bold text-primary">¥{product.price}</span>
                  <span className="text-xs text-outline-variant line-through">¥{product.originalPrice}</span>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-neutral-50">
                  <div className="flex items-center gap-1 text-[10px] text-on-surface-variant">
                    <span className="text-orange-500 font-bold">★ {product.rating}</span>
                    <span>({product.reviews})</span>
                  </div>
                  <button className="p-1.5 bg-surface-container-high rounded-lg hover:bg-primary hover:text-white transition-colors">
                    <ShoppingCart className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Pagination Section */}
        <section className="mt-16 flex flex-wrap justify-center items-center gap-2">
          <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-surface-container-high text-on-surface-variant hover:bg-primary hover:text-white transition-all">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-primary text-white font-bold">1</button>
          {[2, 3, 4].map(num => (
            <button key={num} className="w-10 h-10 flex items-center justify-center rounded-lg bg-white text-on-surface hover:bg-surface-container transition-all">
              {num}
            </button>
          ))}
          <span className="text-outline-variant px-2">...</span>
          <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-white text-on-surface hover:bg-surface-container transition-all">100</button>
          <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-surface-container-high text-on-surface-variant hover:bg-primary hover:text-white transition-all">
            <ChevronRight className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2 ml-0 md:ml-4 mt-4 md:mt-0">
            <span className="text-xs text-on-surface-variant">到第</span>
            <input className="w-12 h-10 bg-white border border-neutral-200 rounded-lg text-center text-sm focus:ring-1 focus:ring-primary/40 outline-none" type="text"/>
            <button className="h-10 px-4 bg-surface-container-high rounded-lg text-xs font-bold hover:bg-primary hover:text-white transition-all">
              确定
            </button>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-neutral-100 py-12 mt-20 border-t border-neutral-200">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 px-6 max-w-screen-2xl mx-auto">
          <div className="space-y-4">
            <h4 className="font-headline font-bold text-neutral-900">客户服务</h4>
            <div className="flex flex-col gap-2 text-xs text-neutral-500">
              <a className="hover:text-primary transition-colors" href="#">帮助中心</a>
              <a className="hover:text-primary transition-colors" href="#">订单查询</a>
              <a className="hover:text-primary transition-colors" href="#">退换货</a>
            </div>
          </div>
          <div className="space-y-4">
            <h4 className="font-headline font-bold text-neutral-900">商务服务</h4>
            <div className="flex flex-col gap-2 text-xs text-neutral-500">
              <a className="hover:text-primary transition-colors" href="#">入驻商城</a>
              <a className="hover:text-primary transition-colors" href="#">加盟计划</a>
              <a className="hover:text-primary transition-colors" href="#">物流服务</a>
            </div>
          </div>
          <div className="space-y-4">
            <h4 className="font-headline font-bold text-neutral-900">关于我们</h4>
            <div className="flex flex-col gap-2 text-xs text-neutral-500">
              <a className="hover:text-primary transition-colors" href="#">了解脉动</a>
              <a className="hover:text-primary transition-colors" href="#">服务协议</a>
              <a className="hover:text-primary transition-colors" href="#">隐私政策</a>
            </div>
          </div>
          <div className="space-y-4">
            <h4 className="font-headline font-bold text-neutral-900">联系我们</h4>
            <div className="flex gap-4">
              <Globe className="w-5 h-5 text-neutral-500 hover:text-primary cursor-pointer" />
              <Share2 className="w-5 h-5 text-neutral-500 hover:text-primary cursor-pointer" />
              <Smartphone className="w-5 h-5 text-neutral-500 hover:text-primary cursor-pointer" />
            </div>
            <div className="bg-white/50 p-3 rounded-xl flex items-center gap-3 border border-neutral-200">
              <div className="w-10 h-10 bg-neutral-200 rounded-lg flex items-center justify-center">
                <QrCode className="w-6 h-6 text-neutral-400" />
              </div>
              <span className="text-[10px] text-neutral-500 uppercase tracking-widest font-bold">下载 APP</span>
            </div>
          </div>
        </div>
        <div className="mt-12 text-center border-t border-neutral-200 pt-8">
          <p className="text-xs text-neutral-500 opacity-80">© 2026 Digital Pulse. 极致高速编辑体验。</p>
        </div>
      </footer>

      {/* Side Floating Navigation (Desktop) */}
      <div className="hidden lg:flex fixed left-6 top-1/2 -translate-y-1/2 flex-col gap-6 z-40">
        <div className="flex flex-col bg-white/80 backdrop-blur-xl rounded-full p-2 shadow-2xl border border-white">
          <button className="p-4 rounded-full bg-primary/10 text-primary transition-transform hover:scale-110">
            <Home className="w-5 h-5" />
          </button>
          <button className="p-4 rounded-full text-neutral-500 hover:bg-neutral-100 transition-all">
            <LayoutGrid className="w-5 h-5" />
          </button>
          <button className="p-4 rounded-full text-neutral-500 hover:bg-neutral-100 transition-all">
            <MessageSquare className="w-5 h-5" />
          </button>
          <button className="p-4 rounded-full text-neutral-500 hover:bg-neutral-100 transition-all">
            <ShoppingBag className="w-5 h-5" />
          </button>
          <button className="p-4 rounded-full text-neutral-500 hover:bg-neutral-100 transition-all">
            <User className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Bottom Navigation Bar (Mobile) */}
      <div className="lg:hidden fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-sm bg-white/90 backdrop-blur-xl rounded-full px-6 py-3 flex justify-between items-center shadow-2xl z-50 border border-white/50">
        <button className="flex flex-col items-center gap-1 text-primary">
          <Search className="w-6 h-6" />
        </button>
        <button className="flex flex-col items-center gap-1 text-neutral-400">
          <Heart className="w-6 h-6" />
        </button>
        <div className="relative -top-6">
          <button className="w-14 h-14 bg-gradient-to-br from-primary to-primary-container text-white rounded-full flex items-center justify-center shadow-lg active:scale-90 transition-transform">
            <ShoppingCart className="w-7 h-7" />
          </button>
        </div>
        <button className="flex flex-col items-center gap-1 text-neutral-400">
          <Bell className="w-6 h-6" />
        </button>
        <button className="flex flex-col items-center gap-1 text-neutral-400">
          <User className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
}
