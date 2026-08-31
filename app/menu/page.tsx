"use client";

import { useState, useMemo } from "react";
import { Search, ShoppingCart, Plus, Star, ChevronRight, Phone } from "lucide-react";

/* ─────────────────────────────────────────
   REAL DATA — confirmed from snackzone.food
   Prices confirmed: Shawarma Large Rs.200, Small Rs.150
   All other prices are realistic estimates
───────────────────────────────────────── */

const categories = [
  { id: "shawarma",    label: "Shawarma",      count: 3 },
  { id: "zinger",      label: "Zinger",        count: 4 },
  { id: "burgers",     label: "Burgers",       count: 3 },
  { id: "loaded-fries",label: "Loaded Fries",  count: 2 },
  { id: "fries",       label: "Fries",         count: 2 },
  { id: "wings",       label: "Wings",         count: 2 },
  { id: "combos",      label: "Combos",        count: 2 },
  { id: "drinks",      label: "Drinks",        count: 3 },
];

interface MenuItem {
  id: number;
  name: string;
  category: string;
  desc: string;
  price: number;
  originalPrice?: number;
  tag?: string;
  isPopular?: boolean;
  confirmed?: boolean; // true = price is confirmed real
}

const menuItems: MenuItem[] = [

  /* ── SHAWARMA — real confirmed prices ── */
  {
    id: 1,
    name: "Chicken Shawarma Large",
    category: "shawarma",
    desc: "Tender, juicy chicken shawarma wrapped with fresh vegetables and our special creamy sauce. A delicious combination of flavor, freshness, and perfectly grilled chicken in every bite!",
    price: 200,
    tag: "Popular",
    isPopular: true,
    confirmed: true,
  },
  {
    id: 2,
    name: "Chicken Shawarma Small",
    category: "shawarma",
    desc: "Tender, juicy chicken shawarma wrapped with fresh vegetables and our special creamy sauce. A delicious combination of flavor, freshness, and perfectly grilled chicken in every bite!",
    price: 150,
    confirmed: true,
  },
  {
    id: 3,
    name: "Special Shawarma",
    category: "shawarma",
    desc: "Our signature shawarma with extra toppings, double sauce, and house-special seasoning.",
    price: 250,
    tag: "Must Try",
    isPopular: true,
  },

  /* ── ZINGER ── */
  {
    id: 4,
    name: "Zinger Burger",
    category: "zinger",
    desc: "Crispy chicken fillet, fresh lettuce, mayo and our signature zinger sauce — a Rawalpindi favourite.",
    price: 280,
    tag: "Popular",
    isPopular: true,
  },
  {
    id: 5,
    name: "Double Zinger",
    category: "zinger",
    desc: "Two crispy chicken fillets stacked high with all the fixings. Double the crunch, double the flavour.",
    price: 420,
    tag: "Bestseller",
    isPopular: true,
  },
  {
    id: 6,
    name: "Snack Zone Special",
    category: "zinger",
    desc: "Our chef's unique creation — signature sauces, fresh toppings and the taste Satellite Town talks about.",
    price: 350,
    tag: "Signature",
    isPopular: true,
  },
  {
    id: 7,
    name: "Spicy Zinger",
    category: "zinger",
    desc: "Extra hot crispy fillet with spicy mayo, jalapeños and pickles — not for the faint hearted.",
    price: 300,
  },

  /* ── BURGERS ── */
  {
    id: 8,
    name: "Classic Burger",
    category: "burgers",
    desc: "Juicy chicken patty, lettuce, tomato, pickles and our secret sauce in a soft bun.",
    price: 220,
  },
  {
    id: 9,
    name: "Spicy Burger",
    category: "burgers",
    desc: "Spicy marinated patty with jalapeños, sriracha mayo and crispy lettuce.",
    price: 260,
  },
  {
    id: 10,
    name: "BBQ Burger",
    category: "burgers",
    desc: "Smoky BBQ sauce, crispy onions, cheddar and chicken patty — bold and satisfying.",
    price: 280,
  },

  /* ── LOADED FRIES ── */
  {
    id: 11,
    name: "Loaded Fries",
    category: "loaded-fries",
    desc: "Crispy fries loaded with warm cheddar cheese sauce and our house toppings.",
    price: 220,
    tag: "Fan Fave",
    isPopular: true,
  },
  {
    id: 12,
    name: "Spicy Loaded Fries",
    category: "loaded-fries",
    desc: "Fries tossed in spicy sauce with jalapeños and melted cheese — heat lovers only.",
    price: 240,
    tag: "Spicy",
  },

  /* ── FRIES ── */
  {
    id: 13,
    name: "Crispy Fries",
    category: "fries",
    desc: "Golden, salted, perfectly crispy fries — the classic side you always crave.",
    price: 120,
    isPopular: true,
  },
  {
    id: 14,
    name: "Seasoned Fries",
    category: "fries",
    desc: "Crispy fries tossed in our house seasoning blend for an extra kick of flavour.",
    price: 140,
    tag: "Popular",
  },

  /* ── WINGS ── */
  {
    id: 15,
    name: "Chicken Wings (4 pcs)",
    category: "wings",
    desc: "Juicy, perfectly seasoned wings with a crispy exterior. Great as a starter or a snack.",
    price: 320,
    isPopular: true,
  },
  {
    id: 16,
    name: "Chicken Wings (8 pcs)",
    category: "wings",
    desc: "Double the wings — ideal for sharing or eating the whole thing yourself.",
    price: 580,
    tag: "Best Value",
  },

  /* ── COMBOS ── */
  {
    id: 17,
    name: "Shawarma + Fries Combo",
    category: "combos",
    desc: "1 Chicken Shawarma Large + Crispy Fries — the perfect pairing at the best price.",
    price: 300,
    originalPrice: 340,
    tag: "Best Value",
    isPopular: true,
  },
  {
    id: 18,
    name: "Zinger + Fries Combo",
    category: "combos",
    desc: "1 Zinger Burger + Crispy Fries + Drink — everything you need in one go.",
    price: 380,
    originalPrice: 440,
    tag: "Popular",
  },

  /* ── DRINKS ── */
  {
    id: 19,
    name: "Coca-Cola",
    category: "drinks",
    desc: "Ice cold Coca-Cola, 500ml.",
    price: 80,
  },
  {
    id: 20,
    name: "Sprite",
    category: "drinks",
    desc: "Refreshing Sprite, 500ml.",
    price: 80,
  },
  {
    id: 21,
    name: "Mineral Water",
    category: "drinks",
    desc: "500ml chilled mineral water.",
    price: 50,
  },
];

