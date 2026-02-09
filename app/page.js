"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Camera,
  ChevronDown,
  CreditCard,
  Film,
  Heart,
  Image as ImageIcon,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Search,
  ShoppingBag,
  ShoppingCart,
  Sparkles,
  Star,
  Smartphone,
  Truck,
  UserRound,
  Wallet,
  X
} from "lucide-react";

const PRODUCTS_FALLBACK = [
  { id: 1, name: "Premium Leather Sneakers", price: 185, icon: "shoe", scarcity: "Only 3 left", rating: 4.8 },
  { id: 2, name: "Ankara Fabric Dress", price: 120, icon: "shirt", scarcity: "Fast-selling", rating: 4.9 },
  { id: 3, name: "Gold-Plated Bracelet Set", price: 95, icon: "gem", scarcity: "Only 5 left", rating: 4.7 },
  { id: 4, name: "Designer Handbag", price: 250, icon: "bag", scarcity: "Only 7 left", rating: 4.6 },
  { id: 5, name: "Stainless Steel Watch", price: 160, icon: "watch", scarcity: "Fast-selling", rating: 4.8 },
  { id: 6, name: "Natural Skincare Kit", price: 140, icon: "sparkles", scarcity: "Only 2 left", rating: 5.0 }
];

const CITIES = {
  "Greater Accra": ["Accra", "Tema", "Kasoa", "Ashaiman"],
  Ashanti: ["Kumasi", "Obuasi", "Tarkwa"],
  Western: ["Takoradi", "Sekondi", "Cape Coast"],
  Eastern: ["Koforidua", "Akim Oda"],
  Northern: ["Tamale", "Bolgatanga"],
  Central: ["Winneba", "Dunkwa", "Cape Coast"]
};

const WHATSAPP_PHONE = "233551234567";

const iconMap = {
  shoe: ShoppingBag,
  shirt: UserRound,
  gem: Sparkles,
  bag: ShoppingBag,
  watch: CreditCard,
  sparkles: Sparkles
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

const sectionVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 }
};

function MotionButton({ children, className, ...props }) {
  return (
    <motion.button
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      className={className}
      {...props}
    >
      {children}
    </motion.button>
  );
}

