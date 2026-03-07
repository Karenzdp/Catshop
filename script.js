const { useState, useEffect, useRef } = React;

// ── DATOS ──────────────────────────────────────
const CATEGORIAS = [
  {
    id: "juguetes", emoji: "🧸", label: "Juguetes",
    productos: [
      { id: 101, nombre: "Pelotas",               desc: "Ligeras y divertidas",           detalle: "Pack de 3 pelotas de diferentes texturas. Ideales para juego solo o en compañía.",    precio: "$10.000", img: "https://www.agrocampo.com.co/media/catalog/product/cache/d51e0dc10c379a6229d70d752fc46d83/3/3/333303916-min.jpg" },
      { id: 102, nombre: "Ratones de juguete",    desc: "Instinto cazador activado",       detalle: "Set de 5 ratones con relleno de hierba gatera. Irresistibles para cualquier gato.",   precio: "$8.000", img: "https://www.agrocampo.com.co/media/catalog/product/cache/d51e0dc10c379a6229d70d752fc46d83/3/3/333300935-min.jpg" },
      { id: 103, nombre: "Juguetes con plumas",   desc: "Simula presas reales",            detalle: "Varita telescópica con plumas naturales. Estimula el instinto de caza.",              precio: "$15.000", img: "https://www.icasa.com/wp-content/uploads/2024/10/ch2022-juguete-para-gatos-con-varilla-con-bola-y-colas-de-plumas-46-cm_general_4857.jpg.webp" },
      { id: 104, nombre: "Juguetes interactivos", desc: "Estimula su instinto natural",    detalle: "Movimiento aleatorio, batería incluida. Mantiene a tu gato activo por horas.",        precio: "$30.000", img: "https://www.agrocampo.com.co/media/catalog/product/cache/dd0974c17aa11c1008feb0c4f8e4080c/3/3/333302456-min.jpg" },
      { id: 105, nombre: "Láser para gatos",      desc: "Horas de diversión garantizadas", detalle: "Láser seguro, 3 velocidades y modo automático. Incluye puntero manual.",              precio: "$15.000", img: "https://http2.mlstatic.com/D_Q_NP_2X_674925-MCO80737463709_112024-T.webp" },
    ]
  },
  {
    id: "descanso", emoji: "🛏️", label: "Descanso",
    productos: [
      { id: 201, nombre: "Camas para gatos", desc: "El descanso que merece",     detalle: "Memory foam lavable a máquina. Bordes acolchados para mayor confort.",           precio: "$50.000", img: "https://media.falabella.com/sodimacCO/685457_01/w=1500,h=1500,fit=cover" },
      { id: 202, nombre: "Mantas suaves",    desc: "Calidez y suavidad extrema", detalle: "Microfibra ultra suave, lavable. Tamaño 60x80 cm, ideal para camas y sofás.",    precio: "$20.000", img: "https://http2.mlstatic.com/D_NQ_NP_602236-MLA99452205558_112025-O.webp" },
      { id: 203, nombre: "Casas para gatos", desc: "Su refugio personal",        detalle: "Estructura de madera con cubierta de felpa. Entrada redonda, piso acolchado.",   precio: "$95.000", img: "https://http2.mlstatic.com/D_Q_NP_812023-CBT81666585879_122024-O.webp" },
      { id: 204, nombre: "Hamacas",          desc: "Relax al siguiente nivel",   detalle: "Se fija a cualquier ventana con ventosas. Soporta hasta 8 kg. Lavable.",         precio: "$45.000", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLF2S0Ts8sd6_SVStc9V3o_ztNqxw2m3eknw&s" },
    ]
  },
  {
    id: "alimentacion", emoji: "🍽️", label: "Alimentación",
    productos: [
      { id: 301, nombre: "Platos",                  desc: "Diseño antideslizante",  detalle: "Cerámica libre de BPA. Base antideslizante, apta para lavavajillas.",                precio: "$25.000",  img: "https://www.tierragro.com/cdn/shop/files/Comederodoblegato.jpg?v=1727212337" },
      { id: 302, nombre: "Dispensadores de comida", desc: "Alimentación automática", detalle: "Programable hasta 4 comidas al día. Capacidad 1.5 L. Pantalla LCD.",               precio: "$95.000", img: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcRb_hBVX8LuTuxt-lIQGZJM49jTVsw8z_tQGmYb-6XPg0M1DKAHVKfHUjiqwPtaOKpvp-mYHvaBynFuxa5CTS6rsbrs9KXGqakJXjavNMYYEQDU02kNeh27nM9M6rZEvjVv5cL0yA&usqp=CAc" },
      { id: 303, nombre: "Fuentes de agua",         desc: "Hidratación constante",  detalle: "Flujo continuo filtrado. Silencio total, 1.5 L de capacidad. Filtro incluido.",     precio: "$85.000",  img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2XPe-r-RhI121Jtvehy8JDPaMb3LhL-rYVg&s" },
    ]
  },
  {
    id: "moda", emoji: "🎀", label: "Moda y estilo",
    productos: [
      { id: 401, nombre: "Collares",              desc: "Elegancia y seguridad",     detalle: "Cuero vegano con hebilla de liberación rápida. Ajustable de 18 a 30 cm.",        precio: "$15.000", img: "https://http2.mlstatic.com/D_NQ_NP_604216-MLA95216179188_102025-O.webp" },
      { id: 402, nombre: "Collares con cascabel", desc: "Siempre sabrás dónde está", detalle: "Tela resistente, cascabel metálico suave. Hebilla de seguridad incluida.",        precio: "$12.000", img: "https://anavapets.pe/wp-content/uploads/2024/02/5-3.png" },
      { id: 403, nombre: "Pañuelos",              desc: "El toque fashionista",       detalle: "100% algodón, lavable. Talla única ajustable. Varios diseños disponibles.",       precio: "$18.000", img: "https://c3804770fc.cbaul-cdnwnd.com/b47ad32b9266d87035a7836335cf1839/200000007-804ca8131c/pa%C3%B1oletas%202-8.JPG?ph=c3804770fcImagenes/panuelos.JPG" },
      { id: 404, nombre: "Ropa para gatos",       desc: "Comodidad y mucho estilo",   detalle: "Disponible en tallas XS, S y M. Tejido elástico y transpirable. Lavable.",       precio: "$40.000", img: "https://down-co.img.susercontent.com/file/b1b4f804aa2c73dbc188c1686bb89aff" },
    ]
  },
  {
    id: "higiene", emoji: "🧼", label: "Higiene",
    productos: [
      { id: 501, nombre: "Arenas para gatos", desc: "Control de olores superior",  detalle: "Aglutinante de bentonita, control de olor 48h. Bolsa de 10 kg.",              precio: "$35.000", img: "https://www.tierragro.com/cdn/shop/files/7702026186289.jpg?v=1692393634&width=1200" },
      { id: 502, nombre: "Areneros",          desc: "Limpieza sin complicaciones", detalle: "Tapa con filtro de carbón activo. Incluye pala. Fácil de limpiar.",           precio: "$25.000", img: "https://exitocol.vtexassets.com/arquivos/ids/23750206/caja-arenero-para-gato-plastico-color-verde-armaty.jpg?v=638572680794270000" },
      { id: 503, nombre: "Palas para arena",  desc: "Práctica y resistente",       detalle: "Ranuras anchas, mango ergonómico. Apta para todo tipo de arena.",             precio: "$6.000", img: "https://laikapp.s3.amazonaws.com/dev_images_products/ce88bb05066fa9f5b94ddffe3735004b_1747762012.jpg" },
      { id: 504, nombre: "Cepillos",          desc: "Pelaje brillante y sin nudos", detalle: "Cerdas de acero inoxidable con punta redondeada. Mango antideslizante.",     precio: "$18.000", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSyaPPhbiLXz5vZe0x1S_jH7AEyODCda4wC9Q&s" },
    ]
  },
  {
    id: "ejercicio", emoji: "🧗", label: "Diversión y ejercicio",
    productos: [
      { id: 601, nombre: "Rascadores",           desc: "Protege tus muebles",      detalle: "Sisal natural trenzado, base estable con juguete colgante. Alto 60 cm.",      precio: "$55.000",  img: "https://media.falabella.com/falabellaCO/132665000_01/w=1500,h=1500,fit=cover" },
      { id: 602, nombre: "Torres para gatos",    desc: "El reino de tu gato",      detalle: "3 niveles, 2 cuevas y plataformas. Tapizado en felpa. Fácil montaje.",        precio: "$180.000", img: "https://ergonomus.co/cdn/shop/products/1220018-4.jpg?v=1680531330" },
      { id: 603, nombre: "Gimnasios para gatos", desc: "Actividad física completa", detalle: "5 niveles con rascador, hamaca, cueva y juguetes incluidos. Soporta 15 kg.", precio: "$250.000", img: "https://media.falabella.com/sodimacCO/888806_02/w=1160" },
    ]
  },
];

const FEATURES = [
  { icono: "fa-solid fa-award",      label: "Calidad\nGarantizada"  },
  { icono: "fa-solid fa-star",       label: "Diversión\nGarantizada" },
  { icono: "fa-solid fa-truck-fast", label: "Envío Rápido\ny Seguro" }
];


// ── HOOK: useInView ────────────────────────────
// Observa cuándo un elemento entra al viewport y activa
// la animación fade-up. Se desconecta tras la primera vez.
function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return [ref, inView];
}


// ── COMPONENTE: LOADER ─────────────────────────
// Pantalla de carga inicial. useEffect dispara onDone
// tras 1800ms, lo que cambia loading→false en App.
function Loader({ onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 1800);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className="cat-loader" aria-label="Cargando CatStore">
      <p className="loader-paw" aria-hidden="true">🐾</p>
      <p className="loader-brand">CatStore</p>
      <div className="loader-bar" role="progressbar" aria-label="Cargando...">
        <div className="loader-bar-fill"></div>
      </div>
    </section>
  );
}


// ── COMPONENTE: PARTÍCULAS HERO ────────────────
function HeroParticles() {
  const emojis = ["🐾", "✨", "🐱", "⭐", "💛", "🐾", "✨"];
  return (
    <div className="hero-particles" aria-hidden="true">
      {emojis.map((e, i) => (
        <span key={i} className={`hero-particle particle-${i}`}>{e}</span>
      ))}
    </div>
  );
}


// ── COMPONENTE: TARJETA ────────────────────────
// article: unidad de contenido independiente (un producto).
// useState(volteada) controla el flip 3D.
// useState(clicked) dispara animación pulse al agregar.
// useInView activa fade-up al entrar al viewport.
function Tarjeta({ producto, onAgregar, delay = 0 }) {
  const [volteada, setVolteada] = useState(false);
  const [ref, inView]           = useInView();
  const [clicked, setClicked]   = useState(false);

  function handleAgregar() {
    setClicked(true);
    onAgregar(producto);
    setVolteada(false);
    setTimeout(() => setClicked(false), 600);
  }

  return (
    <article
      ref={ref}
      className={`cat-card-wrap fade-up ${inView ? "visible" : ""}`}
      style={{ transitionDelay: `${delay}ms` }}
      aria-label={producto.nombre}
    >
      <div className={`cat-card ${volteada ? "flip" : ""}`}>

        {/* Cara frontal */}
        <div className="cat-card-front">
          <figure className="card-img-wrap">
            <img src={producto.img} alt={producto.nombre} />
            <div className="card-img-overlay" aria-hidden="true"></div>
            <span className="card-price-badge" aria-hidden="true">{producto.precio}</span>
          </figure>
          <div className="cat-card-info">
            <h3>{producto.nombre}</h3>
            <p>{producto.desc}</p>
          </div>
          <footer className="cat-card-footer">
            <span className="cat-price">{producto.precio}</span>
            <button className="cat-btn-info" onClick={() => setVolteada(true)}>
              Más info
            </button>
          </footer>
        </div>

        {/* Cara trasera */}
        <div className="cat-card-back">
          <div className="back-icon-wrap">
            <p className="back-icon" aria-hidden="true">🐱</p>
          </div>
          <h3>{producto.nombre}</h3>
          <p className="detalle">{producto.detalle}</p>
          <p className="precio-back">{producto.precio}</p>
          <div className="card-back-actions">
            <button className="cat-btn-volver" onClick={() => setVolteada(false)}>← Volver</button>
            <button
              className={`cat-btn-agregar ${clicked ? "agregar-pulse" : ""}`}
              onClick={handleAgregar}
            >
              🛒 Agregar
            </button>
          </div>
        </div>

      </div>
    </article>
  );
}


// ── COMPONENTE: PÁGINA INICIO ──────────────────
// Tres secciones internas: hero, features y productos destacados.
// Cada una tiene su propio useInView para la animación de entrada.
function PaginaInicio({ irAProductos, onAgregar }) {
  const [featRef, featInView] = useInView();
  const [destRef, destInView] = useInView();

  function verOfertas() {
    document.querySelector(".cat-productos-section")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <section aria-label="Inicio">

      {/* HERO */}
      <section className="cat-hero" aria-label="Bienvenida">
        <HeroParticles />
        <div className="cat-hero-texto hero-animate">
          <p className="hero-badge">🐾 Nueva Colección 2026</p>
          <h1 className="cat-hero-titulo">¡Mima a tu rey<br />de la casa!</h1>
          <p className="cat-hero-sub">
            Todo lo que tu gato necesita para ser feliz: accesorios premium,
            juguetes irresistibles y camas de ensueño.
          </p>
          <div className="hero-btns">
            <button className="btn-naranja btn-shine" onClick={irAProductos}>
              Explorar Colección
            </button>
            <button className="btn-outline" onClick={verOfertas}>Ver ofertas →</button>
          </div>
        </div>
        <figure className="cat-hero-img hero-img-animate">
          <img
            src="https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=600&q=80"
            alt="Gato feliz mirando a cámara"
          />
          <figcaption className="hero-img-badge">⭐ +500 clientes felices</figcaption>
        </figure>
      </section>

      {/* FEATURES */}
      <section
        ref={featRef}
        className={`cat-features fade-up ${featInView ? "visible" : ""}`}
        aria-label="Beneficios"
      >
        {FEATURES.map((f, i) => (
          <article className="cat-feature-item" key={i} style={{ transitionDelay: `${i * 120}ms` }}>
            <div className="cat-feature-icon" aria-hidden="true">
              <i className={f.icono}></i>
            </div>
            <span style={{ whiteSpace: "pre-line" }}>{f.label}</span>
          </article>
        ))}
      </section>

      {/* PRODUCTOS DESTACADOS */}
      <section className="cat-productos-section" ref={destRef} aria-label="Productos destacados">
        <header className={`fade-up ${destInView ? "visible" : ""}`}>
          <h2 className="cat-section-title">
            <span className="title-accent">Productos</span> Destacados
          </h2>
        </header>
        <div className="cat-productos-grid">
          {CATEGORIAS.flatMap(c => c.productos).slice(0, 4).map((p, i) => (
            <Tarjeta key={p.id} producto={p} onAgregar={onAgregar} delay={i * 100} />
          ))}
        </div>
      </section>

    </section>
  );
}


// ── COMPONENTE: SECCIÓN DE CATEGORÍA ──────────
// section semántica por cada categoría del catálogo.
// useInView anima el header al entrar al viewport.
function SeccionCategoria({ categoria, onAgregar }) {
  const [ref, inView] = useInView();

  return (
    <section className="cat-categoria-seccion" aria-label={categoria.label}>
      <header
        ref={ref}
        className={`cat-categoria-header fade-up ${inView ? "visible" : ""}`}
      >
        <span className="cat-categoria-emoji" aria-hidden="true">{categoria.emoji}</span>
        <h3 className="cat-categoria-titulo">{categoria.label}</h3>
        <div className="cat-categoria-linea" aria-hidden="true"></div>
      </header>
      <div className="cat-productos-grid">
        {categoria.productos.map((p, i) => (
          <Tarjeta key={p.id} producto={p} onAgregar={onAgregar} delay={i * 80} />
        ))}
      </div>
    </section>
  );
}


// ── COMPONENTE: PÁGINA PRODUCTOS ───────────────
// useState(filtroActivo) controla qué categorías se muestran.
// useEffect hace scroll al tope al montar la página.
// nav de filtros con aria-pressed para accesibilidad.
function PaginaProductos({ onAgregar, categoriaInicial }) {
  const [filtroActivo, setFiltroActivo] = useState(categoriaInicial || CATEGORIAS[0].id);

  const categoriaActiva = CATEGORIAS.find(c => c.id === filtroActivo);

  useEffect(() => {
    window.scrollTo({ top: 100, behavior: "smooth" });
  }, []);

  return (
    <section className="cat-productos-section" aria-label="Tienda">

      <h2 className="cat-section-title page-title-animate">
        Nuestra <span className="title-accent">Tienda</span>
      </h2>

      {/* Filtros de categoría — sin "Todos" */}
      <nav className="cat-productos-filtros" aria-label="Filtrar por categoría">
        {CATEGORIAS.map(c => (
          <button
            key={c.id}
            className={`filtro-btn ${filtroActivo === c.id ? "activo" : ""}`}
            onClick={() => setFiltroActivo(c.id)}
            aria-pressed={filtroActivo === c.id}
          >
            <span className="filtro-emoji">{c.emoji}</span>
            <span className="filtro-label">{c.label}</span>
          </button>
        ))}
      </nav>

      {/* Una sola categoría activa */}
      {categoriaActiva && (
        <SeccionCategoria
          key={categoriaActiva.id}
          categoria={categoriaActiva}
          onAgregar={onAgregar}
        />
      )}

    </section>
  );
}


// ── COMPONENTE: PÁGINA ACERCA ──────────────────
// section general con articles para cada valor/beneficio.
// useInView dispara la animación escalonada de los articles.
function PaginaAcerca() {
  const [ref, inView] = useInView();

  return (
    <section className="cat-acerca" aria-label="Sobre nosotros">
      <p className="acerca-hero-emoji" aria-hidden="true">🐱</p>
      <h1 className="page-title-animate">Sobre CatStore</h1>
      <p>
        Somos una tienda especializada en accesorios felinos, fundada por amantes
        de los gatos. Nuestra misión es ofrecer productos de la más alta calidad
        para que tu gato viva como el rey o reina que es.
      </p>
      <div className="cat-acerca-features" ref={ref}>
        {[
          { icon: "fa-solid fa-heart",        titulo: "Con amor",     desc: "Cada producto seleccionado con cuidado" },
          { icon: "fa-solid fa-shield-halved", titulo: "Calidad",      desc: "Materiales seguros y certificados"      },
          { icon: "fa-solid fa-truck-fast",    titulo: "Envío rápido", desc: "Entrega en 24-48 horas"                }
        ].map((f, i) => (
          <article
            className={`acerca-feat fade-up ${inView ? "visible" : ""}`}
            key={i}
            style={{ transitionDelay: `${i * 150}ms` }}
          >
            <i className={f.icon} aria-hidden="true"></i>
            <h4>{f.titulo}</h4>
            <p>{f.desc}</p>
          </article>
        ))}
      </div>
    </section>
  );
}


// ── COMPONENTE: BUSCADOR ───────────────────────
// Barra expandible. Filtra sobre todos los productos de todas las categorías.
function Buscador({ onCerrar, onSeleccionar }) {
  const [query, setQuery] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const todos = CATEGORIAS.flatMap(c =>
    c.productos.map(p => ({ ...p, categoriaLabel: c.label, categoriaEmoji: c.emoji, categoriaId: c.id }))
  );

  const resultados = query.trim().length < 2 ? [] : todos.filter(p =>
    p.nombre.toLowerCase().includes(query.toLowerCase()) ||
    p.desc.toLowerCase().includes(query.toLowerCase()) ||
    p.categoriaLabel.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="buscador-overlay" onClick={e => e.target === e.currentTarget && onCerrar()}>
      <section className="buscador-panel" aria-label="Buscador">
        <div className="buscador-input-wrap">
          <i className="fa-solid fa-magnifying-glass buscador-icon" aria-hidden="true"></i>
          <input
            ref={inputRef}
            type="search"
            className="buscador-input"
            placeholder="Buscar productos..."
            value={query}
            onChange={e => setQuery(e.target.value)}
            aria-label="Buscar productos"
          />
          <button className="buscador-cerrar" onClick={onCerrar} aria-label="Cerrar busqueda">x</button>
        </div>

        {query.trim().length >= 2 && (
          <div className="buscador-resultados">
            {resultados.length === 0 ? (
              <p className="buscador-vacio">Sin resultados para "<strong>{query}</strong>"</p>
            ) : (
              <ul className="buscador-lista" role="listbox">
                {resultados.map(p => (
                  <li
                    key={p.id}
                    className="buscador-item buscador-item-clickable"
                    role="option"
                    onClick={() => onSeleccionar(p.categoriaId)}
                    title={"Ver " + p.nombre + " en la tienda"}
                  >
                    <img src={p.img} alt={p.nombre} className="buscador-thumb" />
                    <div className="buscador-item-info">
                      <span className="buscador-item-cat">{p.categoriaEmoji} {p.categoriaLabel}</span>
                      <strong className="buscador-item-nombre">{p.nombre}</strong>
                      <span className="buscador-item-desc">{p.desc}</span>
                    </div>
                    <div className="buscador-item-right">
                      <span className="buscador-item-precio">{p.precio}</span>
                      <span className="buscador-ir">Ver en tienda</span>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        {query.trim().length < 2 && (
          <p className="buscador-hint">Escribe al menos 2 caracteres para buscar</p>
        )}
      </section>
    </div>
  );
}


// ── COMPONENTE: CHECKOUT MODAL ────────────────
// Simulación de pago en 3 pasos: Envío → Pago → Confirmación
function CheckoutModal({ carrito, onCerrar, onPagoExitoso }) {
  const [paso, setPaso] = useState(1);
  const [cargando, setCargando] = useState(false);
  const [form, setForm] = useState({
    nombre: "", apellido: "", email: "", telefono: "",
    direccion: "", ciudad: "", departamento: "",
    metodoPago: "tarjeta",
    numeroTarjeta: "", titular: "", vencimiento: "", cvv: "",
    numeroNequi: "", numeroEfectivo: ""
  });
  const [errores, setErrores] = useState({});

  const total = carrito.reduce((acc, p) => {
    const num = parseInt(p.precio.replace(/\D/g, ""), 10);
    return acc + (isNaN(num) ? 0 : num);
  }, 0);

  const agrupado = carrito.reduce((acc, p) => {
    if (!acc[p.id]) acc[p.id] = { ...p, cantidad: 0 };
    acc[p.id].cantidad++;
    return acc;
  }, {});
  const items = Object.values(agrupado);

  function campo(key, valor) {
    setForm(f => ({ ...f, [key]: valor }));
    setErrores(e => ({ ...e, [key]: "" }));
  }

  function validarPaso1() {
    const e = {};
    if (!form.nombre.trim())     e.nombre     = "Requerido";
    if (!form.apellido.trim())   e.apellido   = "Requerido";
    if (!form.email.includes("@")) e.email    = "Email inválido";
    if (!form.telefono.trim())   e.telefono   = "Requerido";
    if (!form.direccion.trim())  e.direccion  = "Requerido";
    if (!form.ciudad.trim())     e.ciudad     = "Requerido";
    if (!form.departamento.trim()) e.departamento = "Requerido";
    setErrores(e);
    return Object.keys(e).length === 0;
  }

  function validarPaso2() {
    const e = {};
    if (form.metodoPago === "tarjeta") {
      const num = form.numeroTarjeta.replace(/\s/g, "");
      if (num.length < 16) e.numeroTarjeta = "Número inválido";
      if (!form.titular.trim()) e.titular = "Requerido";
      if (!form.vencimiento.match(/^\d{2}\/\d{2}$/)) e.vencimiento = "Formato MM/AA";
      if (form.cvv.length < 3) e.cvv = "CVV inválido";
    } else if (form.metodoPago === "nequi") {
      if (form.numeroNequi.length < 10) e.numeroNequi = "Número inválido";
    } else if (form.metodoPago === "efectivo") {
      if (!form.numeroEfectivo.trim()) e.numeroEfectivo = "Ingresa tu número";
    }
    setErrores(e);
    return Object.keys(e).length === 0;
  }

  function siguientePaso() {
    if (paso === 1 && validarPaso1()) setPaso(2);
    else if (paso === 2 && validarPaso2()) {
      setCargando(true);
      setTimeout(() => { setCargando(false); setPaso(3); }, 2200);
    }
  }

  function formatTarjeta(v) {
    return v.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();
  }
  function formatVencimiento(v) {
    const digits = v.replace(/\D/g, "").slice(0, 4);
    return digits.length > 2 ? digits.slice(0, 2) + "/" + digits.slice(2) : digits;
  }

  const METODOS = [
    { id: "tarjeta", icon: "fa-solid fa-credit-card", label: "Tarjeta" },
    { id: "nequi",   icon: "fa-solid fa-mobile-screen", label: "Nequi" },
    { id: "efectivo", icon: "fa-solid fa-money-bill-wave", label: "Efectivo" },
  ];

  const orderId = `CS-${Date.now().toString().slice(-6)}`;

  return (
    <div className="checkout-overlay" onClick={e => { if (e.target === e.currentTarget && paso !== 3) onCerrar(); }}>
      <div className="checkout-modal" role="dialog" aria-modal="true" aria-label="Proceso de pago">

        {/* Header */}
        <header className="checkout-header">
          <div className="checkout-header-top">
            <span className="checkout-brand">🐾 CatStore</span>
            {paso < 3 && (
              <button className="checkout-close" onClick={onCerrar} aria-label="Cerrar">✕</button>
            )}
          </div>
          {paso < 3 && (
            <div className="checkout-steps">
              {["Envío", "Pago", "Confirmación"].map((label, i) => (
                <div key={i} className={`checkout-step ${paso === i+1 ? "active" : ""} ${paso > i+1 ? "done" : ""}`}>
                  <div className="step-circle">{paso > i+1 ? "✓" : i+1}</div>
                  <span>{label}</span>
                </div>
              ))}
            </div>
          )}
        </header>

        <div className="checkout-body">

          {/* ── PASO 1: DATOS DE ENVÍO ── */}
          {paso === 1 && (
            <div className="checkout-paso">
              <h3 className="checkout-paso-titulo">📦 Datos de envío</h3>
              <div className="checkout-grid-2">
                <div className="checkout-field">
                  <label>Nombre</label>
                  <input value={form.nombre} onChange={e => campo("nombre", e.target.value)} placeholder="María" className={errores.nombre ? "error" : ""} />
                  {errores.nombre && <span className="field-error">{errores.nombre}</span>}
                </div>
                <div className="checkout-field">
                  <label>Apellido</label>
                  <input value={form.apellido} onChange={e => campo("apellido", e.target.value)} placeholder="García" className={errores.apellido ? "error" : ""} />
                  {errores.apellido && <span className="field-error">{errores.apellido}</span>}
                </div>
                <div className="checkout-field">
                  <label>Correo electrónico</label>
                  <input type="email" value={form.email} onChange={e => campo("email", e.target.value)} placeholder="correo@ejemplo.com" className={errores.email ? "error" : ""} />
                  {errores.email && <span className="field-error">{errores.email}</span>}
                </div>
                <div className="checkout-field">
                  <label>Teléfono</label>
                  <input value={form.telefono} onChange={e => campo("telefono", e.target.value)} placeholder="300 123 4567" className={errores.telefono ? "error" : ""} />
                  {errores.telefono && <span className="field-error">{errores.telefono}</span>}
                </div>
              </div>
              <div className="checkout-field full">
                <label>Dirección</label>
                <input value={form.direccion} onChange={e => campo("direccion", e.target.value)} placeholder="Calle 123 # 45-67, Apto 8" className={errores.direccion ? "error" : ""} />
                {errores.direccion && <span className="field-error">{errores.direccion}</span>}
              </div>
              <div className="checkout-grid-2">
                <div className="checkout-field">
                  <label>Ciudad</label>
                  <input value={form.ciudad} onChange={e => campo("ciudad", e.target.value)} placeholder="Bogotá" className={errores.ciudad ? "error" : ""} />
                  {errores.ciudad && <span className="field-error">{errores.ciudad}</span>}
                </div>
                <div className="checkout-field">
                  <label>Departamento</label>
                  <input value={form.departamento} onChange={e => campo("departamento", e.target.value)} placeholder="Cundinamarca" className={errores.departamento ? "error" : ""} />
                  {errores.departamento && <span className="field-error">{errores.departamento}</span>}
                </div>
              </div>

              {/* Resumen lateral en paso 1 */}
              <div className="checkout-resumen-mini">
                <p className="resumen-mini-titulo">🛒 Tu pedido ({items.length} {items.length === 1 ? "producto" : "productos"})</p>
                {items.map(it => (
                  <div key={it.id} className="resumen-mini-item">
                    <span>{it.nombre} ×{it.cantidad}</span>
                    <span>{it.precio}</span>
                  </div>
                ))}
                <div className="resumen-mini-total">
                  <strong>Total</strong>
                  <strong>${total.toLocaleString("es-CO")}</strong>
                </div>
              </div>
            </div>
          )}

          {/* ── PASO 2: MÉTODO DE PAGO ── */}
          {paso === 2 && (
            <div className="checkout-paso">
              <h3 className="checkout-paso-titulo">💳 Método de pago</h3>
              <div className="metodos-pago">
                {METODOS.map(m => (
                  <button
                    key={m.id}
                    className={`metodo-btn ${form.metodoPago === m.id ? "selected" : ""}`}
                    onClick={() => campo("metodoPago", m.id)}
                  >
                    <i className={m.icon}></i>
                    <span>{m.label}</span>
                  </button>
                ))}
              </div>

              {form.metodoPago === "tarjeta" && (
                <div className="pago-tarjeta-wrap">
                  {/* Tarjeta visual */}
                  <div className="tarjeta-visual">
                    <div className="tarjeta-chip"></div>
                    <div className="tarjeta-numero">{form.numeroTarjeta || "•••• •••• •••• ••••"}</div>
                    <div className="tarjeta-datos">
                      <div>
                        <p className="tarjeta-label">TITULAR</p>
                        <p>{form.titular || "NOMBRE APELLIDO"}</p>
                      </div>
                      <div>
                        <p className="tarjeta-label">VENCE</p>
                        <p>{form.vencimiento || "MM/AA"}</p>
                      </div>
                    </div>
                  </div>
                  <div className="checkout-grid-2">
                    <div className="checkout-field full">
                      <label>Número de tarjeta</label>
                      <input value={form.numeroTarjeta} onChange={e => campo("numeroTarjeta", formatTarjeta(e.target.value))} placeholder="1234 5678 9012 3456" maxLength={19} className={errores.numeroTarjeta ? "error" : ""} />
                      {errores.numeroTarjeta && <span className="field-error">{errores.numeroTarjeta}</span>}
                    </div>
                    <div className="checkout-field full">
                      <label>Nombre del titular</label>
                      <input value={form.titular} onChange={e => campo("titular", e.target.value.toUpperCase())} placeholder="MARÍA GARCÍA" className={errores.titular ? "error" : ""} />
                      {errores.titular && <span className="field-error">{errores.titular}</span>}
                    </div>
                    <div className="checkout-field">
                      <label>Fecha de vencimiento</label>
                      <input value={form.vencimiento} onChange={e => campo("vencimiento", formatVencimiento(e.target.value))} placeholder="MM/AA" maxLength={5} className={errores.vencimiento ? "error" : ""} />
                      {errores.vencimiento && <span className="field-error">{errores.vencimiento}</span>}
                    </div>
                    <div className="checkout-field">
                      <label>CVV</label>
                      <input type="password" value={form.cvv} onChange={e => campo("cvv", e.target.value.replace(/\D/g, "").slice(0, 4))} placeholder="•••" maxLength={4} className={errores.cvv ? "error" : ""} />
                      {errores.cvv && <span className="field-error">{errores.cvv}</span>}
                    </div>
                  </div>
                </div>
              )}

              {form.metodoPago === "nequi" && (
                <div className="pago-nequi-wrap">
                  <div className="nequi-icon-wrap">
                    <i className="fa-solid fa-mobile-screen nequi-icon"></i>
                    <p>Paga con tu cuenta Nequi</p>
                  </div>
                  <div className="checkout-field full">
                    <label>Número de celular Nequi</label>
                    <input value={form.numeroNequi} onChange={e => campo("numeroNequi", e.target.value.replace(/\D/g, "").slice(0, 10))} placeholder="300 123 4567" className={errores.numeroNequi ? "error" : ""} />
                    {errores.numeroNequi && <span className="field-error">{errores.numeroNequi}</span>}
                  </div>
                  <p className="pago-hint">🔔 Recibirás una notificación en tu app Nequi para aprobar el pago de <strong>${total.toLocaleString("es-CO")}</strong></p>
                </div>
              )}

              {form.metodoPago === "efectivo" && (
                <div className="pago-efectivo-wrap">
                  <div className="efectivo-icon-wrap">
                    <i className="fa-solid fa-money-bill-wave efectivo-icon"></i>
                    <p>Pago contra entrega</p>
                  </div>
                  <div className="checkout-field full">
                    <label>Número de contacto</label>
                    <input value={form.numeroEfectivo} onChange={e => campo("numeroEfectivo", e.target.value)} placeholder="300 123 4567" className={errores.numeroEfectivo ? "error" : ""} />
                    {errores.numeroEfectivo && <span className="field-error">{errores.numeroEfectivo}</span>}
                  </div>
                  <p className="pago-hint">💵 Ten el valor exacto de <strong>${total.toLocaleString("es-CO")}</strong> listo al recibir tu pedido.</p>
                </div>
              )}

              <div className="checkout-resumen-mini">
                <div className="resumen-mini-total">
                  <strong>Total a pagar</strong>
                  <strong style={{ color: "var(--naranja)", fontSize: "1.2rem" }}>${total.toLocaleString("es-CO")}</strong>
                </div>
              </div>
            </div>
          )}

          {/* ── PROCESANDO ── */}
          {cargando && (
            <div className="checkout-procesando">
              <div className="procesando-spinner"></div>
              <p>Procesando tu pago...</p>
              <span>Por favor no cierres esta ventana 🐾</span>
            </div>
          )}

          {/* ── PASO 3: CONFIRMACIÓN ── */}
          {paso === 3 && !cargando && (
            <div className="checkout-confirmacion">
              <div className="confirmacion-check">✓</div>
              <h2>¡Pedido confirmado! 🎉</h2>
              <p className="confirmacion-sub">Gracias por tu compra, <strong>{form.nombre}</strong></p>
              <div className="confirmacion-orden">
                <span>Orden</span>
                <strong>{orderId}</strong>
              </div>
              <div className="confirmacion-detalles">
                <div>
                  <p className="conf-label">📦 Envío a</p>
                  <p>{form.direccion}</p>
                  <p>{form.ciudad}, {form.departamento}</p>
                </div>
                <div>
                  <p className="conf-label">💳 Método de pago</p>
                  <p>{form.metodoPago === "tarjeta" ? `Tarjeta •••• ${form.numeroTarjeta.slice(-4)}` : form.metodoPago === "nequi" ? "Nequi" : "Efectivo contra entrega"}</p>
                </div>
                <div>
                  <p className="conf-label">📬 Confirmación enviada a</p>
                  <p>{form.email}</p>
                </div>
                <div>
                  <p className="conf-label">🚚 Tiempo estimado</p>
                  <p>3-5 días hábiles</p>
                </div>
              </div>
              <div className="confirmacion-total">
                <span>Total pagado</span>
                <strong>${total.toLocaleString("es-CO")}</strong>
              </div>
              <button className="checkout-btn-final" onClick={onPagoExitoso}>
                🐾 Volver a la tienda
              </button>
            </div>
          )}

        </div>

        {/* Footer con botones de navegación */}
        {!cargando && paso < 3 && (
          <footer className="checkout-footer">
            {paso > 1 && (
              <button className="checkout-btn-back" onClick={() => setPaso(p => p - 1)}>
                ← Atrás
              </button>
            )}
            <button className="checkout-btn-next" onClick={siguientePaso}>
              {paso === 2 ? `Pagar $${total.toLocaleString("es-CO")}` : "Continuar →"}
            </button>
          </footer>
        )}

      </div>
    </div>
  );
}


// ── COMPONENTE: CARRITO DRAWER ─────────────────
// Panel lateral con lista de productos agregados,
// cantidades, botón eliminar y total calculado.
function CarritoDrawer({ carrito, onEliminar, onCerrar, onIrAPagar }) {
  const total = carrito.reduce((acc, p) => {
    const num = parseInt(p.precio.replace(/\D/g, ""), 10);
    return acc + (isNaN(num) ? 0 : num);
  }, 0);

  // Agrupa por id para mostrar cantidad
  const agrupado = carrito.reduce((acc, p) => {
    const key = p.id;
    if (!acc[key]) acc[key] = { ...p, cantidad: 0 };
    acc[key].cantidad++;
    return acc;
  }, {});
  const items = Object.values(agrupado);

  return (
    <div className="carrito-overlay" onClick={e => e.target === e.currentTarget && onCerrar()}>
      <aside className="carrito-drawer" aria-label="Carrito de compras">
        <header className="carrito-header">
          <h2>🛒 Mi carrito</h2>
          <button className="carrito-cerrar" onClick={onCerrar} aria-label="Cerrar carrito">✕</button>
        </header>

        {items.length === 0 ? (
          <div className="carrito-vacio">
            <p className="carrito-vacio-emoji">🛍️</p>
            <p>Tu carrito está vacío</p>
            <span>¡Explora la tienda y agrega productos!</span>
          </div>
        ) : (
          <>
            <ul className="carrito-lista">
              {items.map(item => (
                <li key={item.id} className="carrito-item">
                  <img src={item.img} alt={item.nombre} className="carrito-item-img" />
                  <div className="carrito-item-info">
                    <strong>{item.nombre}</strong>
                    <span className="carrito-item-precio">{item.precio}</span>
                  </div>
                  <div className="carrito-item-right">
                    <span className="carrito-cantidad">×{item.cantidad}</span>
                    <button
                      className="carrito-eliminar"
                      onClick={() => onEliminar(item.id)}
                      aria-label={`Eliminar ${item.nombre}`}
                    >
                      <i className="fa-solid fa-trash-can" aria-hidden="true"></i>
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            <footer className="carrito-footer">
              <div className="carrito-total">
                <span>Total</span>
                <strong>${total.toLocaleString("es-CO")}</strong>
              </div>
              <button className="carrito-checkout" onClick={onIrAPagar}>
                Ir a pagar <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
              </button>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}


// ── COMPONENTE: TOAST ──────────────────────────
// role="status" + aria-live para lectores de pantalla.
function Toast({ mensaje, visible }) {
  return (
    <p
      className={`cat-toast ${visible ? "show" : ""}`}
      role="status"
      aria-live="polite"
      aria-atomic="true"
    >
      🛒 {mensaje}
    </p>
  );
}


// ── COMPONENTE PRINCIPAL: APP ──────────────────
function App() {
  const [pagina,         setPagina]        = useState("inicio");
  const [carrito,        setCarrito]        = useState([]);
  const [toast,          setToast]          = useState({ visible: false, mensaje: "" });
  const [email,          setEmail]          = useState("");
  const [menuAbierto,    setMenuAbierto]    = useState(false);
  const [loading,        setLoading]        = useState(true);
  const [scrolled,       setScrolled]       = useState(false);
  const [carritoAbierto, setCarritoAbierto] = useState(false);
  const [buscadorAbierto,setBuscadorAbierto]= useState(false);
  const [checkoutAbierto, setCheckoutAbierto] = useState(false);
  const [categoriaFiltro, setCategoriaFiltro] = useState(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pagina]);

  useEffect(() => {
    if (toast.visible) {
      const t = setTimeout(() => setToast({ visible: false, mensaje: "" }), 2500);
      return () => clearTimeout(t);
    }
  }, [toast.visible]);

  // Bloquea scroll del body cuando hay panel abierto
  useEffect(() => {
    document.body.style.overflow = (carritoAbierto || buscadorAbierto || checkoutAbierto) ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [carritoAbierto, buscadorAbierto, checkoutAbierto]);

  function agregarAlCarrito(producto) {
    setCarrito(prev => [...prev, producto]);
    setToast({ visible: true, mensaje: `${producto.nombre} agregado al carrito` });
  }

  function eliminarDelCarrito(id) {
    setCarrito(prev => {
      const idx = prev.findLastIndex(p => p.id === id);
      if (idx === -1) return prev;
      return [...prev.slice(0, idx), ...prev.slice(idx + 1)];
    });
  }

  function navegar(paginaId) {
    setPagina(paginaId);
    setMenuAbierto(false);
    setCarritoAbierto(false);
    setBuscadorAbierto(false);
  }

  if (loading) return <Loader onDone={() => setLoading(false)} />;

  return (
    <>
      {/* ── CABECERA con navbar ── */}
      <header>
        <nav
          className={`cat-navbar navbar ${scrolled ? "navbar-scrolled" : ""}`}
          role="navigation"
          aria-label="Navegación principal"
        >
          <div className="navbar-brand">
            <a
              className="navbar-item"
              onClick={() => navegar("inicio")}
              style={{ cursor: "pointer" }}
              aria-label="Ir al inicio"
            >
              <img src="logo.png" alt="CatStore" className="cat-logo" />
            </a>

            <button
              className={`navbar-burger ${menuAbierto ? "is-active" : ""}`}
              aria-label="Abrir menú"
              aria-expanded={menuAbierto}
              onClick={() => setMenuAbierto(!menuAbierto)}
            >
              <span aria-hidden="true"></span>
              <span aria-hidden="true"></span>
              <span aria-hidden="true"></span>
              <span aria-hidden="true"></span>
            </button>
          </div>

          <div className={`navbar-menu ${menuAbierto ? "is-active" : ""}`}>
            <nav className="navbar-start" style={{ marginLeft: "60px" }} aria-label="Páginas">
              {[
                { id: "inicio",    label: "Inicio"   },
                { id: "productos", label: "Tienda"   },
                { id: "acerca",    label: "Nosotros" }
              ].map(item => (
                <a
                  key={item.id}
                  className={`navbar-item ${pagina === item.id ? "activo" : ""}`}
                  onClick={() => navegar(item.id)}
                  aria-current={pagina === item.id ? "page" : undefined}
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="navbar-end" style={{ alignItems: "center", display: "flex", paddingRight: "16px" }}>
              <button
                className="navbar-icon-btn"
                aria-label="Abrir buscador"
                onClick={() => setBuscadorAbierto(true)}
              >
                <i className="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
              </button>
              <button
                className="navbar-icon-btn cart-badge"
                onClick={() => setCarritoAbierto(true)}
                aria-label={`Carrito, ${carrito.length} producto${carrito.length !== 1 ? "s" : ""}`}
              >
                <i className="fa-solid fa-bag-shopping" aria-hidden="true"></i>
                {carrito.length > 0 && (
                  <span className="cart-badge-count cart-badge-pop" aria-hidden="true">
                    {carrito.length}
                  </span>
                )}
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* ── CONTENIDO PRINCIPAL ── */}
      <main>
        {pagina === "inicio"    && <PaginaInicio irAProductos={() => navegar("productos")} onAgregar={agregarAlCarrito} />}
        {pagina === "productos" && <PaginaProductos onAgregar={agregarAlCarrito} categoriaInicial={categoriaFiltro} />}
        {pagina === "acerca"    && <PaginaAcerca />}
      </main>

      {/* ── PIE DE PÁGINA ── */}
      <footer className="cat-footer">
        <section aria-label="Marca">
          <img src="logo.png" alt="CatStore" style={{ height: "70px", width: "auto" }} />
          <p className="footer-sub">Todo para el rey de tu casa</p>
        </section>

        <nav className="footer-links" aria-label="Páginas secundarias">
          <a onClick={() => navegar("acerca")}>Sobre Nosotros</a>
        </nav>

        <section aria-label="Redes sociales">
          <ul className="footer-social">
            <li><a aria-label="Instagram"><i className="fa-brands fa-instagram" aria-hidden="true"></i></a></li>
            <li><a aria-label="Facebook"> <i className="fa-brands fa-facebook"  aria-hidden="true"></i></a></li>
            <li><a aria-label="TikTok">   <i className="fa-brands fa-tiktok"    aria-hidden="true"></i></a></li>
          </ul>
        </section>

        <section aria-label="Newsletter">
          <p style={{ color: "#aaa", fontSize: "0.85rem", marginBottom: "10px" }}>Newsletter</p>
          <div className="footer-newsletter">
            <label htmlFor="newsletter-email" className="visually-hidden">Tu correo electrónico</label>
            <input
              id="newsletter-email"
              type="email"
              placeholder="Tu correo..."
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
            <button
              onClick={() => { setEmail(""); alert("¡Suscrito! 🐱"); }}
              aria-label="Suscribirse al newsletter"
            >
              <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
            </button>
          </div>
        </section>

        <p className="footer-bottom">
          © 2026 CatStore — Todos los derechos reservados
        </p>
      </footer>

      {/* ── CARRITO DRAWER ── */}
      {carritoAbierto && (
        <CarritoDrawer
          carrito={carrito}
          onEliminar={eliminarDelCarrito}
          onCerrar={() => setCarritoAbierto(false)}
          onIrAPagar={() => { setCarritoAbierto(false); setCheckoutAbierto(true); }}
        />
      )}

      {/* ── CHECKOUT MODAL ── */}
      {checkoutAbierto && (
        <CheckoutModal
          carrito={carrito}
          onCerrar={() => setCheckoutAbierto(false)}
          onPagoExitoso={() => {
            setCheckoutAbierto(false);
            setCarrito([]);
          }}
        />
      )}

      {/* ── BUSCADOR ── */}
      {buscadorAbierto && (
        <Buscador
            onCerrar={() => setBuscadorAbierto(false)}
            onSeleccionar={(categoriaId) => {
              setCategoriaFiltro(categoriaId);
              setBuscadorAbierto(false);
              setPagina("productos");
              setMenuAbierto(false);
            }}
          />
      )}

      {/* ── TOAST ── */}
      <Toast mensaje={toast.mensaje} visible={toast.visible} />
    </>
  );
}


// ── MONTAR EN EL DOM ───────────────────────────
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);