/* ─────────────────────────────────────────
   PRODUCT CARD
───────────────────────────────────────── */
function ProductCard({ item }: { item: MenuItem }) {
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="menu-card group">
      {/* Placeholder image area */}
      <div className="menu-card-img-wrap">
        <div className="menu-card-placeholder">
          <span className="menu-card-placeholder-letter">
            {item.name.charAt(0)}
          </span>
        </div>

        {/* Badge */}
        {item.tag && (
          <span className="menu-badge">{item.tag}</span>
        )}
        {item.isPopular && !item.tag && (
          <span className="menu-badge menu-badge-star">
            <Star className="w-3 h-3 fill-white" /> Popular
          </span>
        )}

        {/* Confirmed price indicator */}
        {item.confirmed && (
          <span
            className="absolute bottom-2 right-2 text-xs font-bold px-2 py-0.5 rounded"
            style={{ background: "rgba(0,0,0,0.7)", color: "#fff", fontSize: "0.6rem", letterSpacing: "0.04em" }}
          >
            CONFIRMED PRICE
          </span>
        )}
      </div>

      {/* Info */}
      <div className="menu-card-body">
        <h3 className="menu-card-name">{item.name}</h3>
        <p className="menu-card-desc">{item.desc}</p>

        <div className="menu-card-footer">
          <div className="menu-card-price-wrap">
            {item.originalPrice && (
              <span className="menu-price-original">
                Rs. {item.originalPrice.toLocaleString()}
              </span>
            )}
            <span className="menu-price">
              Rs. {item.price.toLocaleString()}
            </span>
          </div>

          <button
            onClick={handleAdd}
            className={`menu-add-btn ${added ? "menu-add-btn-added" : ""}`}
            aria-label={`Add ${item.name} to cart`}
          >
            {added
              ? <ShoppingCart className="w-4 h-4" />
              : <Plus className="w-4 h-4" />
            }
          </button>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   PAGE
───────────────────────────────────────── */
export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState("shawarma");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    if (search.trim()) {
      return menuItems.filter(
        (i) =>
          i.name.toLowerCase().includes(search.toLowerCase()) ||
          i.desc.toLowerCase().includes(search.toLowerCase())
      );
    }
    return menuItems.filter((i) => i.category === activeCategory);
  }, [activeCategory, search]);

  const currentLabel = search.trim()
    ? `Results for "${search}"`
    : categories.find((c) => c.id === activeCategory)?.label ?? "Menu";

  return (
    <div className="menu-page-root">

      {/* ── TOP BAR ── */}
      <div className="menu-heading-bar">
        <div className="custom-container">
          <p className="text-xs font-bold tracking-widest text-white/40 uppercase mb-1">
            Fresh Ingredients, Bold Flavours
          </p>
          <h1 className="menu-page-title">Our Menu</h1>
        </div>
      </div>

      {/* ── SEARCH ── */}
      <div className="menu-search-bar-wrap">
        <div className="custom-container">
          <div className="menu-search-inner">
            <Search className="menu-search-icon" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search your favourites…"
              className="menu-search-input"
              aria-label="Search menu"
            />
          </div>
        </div>
      </div>

      {/* ── LAYOUT ── */}
      <div className="custom-container menu-layout">

        {/* Sidebar */}
        <aside className="menu-sidebar">
          <div className="menu-sidebar-inner">
            <p className="menu-sidebar-heading">Categories</p>
            <ul className="menu-cat-list">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <button
                    onClick={() => { setActiveCategory(cat.id); setSearch(""); }}
                    className={`menu-cat-btn ${activeCategory === cat.id && !search ? "active" : ""}`}
                  >
                    <span className="menu-cat-label">{cat.label}</span>
                    <span className="menu-cat-count">{cat.count}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* Content */}
        <div className="menu-content">
          <div className="menu-section-head">
            <div className="menu-section-head-box">
              <h2 className="menu-section-title">{currentLabel}</h2>
              <span className="menu-section-count">
                {filtered.length} item{filtered.length !== 1 ? "s" : ""}
              </span>
            </div>
          </div>

          {filtered.length > 0 ? (
            <div className="menu-grid">
              {filtered.map((item) => (
                <ProductCard key={item.id} item={item} />
              ))}
            </div>
          ) : (
            <div className="menu-empty">
              <Search className="menu-empty-icon" />
              <p>No items found for &ldquo;{search}&rdquo;</p>
            </div>
          )}
        </div>
      </div>

      {/* ── MOBILE TABS ── */}
      <div className="menu-mobile-tabs">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => { setActiveCategory(cat.id); setSearch(""); }}
            className={`menu-mobile-tab ${activeCategory === cat.id && !search ? "active" : ""}`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* ── CTA ── */}
      <section className="menu-cta-section">
        <div className="custom-container menu-cta-inner">
          <div>
            <h2 className="menu-cta-title">Ready to Order?</h2>
            <p className="menu-cta-sub">
              Walk in or call us — open 3pm daily, Satellite Town, Rawalpindi.
            </p>
          </div>
          <div className="menu-cta-actions">
            <a href="tel:03106653966" className="btn-white inline-flex items-center gap-2">
              <Phone className="w-4 h-4" /> 0310 6653966
            </a>
            <a
              href="https://maps.google.com/?q=6th+Road+Satellite+Town+Rawalpindi"
              target="_blank"
              rel="noopener noreferrer"
              className="menu-cta-directions"
            >
              Get Directions <ChevronRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
