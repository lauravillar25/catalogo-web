import { useState, useEffect } from 'react';
import Papa from 'papaparse';
import './index.css';

// ==========================================
// CONFIGURACIÓN:
// Reemplaza esta URL con el link CSV de tu Google Sheets publicado.
// (Ver las instrucciones en el archivo walkthrough.md)
const GOOGLE_SHEETS_CSV_URL = "https://docs.google.com/spreadsheets/d/1S1Jc7uMgwrlOLCO3q0fMbdacxGeBR-N4R5QN431KFHk/export?format=csv"; 

// Número de WhatsApp para recibir pedidos (incluir código de país)
const WHATSAPP_NUMBER = "5493794685072";
// ==========================================

// Imágenes locales disponibles en /imagnes/
// primary: imagen principal (-1), secondary: imagen hover (-2)
const LOCAL_IMAGES = {
  "Placa Blanco Gold": { 
    primary: "/imagenes/Placa Blanco Gold-1.jpg", 
    secondary: "/imagenes/Placa Blanco Gold -2.jpg" 
  },
  "Wall Panel Gris Curvo": { 
    primary: "/imagenes/Wall Panel Gris Curvo -1.jpg", 
    secondary: "/imagenes/Wall Panel Gris Curvo -2.jpg" 
  },
  "Wall Panel Madera y Negro": { 
    primary: "/imagenes/Wall Panel Madera y Negro -1.jpg", 
    secondary: "/imagenes/Wall Panel Madera y Negro-2.jpg" 
  },
  "Wall Panel Madera": { 
    primary: "/imagenes/Wall Panel Madera -1.jpg", 
    secondary: "/imagenes/Wall Panel Madera -2.jpg" 
  },
  "Wall Panel Negro": { 
    primary: "/imagenes/Wall Panel Negro -1.jpg", 
    secondary: "/imagenes/Wall Panel Negro -2.jpg" 
  },
  "Pisos Mosaico Blanco Simil Marmol": {
    primary: "/imagenes/Pisos Mosaico Blanco Simil Marmol -1.jpg",
    secondary: null
  },"Pisos Mosaico Negro Simil Marmol": {
    primary: "/imagenes/Pisos Mosaico Negro Simil Marmol -1.jpg",
    secondary: null
  },
  "Pisos Click Tabla Gris": {
    primary: "/imagenes/Pisos click Tabla Gris -1.jpg",
    secondary: "/imagenes/Pisos click Tabla Gris -2.jpg"
  },
  "Pisos Click Tabla Madera": {
    primary: "/imagenes/Pisos Click Tabla Madera -1.jpg",
    secondary: "/imagenes/Pisos Click Tabla Madera -2.jpg"
  },
  "Pisos Deck Gris": {
    primary: "/imagenes/Pisos Deck Gris -1.jpg",
    secondary: null
  },
  "Pisos Deck Madera": {
    primary: "/imagenes/Pisos Deck Madera -1.jpg",
    secondary: null
  },"Pisos Autoadhesivo Madera": { 
  primary: "/imagenes/Pisos Autoadhesivo Madera -1.jpg", 
  secondary: "/imagenes/Pisos Autoadhesivo Madera -2.jpg" 
},
"Pisos Autoadhesivo Gris": { 
  primary: "/imagenes/Pisos Autoadhesivo Gris -1.jpg", 
  secondary: "/imagenes/Pisos Autoadhesivo Gris -2.jpg" 
},
  "Placa Autoadhesiva Cemento Brillante": {
    primary: "/imagenes/Placa Autoadhesiva Cemento Brillante -1.jpg",
    secondary: "/imagenes/Placa Autoadhesiva Cemento Brillante -2.jpg"
  },
  "Placa Autoadhesiva Marquina": {
    primary: "/imagenes/Placa Autoadhesiva Marquina -1.jpg",
    secondary: "/imagenes/Placa Autoadhesiva Marquina -2.jpg"
  },
  "Placa Autoadhesiva Statuario": {
    primary: "/imagenes/Placa Autoadhesiva Statuario -1.jpg",
    secondary: "/imagenes/Placa Autoadhesiva Statuario-2.jpg"
  },
  "Rollo Autoadhesivo Calacatta": {
    primary: "/imagenes/Rollo Autoadhesivo Calacatta -1.jpg",
    secondary: "/imagenes/Rollo Autoadhesivo Calacatta -2.jpg",
    tertiary: "/imagenes/Rollo Autoadhesivo Calacatta -3.jpg",
  },
  "Rollo Autoadhesivo Marquina": {
    primary: "/imagenes/Rollo Autoadhesivo Marquina -1.jpg",
    secondary: "/imagenes/Rollo Autoadhesivo Marquina -2.jpg",
    tertiary: "/imagenes/Rollo Autoadhesivo Marquina -3.jpg", 
    quaternary: "/imagenes/Rollo Autoadhesivo Marquina -4.jpg"
  },
  "Rollo Simil Marmol Blanco": {
    primary: "/imagenes/Rollo Autoadhesivo Simil Marmol Blanco -1.jpg",
    secondary: "/imagenes/Rollo Autoadhesivo Simil Marmol Blanco -2.jpg",
    tertiary: "/imagenes/Rollo Autoadhesivo Simil Marmol Blanco -3.jpg"
  }, 

  "Rollo Vinilo Autoadhesivo Esmerilado": {
    primary: "/imagenes/Rollo Vinilo Autoadhesivo Esmerilado -1.jpg",
    secondary: "/imagenes/Rollo Vinilo Autoadhesivo Esmerilado -2.jpg",
    tertiary: "/imagenes/Rollo Vinilo Autoadhesivo Esmerilado -3.jpg"
  },
  "Wall Paper Autoadhesivo Blanco Simil Tela": {
    primary: "/imagenes/Wall Paper Autoadhesivo Blanco Simil Tela -1.jpg",
    secondary: "/imagenes/Wall Paper Autoadhesivo Blanco Simil Tela -2.jpg",
    tertiary: "/imagenes/Wall Paper Autoadhesivo Blanco Simil Tela -3.jpg"
  },
  "Wall Papel Autoadhesivo Blanco Simil Tela": {
    primary: "/imagenes/Wall Paper Autoadhesivo Blanco Simil Tela -1.jpg",
    secondary: "/imagenes/Wall Paper Autoadhesivo Blanco Simil Tela -2.jpg",
    tertiary: "/imagenes/Wall Paper Autoadhesivo Blanco Simil Tela -3.jpg"
  },
  "Rollo Autoadhesivo Simil Madera" : { primary: "/imagenes/Rollo Autoadhesivo Simil Madera -1.jpg", secondary: "/imagenes/Rollo Autoadhesivo Simil Madera -2.jpg", tertiary: "/imagenes/Rollo Autoadhesivo Simil Madera -3.jpg" 

  },  
  "Rollo Autoadhesivo Simil Marmol Blanco" : { primary: "/imagenes/Rollo Autoadhesivo Simil Marmol Blanco -1.jpg", secondary: "/imagenes/Rollo Autoadhesivo Simil Marmol Blanco -2.jpg", tertiary: "/imagenes/Rollo Autoadhesivo Simil Marmol Blanco -3.jpg"
    },
};