function Notification({ message, type, onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.98 }}
      className={`rounded-full px-5 py-3 text-sm font-semibold shadow-lg ${
        type === "error" ? "bg-rose-500 text-white" : "bg-emerald-500 text-white"
      }`}
      onClick={onClose}
    >
      {message}
    </motion.div>
  );
}

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [products, setProducts] = useState(PRODUCTS_FALLBACK);
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [reviewOpen, setReviewOpen] = useState(false);
  const [reviewProduct, setReviewProduct] = useState(null);
  const [region, setRegion] = useState("");
  const [city, setCity] = useState("");
  const [payment, setPayment] = useState("mobile-money");
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    const savedCart = localStorage.getItem("ohemaa_cart");
    const savedWishlist = localStorage.getItem("ohemaa_wishlist");

    if (savedCart) setCart(JSON.parse(savedCart));
    if (savedWishlist) setWishlist(JSON.parse(savedWishlist));
  }, []);

  useEffect(() => {
    localStorage.setItem("ohemaa_cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("ohemaa_wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    let active = true;
    fetch("/api/products")
      .then((res) => (res.ok ? res.json() : PRODUCTS_FALLBACK))
      .then((data) => {
        if (active && Array.isArray(data) && data.length > 0) {
          setProducts(data);
        }
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, []);

  const filteredProducts = useMemo(() => {
    const term = searchQuery.toLowerCase();
    return products.filter((product) => product.name.toLowerCase().includes(term));
  }, [products, searchQuery]);

  const cartTotal = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.price * (item.quantity || 1), 0);
  }, [cart]);

  function pushNotification(message, type = "success") {
    const id = Date.now();
    setNotifications((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setNotifications((prev) => prev.filter((note) => note.id !== id));
    }, 3000);
  }

  function addToCart(product) {
    setCart((prev) => [...prev, { id: product.id, name: product.name, price: product.price, quantity: 1 }]);
    pushNotification(`✅ ${product.name} added to cart!`, "success");
  }

  function removeFromCart(index) {
    const removed = cart[index];
    setCart((prev) => prev.filter((_, i) => i !== index));
    if (removed) {
      pushNotification(`✅ ${removed.name} removed from cart`, "success");
    }
  }

  function toggleWishlist(productId) {
    setWishlist((prev) => {
      if (prev.includes(productId)) {
        pushNotification("❤️ Removed from wishlist", "success");
        return prev.filter((id) => id !== productId);
      }
      pushNotification("❤️ Added to wishlist!", "success");
      return [...prev, productId];
    });
  }

  function openReviewModal(product) {
    setReviewProduct(product);
    setReviewOpen(true);
  }

  function submitReview() {
    pushNotification("✅ Review submitted!", "success");
    setReviewOpen(false);
  }

  function openWhatsAppChat() {
    if (cart.length === 0) {
      pushNotification("Add items to cart first!", "error");
      return;
    }

    const cartItems = cart.map((item) => `- ${item.name}: ₵${item.price}`).join("\n");
    const message = encodeURIComponent(
      `Hi! I'm interested in these items:\n\n${cartItems}\n\nTotal: ₵${cartTotal.toFixed(2)}\n\nAre these available?`
    );
    window.open(`https://wa.me/${WHATSAPP_PHONE}?text=${message}`, "_blank");
  }

  function submitOrder(event) {
    event.preventDefault();

    if (cart.length === 0) {
      pushNotification("Add items to cart first!", "error");
      return;
    }

    const form = event.target;
    const fullName = form.fullName.value;
    const phone = form.phone.value;
    const address = form.address.value;

    const cartSummary = cart.map((item) => `- ${item.name}: ₵${item.price}`).join("\n");
    const message = encodeURIComponent(
      `📦 NEW ORDER REQUEST\n\n` +
        `👤 Name: ${fullName}\n` +
        `📱 Phone: ${phone}\n` +
        `🏙️ Location: ${city}, ${region}\n` +
        `📍 Address: ${address}\n` +
        `💳 Payment: ${payment === "mobile-money" ? "Mobile Money" : "Pay on Delivery"}\n\n` +
        `🛍️ ITEMS:\n${cartSummary}\n\n` +
        `💰 TOTAL: ₵${cartTotal.toFixed(2)}\n\n` +
        `Please confirm availability and delivery time.`
    );

    window.open(`https://wa.me/${WHATSAPP_PHONE}?text=${message}`, "_blank");
    setCheckoutOpen(false);
    pushNotification("✅ Order sent to WhatsApp!", "success");

    setTimeout(() => {
      setCart([]);
      form.reset();
      setRegion("");
      setCity("");
      setPayment("mobile-money");
    }, 400);
  }

  const wishlistItems = products.filter((product) => wishlist.includes(product.id));

  return (
    <div className="relative">
      <div className="fixed inset-0 -z-10 hero-glow" />
      <motion.div
        className="fixed -z-10 h-72 w-72 rounded-full bg-gradient-to-br from-pink-400/50 via-purple-400/40 to-indigo-400/50 blur-3xl"
        style={{ top: "10%", left: "-10%" }}
        animate={{ x: [0, 40, -20, 0], y: [0, -20, 20, 0], scale: [1, 1.1, 0.95, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="fixed -z-10 h-96 w-96 rounded-full bg-gradient-to-br from-yellow-300/60 via-orange-300/40 to-pink-400/40 blur-3xl"
        style={{ top: "20%", right: "-12%" }}
        animate={{ x: [0, -40, 30, 0], y: [0, 30, -10, 0], scale: [1, 1.05, 0.95, 1] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="fixed -z-10 h-80 w-80 rounded-full bg-gradient-to-br from-indigo-400/50 via-sky-300/40 to-emerald-300/40 blur-3xl"
        style={{ bottom: "-10%", left: "25%" }}
        animate={{ x: [0, 30, -20, 0], y: [0, -30, 10, 0], scale: [1, 1.08, 0.96, 1] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="fixed right-6 top-6 z-50 flex flex-col gap-3">
        <AnimatePresence>
          {notifications.map((note) => (
            <Notification
              key={note.id}
              message={note.message}
              type={note.type}
              onClose={() => setNotifications((prev) => prev.filter((item) => item.id !== note.id))}
            />
          ))}
        </AnimatePresence>
      </div>

      <nav className="sticky top-0 z-40 border-b border-white/40 bg-white/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 md:px-6">
          <div className="flex items-center gap-3 text-lg font-semibold text-slate-900">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-pink-500 text-white shadow-lg">
              <ShoppingBag size={18} />
            </div>
            Ohemaa Styles
          </div>

          <div className="hidden items-center gap-8 text-sm font-medium text-slate-700 md:flex">
            {["Home", "Shop", "About", "Contact"].map((label) => (
              <a key={label} href={`#${label.toLowerCase()}`} className="hover:text-indigo-600">
                {label}
              </a>
            ))}
            <button
              onClick={() => setWishlistOpen(true)}
              className="relative flex items-center gap-2 text-slate-700 hover:text-pink-500"
            >
              <Heart size={18} />
              <span className="rounded-full bg-pink-500/10 px-2 py-0.5 text-xs font-semibold text-pink-500">
                {wishlist.length}
              </span>
            </button>
            <button
              onClick={() => setCheckoutOpen(true)}
              className="relative flex items-center gap-2 text-slate-700 hover:text-indigo-600"
            >
              <ShoppingCart size={18} />
              <span className="rounded-full bg-indigo-500/10 px-2 py-0.5 text-xs font-semibold text-indigo-600">
                {cart.length}
              </span>
            </button>
          </div>

          <button
            className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-700 md:hidden"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="border-t border-white/40 bg-white/80 px-6 py-4 md:hidden"
            >
              <div className="flex flex-col gap-4 text-sm font-semibold text-slate-700">
                {["Home", "Shop", "About", "Contact"].map((label) => (
                  <a
                    key={label}
                    href={`#${label.toLowerCase()}`}
                    className="flex items-center justify-between"
                    onClick={() => setMenuOpen(false)}
                  >
                    {label}
                    <ChevronDown size={14} />
                  </a>
                ))}
                <button onClick={() => setWishlistOpen(true)} className="text-left">
                  Wishlist ({wishlist.length})
                </button>
                <button onClick={() => setCheckoutOpen(true)} className="text-left">
                  Cart ({cart.length})
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <section id="home" className="relative overflow-hidden px-4 pb-16 pt-20 md:px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          variants={sectionVariants}
          transition={{ duration: 0.6 }}
          className="mx-auto flex max-w-6xl flex-col items-center gap-8 text-center"
        >
          <span className="rounded-full bg-indigo-500/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600">
            Ghanaian premium fashion
          </span>
          <h1 className="text-balance text-4xl font-semibold text-slate-900 md:text-6xl">
            A lively, luxury marketplace for bold style and quick delivery.
          </h1>
          <p className="max-w-2xl text-base text-slate-600 md:text-lg">
            Discover handpicked fashion staples, accessories, and wellness essentials. From Accra to Tamale, we keep
            your cart moving with speedy, trusted delivery.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <MotionButton
              onClick={() => document.getElementById("products")?.scrollIntoView({ behavior: "smooth" })}
              className="rounded-full bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg"
            >
              Shop bestsellers
            </MotionButton>
            <MotionButton
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              className="rounded-full border border-slate-200 bg-white/70 px-6 py-3 text-sm font-semibold text-slate-700 shadow"
            >
              Learn more
            </MotionButton>
          </div>
        </motion.div>

        <div className="mx-auto mt-14 max-w-3xl rounded-3xl border border-white/60 bg-white/70 p-6 shadow-xl backdrop-blur-lg">
          <div className="flex items-center gap-3 rounded-full border border-slate-200 bg-white px-4 py-3">
            <Search size={18} className="text-slate-400" />
            <input
              type="text"
              placeholder="Search products, bags, watches, skincare..."
              className="flex-1 bg-transparent text-sm text-slate-700 outline-none"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
            />
          </div>
          <div className="mt-4 flex flex-wrap justify-center gap-3 text-xs font-semibold text-slate-500">
            <span className="rounded-full bg-slate-100 px-3 py-1">Luxury footwear</span>
            <span className="rounded-full bg-slate-100 px-3 py-1">Ankara essentials</span>
            <span className="rounded-full bg-slate-100 px-3 py-1">Accessories</span>
            <span className="rounded-full bg-slate-100 px-3 py-1">Skincare</span>
          </div>
        </div>
      </section>

      <section id="products" className="px-4 pb-20 md:px-6">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-semibold text-slate-900 md:text-4xl">Our bestsellers</h2>
            <p className="mt-3 text-sm text-slate-600 md:text-base">
              Premium fashion and accessories handpicked just for you.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filteredProducts.map((product, index) => {
              const Icon = iconMap[product.icon] || ShoppingBag;
              return (
                <motion.div
                  key={product.id}
                  variants={cardVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="glass-card flex h-full flex-col rounded-3xl p-6"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-600">
                      <Icon size={22} />
                    </div>
                    <span className="rounded-full bg-rose-500/10 px-3 py-1 text-xs font-semibold text-rose-500">
                      {product.scarcity}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-slate-900">{product.name}</h3>
                  <p className="mt-1 text-xl font-bold text-indigo-600">₵ {product.price.toFixed(2)}</p>
                  <div className="mt-2 flex items-center gap-2 text-xs text-amber-500">
                    {Array.from({ length: Math.floor(product.rating) }).map((_, idx) => (
                      <Star key={idx} size={14} fill="currentColor" />
                    ))}
                    <span className="text-slate-500">({product.rating})</span>
                  </div>
                  <p className="mt-3 text-sm text-slate-600">Premium quality, fast shipping nation-wide.</p>
                  <div className="mt-6 flex items-center gap-3">
                    <MotionButton
                      className="flex-1 rounded-full bg-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow"
                      onClick={() => addToCart(product)}
                    >
                      Add to cart
                    </MotionButton>
                    <MotionButton
                      className={`rounded-full border px-3 py-2 text-xs font-semibold ${
                        wishlist.includes(product.id)
                          ? "border-rose-500 bg-rose-500 text-white"
                          : "border-slate-200 bg-white text-slate-600"
                      }`}
                      onClick={() => toggleWishlist(product.id)}
                    >
                      <Heart size={16} />
                    </MotionButton>
                    <MotionButton
                      className="rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600"
                      onClick={() => openReviewModal(product)}
                    >
                      Review
                    </MotionButton>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="about" className="px-4 pb-20 md:px-6">
        <motion.div
          className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={sectionVariants}
          transition={{ duration: 0.6 }}
        >
          {[
            {
              icon: Truck,
              title: "Fast Delivery",
              description: "Same-day in Accra & Tema. 24-48 hours for Kumasi, Takoradi, Tamale."
            },
            {
              icon: Wallet,
              title: "Flexible Payments",
              description: "MTN Mobile Money, Telecel Cash, AT Money, plus Pay on Delivery in Accra."
            },
            {
              icon: MapPin,
              title: "Visit Our Store",
              description: "Opposite Shell Station, East Legon, Accra. Call +233 55 123 4567."
            }
          ].map((item) => (
            <div key={item.title} className="glass-card rounded-3xl p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-600">
                <item.icon size={22} />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-slate-900">{item.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{item.description}</p>
            </div>
          ))}
        </motion.div>
      </section>

      <section className="px-4 pb-20 md:px-6">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-semibold text-slate-900 md:text-4xl">What customers say</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { quote: "The quality is amazing! Delivered faster than I expected.", name: "Ama", city: "Accra" },
              { quote: "Great customer service. Ordered Friday, received Saturday morning.", name: "Kofi", city: "Tema" },
              { quote: "Finally a shop I can trust with my money. The product matches the pictures!", name: "Akosua", city: "Kasoa" }
            ].map((item, index) => (
              <motion.div
                key={item.name}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="glass-card rounded-3xl p-6"
              >
                <div className="flex gap-1 text-amber-500">
                  {[...Array(5)].map((_, idx) => (
                    <Star key={idx} size={14} fill="currentColor" />
                  ))}
                </div>
                <p className="mt-4 text-sm text-slate-600">“{item.quote}”</p>
                <div className="mt-4 text-sm font-semibold text-slate-900">{item.name}</div>
                <div className="text-xs text-slate-500">{item.city}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 pb-20 md:px-6">
        <div className="mx-auto max-w-6xl text-center">
          <h2 className="text-3xl font-semibold text-slate-900 md:text-4xl">Real photos from customers</h2>
          <p className="mt-3 text-sm text-slate-600">No filters. Just real people enjoying genuine products.</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
            {[Camera, ImageIcon, Film, Camera, ImageIcon, Film].map((Icon, idx) => (
              <motion.div
                key={idx}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="glass-card flex h-40 items-center justify-center rounded-3xl text-indigo-500"
              >
                <Icon size={30} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 pb-20 md:px-6">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-semibold text-slate-900 md:text-4xl">How it works</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { title: "Place order", text: "Add items to cart or order via WhatsApp", icon: ShoppingCart },
              { title: "We confirm", text: "We call or WhatsApp you to confirm details", icon: MessageCircle },
              { title: "Fast delivery", text: "Item delivered to your location", icon: Truck }
            ].map((item, index) => (
              <motion.div
                key={item.title}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="glass-card rounded-3xl p-6"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-600">
                  <item.icon size={20} />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="px-4 pb-24 md:px-6">
        <div className="mx-auto max-w-4xl text-center">
          <div className="glass-card rounded-3xl p-10">
            <h2 className="text-3xl font-semibold text-slate-900 md:text-4xl">Ready to order?</h2>
            <p className="mt-3 text-sm text-slate-600">Complete your order in minutes and chat with us on WhatsApp.</p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
              <MotionButton
                onClick={() => setCheckoutOpen(true)}
                className="rounded-full bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg"
              >
                Complete your order
              </MotionButton>
              <MotionButton
                onClick={openWhatsAppChat}
                className="rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700"
              >
                Chat with us
              </MotionButton>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/50 bg-white/70 px-4 py-12 md:px-6">
        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-3 text-lg font-semibold text-slate-900">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-pink-500 text-white shadow-lg">
                <ShoppingBag size={18} />
              </div>
              Ohemaa Styles
            </div>
            <p className="mt-3 text-sm text-slate-600">Premium fashion and accessories for the modern Ghanaian.</p>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-slate-900">Quick links</h4>
            <div className="mt-3 flex flex-col gap-2 text-sm text-slate-600">
              <a href="#products">Shop now</a>
              <a href="#about">About us</a>
              <a href="#contact">Contact</a>
              <button onClick={() => setWishlistOpen(true)} className="text-left">
                Wishlist
              </button>
            </div>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-slate-900">Contact info</h4>
            <p className="mt-3 text-sm text-slate-600">
              Phone: +233 55 123 4567
              <br />
              Email: hello@oheemaastyles.com
              <br />
              Location: East Legon, Accra
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-slate-900">Delivery zones</h4>
            <p className="mt-3 text-sm text-slate-600">
              Same-day: Accra & Tema
              <br />
              1-2 days: Kumasi, Takoradi
              <br />
              3-5 days: All Ghana
            </p>
          </div>
        </div>
        <div className="mx-auto mt-10 flex max-w-6xl flex-col items-center gap-4">
          <div className="flex items-center gap-4 text-slate-500">
            <a href="https://instagram.com" target="_blank" rel="noreferrer">
              <Camera size={18} />
            </a>
            <a href="https://tiktok.com" target="_blank" rel="noreferrer">
              <Film size={18} />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer">
              <ImageIcon size={18} />
            </a>
            <a href="tel:+233551234567">
              <Phone size={18} />
            </a>
          </div>
          <p className="text-xs text-slate-500">© 2024 Ohemaa Styles. All rights reserved. | Serving Ghana since 2021.</p>
        </div>
      </footer>

      <div className="fixed bottom-4 left-4 right-4 z-40 flex items-center justify-between gap-2 rounded-full border border-white/60 bg-white/80 px-4 py-3 text-xs font-semibold text-slate-700 shadow-lg backdrop-blur md:hidden">
        <button className="flex items-center gap-2" onClick={() => (window.location.href = "tel:+233551234567")}
        >
          <Phone size={16} /> Call
        </button>
        <button className="flex items-center gap-2" onClick={openWhatsAppChat}>
          <MessageCircle size={16} /> Chat
        </button>
        <button className="flex items-center gap-2" onClick={() => setCheckoutOpen(true)}>
          <ShoppingCart size={16} /> {cart.length}
        </button>
      </div>

      <AnimatePresence>
        {wishlistOpen && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              className="glass-card w-full max-w-lg rounded-3xl p-6"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-slate-900">My wishlist</h3>
                <button onClick={() => setWishlistOpen(false)} className="text-slate-500">
                  <X size={18} />
                </button>
              </div>
              <div className="mt-4 space-y-4">
                {wishlistItems.length === 0 ? (
                  <p className="text-center text-sm text-slate-500">Your wishlist is empty</p>
                ) : (
                  wishlistItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between rounded-2xl border border-white/60 bg-white/60 px-4 py-3"
                    >
                      <div>
                        <div className="text-sm font-semibold text-slate-900">{item.name}</div>
                        <div className="text-xs text-slate-500">₵ {item.price.toFixed(2)}</div>
                      </div>
                      <MotionButton
                        onClick={() => {
                          addToCart(item);
                          setWishlistOpen(false);
                        }}
                        className="rounded-full bg-indigo-600 px-4 py-2 text-xs font-semibold text-white"
                      >
                        Add to cart
                      </MotionButton>
                    </div>
                  ))
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {checkoutOpen && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              className="glass-card w-full max-w-2xl rounded-3xl p-6"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-slate-900">Complete your order</h3>
                <button onClick={() => setCheckoutOpen(false)} className="text-slate-500">
                  <X size={18} />
                </button>
              </div>

              <div className="mt-6 grid gap-6 md:grid-cols-[1.2fr_1fr]">
                <div className="rounded-2xl border border-white/60 bg-white/60 p-4">
                  <h4 className="text-sm font-semibold text-slate-900">Cart items</h4>
                  <div className="mt-3 space-y-3">
                    {cart.length === 0 ? (
                      <p className="text-sm text-slate-500">Your cart is empty</p>
                    ) : (
                      cart.map((item, index) => (
                        <div key={`${item.id}-${index}`} className="flex items-center justify-between text-sm">
                          <div>
                            <div className="font-semibold text-slate-900">{item.name}</div>
                            <div className="text-xs text-slate-500">₵ {item.price.toFixed(2)}</div>
                          </div>
                          <MotionButton
                            onClick={() => removeFromCart(index)}
                            className="rounded-full bg-rose-500 px-3 py-1 text-xs font-semibold text-white"
                          >
                            Remove
                          </MotionButton>
                        </div>
                      ))
                    )}
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-white/60 pt-3 text-sm font-semibold text-slate-900">
                    <span>Total</span>
                    <span>₵ {cartTotal.toFixed(2)}</span>
                  </div>
                </div>

                <form className="space-y-4" onSubmit={submitOrder}>
                  <div>
                    <label className="text-xs font-semibold text-slate-600">Full name *</label>
                    <input
                      name="fullName"
                      required
                      className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-600">Phone number *</label>
                    <input
                      name="phone"
                      required
                      placeholder="+233 55 123 4567"
                      className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-600">Region *</label>
                    <select
                      value={region}
                      onChange={(event) => {
                        setRegion(event.target.value);
                        setCity("");
                      }}
                      required
                      className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none"
                    >
                      <option value="">Select Region</option>
                      {Object.keys(CITIES).map((regionName) => (
                        <option key={regionName} value={regionName}>
                          {regionName}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-600">City *</label>
                    <select
                      value={city}
                      onChange={(event) => setCity(event.target.value)}
                      required
                      className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none"
                    >
                      <option value="">Select City</option>
                      {(CITIES[region] || []).map((cityName) => (
                        <option key={cityName} value={cityName}>
                          {cityName}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-600">Digital address / landmark *</label>
                    <input
                      name="address"
                      required
                      placeholder="Opposite Shell Station"
                      className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-600">Payment method *</label>
                    <div className="mt-2 grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setPayment("mobile-money")}
                        className={`flex items-center justify-center gap-2 rounded-2xl border px-3 py-3 text-xs font-semibold ${
                          payment === "mobile-money"
                            ? "border-indigo-500 bg-indigo-500 text-white"
                            : "border-slate-200 bg-white text-slate-600"
                        }`}
                      >
                        <Smartphone size={16} /> Mobile Money
                      </button>
                      <button
                        type="button"
                        onClick={() => setPayment("pod")}
                        className={`flex items-center justify-center gap-2 rounded-2xl border px-3 py-3 text-xs font-semibold ${
                          payment === "pod" ? "border-indigo-500 bg-indigo-500 text-white" : "border-slate-200 bg-white text-slate-600"
                        }`}
                      >
                        <CreditCard size={16} /> Pay on Delivery
                      </button>
                    </div>
                  </div>
                  <MotionButton
                    type="submit"
                    className="w-full rounded-full bg-emerald-500 px-4 py-3 text-sm font-semibold text-white"
                  >
                    Send order to WhatsApp
                  </MotionButton>
                </form>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {reviewOpen && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              className="glass-card w-full max-w-lg rounded-3xl p-6"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-slate-900">Leave a review</h3>
                <button onClick={() => setReviewOpen(false)} className="text-slate-500">
                  <X size={18} />
                </button>
              </div>
              <p className="mt-3 text-sm text-slate-600">{reviewProduct?.name}</p>
              <div className="mt-4 space-y-4">
                <div>
                  <label className="text-xs font-semibold text-slate-600">Rating (1-5) *</label>
                  <select
                    className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700"
                    value={reviewRating}
                    onChange={(event) => setReviewRating(event.target.value)}
                  >
                    <option value="">Select rating</option>
                    <option value="1">1 - Poor</option>
                    <option value="2">2 - Fair</option>
                    <option value="3">3 - Good</option>
                    <option value="4">4 - Very Good</option>
                    <option value="5">5 - Excellent</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-600">Your review *</label>
                  <textarea
                    rows={3}
                    className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700"
                    placeholder="Share your experience..."
                    value={reviewComment}
                    onChange={(event) => setReviewComment(event.target.value)}
                  />
                </div>
                <MotionButton
                  onClick={submitReview}
                  className="w-full rounded-full bg-indigo-600 px-4 py-3 text-sm font-semibold text-white"
                >
                  Submit review
                </MotionButton>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