const FALLBACK_IMG = "https://via.placeholder.com/400x400/1a1a2e/ffffff?text=Sin+Imagen";

function formatDriveUrl(url) {
  if (!url) return "";
  let formatted = url.trim();
  if (formatted.includes("drive.google.com/file/d/")) {
    const match = formatted.match(/\/d\/(.+?)\//);
    if (match && match[1]) {
      return `https://lh3.googleusercontent.com/d/${match[1]}`;
    }
  } else if (formatted.includes("drive.google.com/open?id=")) {
    const match = formatted.match(/id=(.+)/);
    if (match && match[1]) {
      const id = match[1].split('&')[0];
      return `https://lh3.googleusercontent.com/d/${id}`;
    }
  } else if (formatted.includes("drive.google.com/uc?id=")) {
    const match = formatted.match(/id=(.+)/);
    if (match && match[1]) {
      const id = match[1].split('&')[0];
      return `https://lh3.googleusercontent.com/d/${id}`;
    }
  }
  return formatted;
}

const handleImgError = (e) => {
  if (e.target.src !== FALLBACK_IMG) {
    e.target.src = FALLBACK_IMG;
  }
};

// Devuelve { primary, secondary } o null si no hay coincidencia.
function getLocalImage(productName) {
  if (!productName) return null;
  const nameLower = productName.toLowerCase().trim();
  // Ordenado de más específico a menos para evitar match incorrecto
  for (const [key, imgs] of Object.entries(LOCAL_IMAGES)) {
    if (nameLower.includes(key.toLowerCase())) return imgs;
  }
  return null;
}

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Modal de detalle de producto
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [modalImgIndex, setModalImgIndex] = useState(0);

  // Estados para búsqueda y filtrado de categorías
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Todos");

  // Formateador de moneda para Pesos Argentinos (ARS)
  const formatARS = (price) => {
    if (price === 0) return 'Consultar precio';
    return new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: 'ARS',
      minimumFractionDigits: 0,
      maximumFractionDigits: 2
    }).format(price);
  };

  // Cerrar modal con tecla Escape
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setSelectedProduct(null); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Abrir modal
  const openModal = (product) => {
    setSelectedProduct(product);
    setModalImgIndex(0);
  };

  // Fetch Data from Google Sheets
  useEffect(() => {
    if (!GOOGLE_SHEETS_CSV_URL) {
      setTimeout(() => {
        setLoading(false);
        setError("No has configurado la URL de Google Sheets aún. Por favor, lee las instrucciones (walkthrough) para conectar tu documento.");
      }, 0);
      return;
    }

    Papa.parse(GOOGLE_SHEETS_CSV_URL, {
      download: true,
      header: true,
      complete: (results) => {
        const parsedProducts = results.data
          .filter(row => row.Nombre || row.NOMBRES || row.nombre) // Filter out empty rows
          .map((row, index) => {
            const name = row.Nombre || row.NOMBRES || row.nombre || "";
            const desc = row.Descripción || row.Descripcion || row.DESCRIPCIÓN || "";
            let priceVal = row.Precio || row.PRECIO || row.precio || "0";
            // Remove any $ signs or formatting before parsing
            priceVal = priceVal.replace(/[^0-9.,]/g, "");
            
            // Formatear separador decimal
            if (priceVal.includes(',') && priceVal.includes('.')) {
              priceVal = priceVal.replace(/\./g, "").replace(",", ".");
            } else if (priceVal.includes(',')) {
              priceVal = priceVal.replace(",", ".");
            }
            
            let img = row.FotoURL || row["FOTO URL"] || row.Foto || row.foto || "";
            img = formatDriveUrl(img);

            const categoryVal = row.Categoría || row.Categoria || row.CATEGORÍA || row.categoria || "";
            
            // Detección de Stock desde la planilla
            // Columnas soportadas: Stock, STOCK, stock, Sin Stock, SIN STOCK, sin stock, Estado, ESTADO, estado, Disponible, DISPONIBLE, disponible
            const stockVal = (
              row.Stock || row.STOCK || row.stock ||
              row["Sin Stock"] || row["SIN STOCK"] || row["sin stock"] ||
              row.Estado || row.ESTADO || row.estado ||
              row.Disponible || row.DISPONIBLE || row.disponible ||
              ""
            ).toString().trim().toLowerCase();

            let isOutOfStock = false;
            if (stockVal) {
              if (["no", "sin stock", "sinstock", "agotado", "0", "false", "falso", "sin"].includes(stockVal)) {
                isOutOfStock = true;
              }
            }

            // Detección automática de categoría basado en el nombre y/o columna
            let category = "Otros";
            const nameLower = name.toLowerCase();
            if (categoryVal) {
              category = categoryVal.trim();
            } else {
              if (nameLower.includes("placa")) category = "Placas";
              else if (nameLower.includes("wall") || nameLower.includes("panel") || nameLower.includes("wpc")) category = "Wall Panel";
              else if (nameLower.includes("piso") || nameLower.includes("lvt") || nameLower.includes("spc") || nameLower.includes("vinilico")) category = "Pisos";
              else if (nameLower.includes("rollo")) category = "Rollos";
            }
            
            // Use local image or placeholder if image URL is invalid
            const localImgs = getLocalImage(name);
            const finalImg = (img && img.startsWith("http"))
              ? img
              : (localImgs ? localImgs.primary : FALLBACK_IMG);
            const hoverImg = localImgs ? localImgs.secondary : null;
            
            return {
              id: index,
              name: name,
              description: desc,
              price: parseFloat(priceVal) || 0,
              image: finalImg,
              hoverImage: hoverImg,
              category: category,
              isOutOfStock: isOutOfStock
            };
          });
        setProducts(parsedProducts);
        setLoading(false);
      },
      error: (err) => {
        setError("Hubo un error al cargar los productos de Google Sheets: " + err.message);
        setLoading(false);
      }
    });
  }, []);

  // Cart Functions
  const addToCart = (product, closeModal = false) => {
    if (product.isOutOfStock) return;
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    if (closeModal) setSelectedProduct(null);
    setIsCartOpen(true);
  };

  const updateQuantity = (id, delta) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = item.quantity + delta;
        return newQty > 0 ? { ...item, quantity: newQty } : null;
      }
      return item;
    }).filter(Boolean));
  };

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  // Filtrado de productos por búsqueda y categoría
  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === "Todos" || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

const handleCheckout = () => {
  if (cart.length === 0) return;

  // Creamos el mensaje
  let message = "Hola! Quisiera realizar el siguiente pedido:%0A%0A";
  cart.forEach(item => {
    message += `- ${item.quantity}x ${item.name} (${formatARS(item.price)})%0A`;
  });
  
  if (totalPrice > 0) {
    message += `%0ATotal: ${formatARS(totalPrice)}%0A`;
  }

  // Usamos el formato wa.me que es el más directo y sin redirecciones extrañas
  // El número ya está formateado correctamente: 5493794685072
  const url = `https://wa.me/5493794685072?text=${message}`;
  
  window.open(url, "_blank");
};

  return (
    <div className="app">
      {/* Header Fijo */}
      <header className="header">
        <div className="logo"><img src="/logo.jpg" alt="PVCCtes Logo" className="logo-img" /></div>
        <div className="header-actions">
          <a href="https://www.instagram.com/pvcctes/" className="instagram-cta-btn header-cta" target="_blank" rel="noopener noreferrer">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
            </svg>
            Seguinos
          </a>
          <a href="https://www.tiktok.com/@pvcctes" className="social-icon-btn" aria-label="TikTok" target="_blank" rel="noopener noreferrer">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"></path>
            </svg>
          </a>
          <button className="cart-icon-btn" onClick={() => setIsCartOpen(true)} aria-label="Ver carrito">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
            </svg>
            {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
          </button>
        </div>
      </header>

      {/* Hero Fijo */}
      <section className="hero">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <span className="hero-subtitle">COLECCIÓN PREMIUM • CORRIENTES CAPITAL</span>
          <h1>Diseño Exclusivo para <span>Tus Espacios</span></h1>
          <p>Explora nuestra selección de revestimientos, placas y pisos vinílicos premium. Calidad y estética que transforman ambientes desde Corrientes Capital.</p>
        </div>
      </section>

      {/* Grilla Dinámica de Productos */}
      <main className="catalog-section">
        {/* Controles de Búsqueda y Categorías */}
        {!loading && !error && products.length > 0 && (
          <div className="catalog-controls">
            {/* Buscador */}
            <div className="search-bar-container">
              <svg className="search-icon" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
              <input 
                type="text" 
                placeholder="Buscar productos..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
              />
              {searchQuery && (
                <button className="clear-search-btn" onClick={() => setSearchQuery("")}>×</button>
              )}
            </div>

            {/* Filtros de Categorías */}
            <div className="category-tabs">
              {["Todos", "Placas", "Wall Panel", "Pisos", "Rollos"].map(cat => (
                <button 
                  key={cat} 
                  className={`category-tab-btn ${selectedCategory === cat ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        )}

        {loading && (
          <div className="loader-container">
            <div className="spinner"></div>
            <p>Cargando productos ...</p>
          </div>
        )}

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        {!loading && !error && products.length === 0 && (
          <div className="error-message">
            No se encontraron productos. Asegúrate de que el Google Sheets tenga datos.
          </div>
        )}

        {!loading && !error && products.length > 0 && filteredProducts.length === 0 && (
          <div className="error-message">
            No hay productos que coincidan con la búsqueda o categoría seleccionada.
          </div>
        )}

        {!loading && !error && filteredProducts.length > 0 && (
          <div className="grid">
            {filteredProducts.map(product => (
              <div key={product.id} className={`product-card ${product.isOutOfStock ? 'out-of-stock' : ''}`} onClick={() => openModal(product)}>
                <div className="product-image-container">
                  <img src={product.image} alt={product.name} className="product-image" onError={handleImgError} />
                  {product.hoverImage && (
                    <img src={product.hoverImage} alt={`${product.name} - vista 2`} className="product-image product-image-hover" onError={handleImgError} />
                  )}
                  {product.isOutOfStock ? (
                    <span className="product-category-badge out-of-stock-badge">SIN STOCK</span>
                  ) : (
                    <span className="product-category-badge">{product.category}</span>
                  )}
                  <div className="card-view-hint">Ver detalle</div>
                </div>
                <div className="product-content">
                  <h3 className="product-title">{product.name}</h3>
                  <p className="product-desc" style={{ whiteSpace: 'pre-line' }}>
                    {product.description}
                  </p>
                  <div className="product-footer">
                    <span className="product-price">{formatARS(product.price)}</span>
                    <button 
                      className={`add-btn ${product.isOutOfStock ? 'disabled' : ''}`}
                      disabled={product.isOutOfStock}
                      onClick={(e) => { e.stopPropagation(); addToCart(product); }}
                    >
                      {product.isOutOfStock ? 'Sin stock' : 'Agregar'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      <footer className="footer">
        <div className="footer-content">
          <div className="footer-brand">
            <img src="/logo.jpg" alt="PVCCtes Logo" className="footer-logo-img" />
            <p className="footer-desc">Revestimientos y acabados de alta gama para proyectos residenciales y comerciales. Envíos desde Corrientes Capital.</p>
          </div>
          <div className="footer-socials">
            <a href="https://www.instagram.com/pvcctes/" className="footer-social-btn" aria-label="Instagram" target="_blank" rel="noopener noreferrer">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </a>
            <a href="https://www.tiktok.com/@pvcctes" className="footer-social-btn" aria-label="TikTok" target="_blank" rel="noopener noreferrer">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"></path>
              </svg>
            </a>
            <a href={`https://wa.me/${WHATSAPP_NUMBER}`} className="footer-social-btn" aria-label="WhatsApp" target="_blank" rel="noopener noreferrer">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
              </svg>
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} PVC.ctes. Todos los derechos reservados.</p>
        </div>
      </footer>

      {/* Cart Drawer */}
      <div className={`cart-overlay ${isCartOpen ? 'open' : ''}`} onClick={() => setIsCartOpen(false)}></div>
      <div className={`cart-drawer ${isCartOpen ? 'open' : ''}`}>
        <div className="cart-header">
          <h2>Tu Pedido</h2>
          <button className="close-btn" onClick={() => setIsCartOpen(false)}>×</button>
        </div>
        
        <div className="cart-items">
          {cart.length === 0 ? (
            <p style={{ color: 'var(--text-muted)' }}>El carrito está vacío.</p>
          ) : (
            cart.map(item => (
              <div key={item.id} className="cart-item">
                <img src={item.image} alt={item.name} className="cart-item-img" onError={handleImgError} />
                <div className="cart-item-details">
                  <div className="cart-item-title">{item.name}</div>
                  <div className="cart-item-price">{formatARS(item.price * item.quantity)}</div>
                  <div className="qty-controls">
                    <button className="qty-btn" onClick={() => updateQuantity(item.id, -1)}>-</button>
                    <span>{item.quantity}</span>
                    <button className="qty-btn" onClick={() => updateQuantity(item.id, 1)}>+</button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="cart-footer">
          {totalPrice > 0 && (
            <div className="total-row">
              <span>Total:</span>
              <span>{formatARS(totalPrice)}</span>
            </div>
          )}
          <button className="whatsapp-btn" onClick={handleCheckout} disabled={cart.length === 0}>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
            </svg>
            Enviar por WhatsApp
          </button>
        </div>
      </div>

      {/* Modal de detalle de producto */}
      {selectedProduct && (() => {
        const imgs = [selectedProduct.image, selectedProduct.hoverImage].filter(Boolean);
        return (
          <div className="modal-overlay" onClick={() => setSelectedProduct(null)}>
            <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
              <button className="modal-close-btn" onClick={() => setSelectedProduct(null)}>×</button>

              {/* Galería */}
              <div className="modal-gallery">
                <div className="modal-main-img-wrap">
                  <img
                    src={imgs[modalImgIndex]}
                    alt={selectedProduct.name}
                    className="modal-main-img"
                    onError={handleImgError}
                  />
                  {selectedProduct.isOutOfStock ? (
                    <span className="modal-category-badge out-of-stock-badge">SIN STOCK</span>
                  ) : (
                    <span className="modal-category-badge">{selectedProduct.category}</span>
                  )}
                </div>
                {imgs.length > 1 && (
                  <div className="modal-thumbs">
                    {imgs.map((src, i) => (
                      <button
                        key={i}
                        className={`modal-thumb ${modalImgIndex === i ? 'active' : ''}`}
                        onClick={() => setModalImgIndex(i)}
                      >
                        <img src={src} alt={`Vista ${i + 1}`} onError={handleImgError} />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Info */}
              <div className="modal-info">
                <h2 className="modal-title">{selectedProduct.name}</h2>
                {selectedProduct.description && (
                  <p className="modal-desc">{selectedProduct.description}</p>
                )}
                {selectedProduct.isOutOfStock && (
                  <div className="modal-stock-status out-of-stock-status">
                    ⚠️ Este producto se encuentra actualmente sin stock disponible.
                  </div>
                )}
                <div className="modal-footer">
                  <span className="modal-price">{formatARS(selectedProduct.price)}</span>
                  <button
                    className={`modal-add-btn ${selectedProduct.isOutOfStock ? 'disabled' : ''}`}
                    disabled={selectedProduct.isOutOfStock}
                    onClick={() => addToCart(selectedProduct, true)}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
                      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
                    </svg>
                    {selectedProduct.isOutOfStock ? 'Sin stock' : 'Agregar al pedido'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      })()}

      {/* Botones de acción flotantes (WhatsApp y Carrito) */}
      <div className="floating-actions">
        {totalItems > 0 && (
          <button className="floating-btn floating-cart-btn" onClick={() => setIsCartOpen(true)} aria-label="Ver carrito">
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
            </svg>
            <span className="floating-cart-badge">{totalItems}</span>
          </button>
        )}
        
        <a 
          href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hola!%20Quisiera%20hacer%20una%20consulta%20sobre%20sus%20productos.`} 
          className="floating-btn floating-whatsapp-btn" 
          target="_blank" 
          rel="noopener noreferrer"
          aria-label="Contactar por WhatsApp"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.557-5.343 11.897-11.953 11.897-2.006 0-3.973-.504-5.717-1.465L0 24zm6.59-4.846c1.6.95 3.198 1.45 4.817 1.452 5.426.002 9.84-4.412 9.843-9.843.002-2.63-1.023-5.102-2.88-6.96A9.782 9.782 0 0 0 12.008 1.9c-5.429 0-9.843 4.413-9.845 9.845-.001 1.76.46 3.473 1.336 4.985L2.553 21.41l4.908-1.28c.32.073.64.12.96.12v.004zM16.924 13.91c-.266-.134-1.58-.78-1.825-.87-.247-.09-.427-.134-.607.135-.18.27-.7.87-.856 1.05-.157.18-.315.203-.58.07-.267-.134-1.127-.416-2.148-1.328-.795-.71-1.332-1.586-1.488-1.854-.157-.27-.017-.416.117-.55.12-.12.267-.315.4-.473.135-.157.18-.27.27-.45.09-.18.045-.337-.02-.472-.069-.135-.607-1.462-.832-2.003-.22-.53-.443-.458-.607-.466-.157-.008-.337-.008-.517-.008-.18 0-.472.067-.72.337-.248.27-1.012.99-1.012 2.41 0 1.42 1.035 2.79 1.18 2.98.145.19 2.037 3.11 4.935 4.36.69.298 1.229.476 1.65.61.696.22 1.33.19 1.83.115.556-.08 1.58-.646 1.8-.1.238.225.646.225 1.238.157 1.37.075.148-.067.225-.202.135-.58.07-.27-.135-.4-.27-.135-.54-.202-.58-.337-.045z"/>
          </svg>
        </a>
      </div>
    </div>
  );
}

export default App;
