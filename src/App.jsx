import React, { useEffect, useState, useRef } from "react";
import {
  motion,
  useMotionValue,
  useMotionTemplate,
  animate,
  AnimatePresence,
} from "framer-motion";
import { twMerge } from "tailwind-merge";
import { Canvas } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import Chart from "chart.js/auto";

// --- Componentes de Íconos ---
const IconProps = {
  strokeWidth: 2,
  stroke: "currentColor",
  fill: "none",
  strokeLinecap: "round",
  strokeLinejoin: "round",
};
const Users = ({ size = 16 }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    {...IconProps}
  >
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);
const BookOpen = ({ size = 16 }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    {...IconProps}
  >
    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
  </svg>
);
const MapPin = ({ size = 16 }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    {...IconProps}
  >
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);
const Menu = ({ size = 28 }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    {...IconProps}
  >
    <line x1="4" x2="20" y1="12" y2="12" />
    <line x1="4" x2="20" y1="6" y2="6" />
    <line x1="4" x2="20" y1="18" y2="18" />
  </svg>
);
const X = ({ size = 28 }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    {...IconProps}
  >
    <path d="M18 6 6 18" />
    <path d="M6 6l12 12" />
  </svg>
);
const ArrowRight = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    {...IconProps}
    className={className}
  >
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </svg>
);
const IconCosmovision = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    {...IconProps}
  >
    <circle cx="12" cy="12" r="10" />
    <path d="M12 2a7 7 0 0 0-7 7c0 6 7 13 7 13s7-7 7-13a7 7 0 0 0-7-7z" />
    <path d="M12 12m-2 0a2 2 0 1 0 4 0a2 2 0 1 0-4 0" />
  </svg>
);
const IconArt = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    {...IconProps}
  >
    <path d="M21 15.6c0 2.2-1.8 4-4 4s-4-1.8-4-4c0-1 .4-1.9 1-2.6" />
    <path d="m21 15.6-5.1-5.1" />
    <path d="m10.4 10.4-4.8 4.8" />
    <path d="M12.5 2.5 7.1 7.9" />
    <path d="m6.4 3.4 4.8 4.8" />
    <path d="M3 21.8c0 2.2 1.8 4 4 4s4-1.8 4-4c0-1-.4-1.9-1-2.6" />
    <path d="m3 21.8 5.1-5.1" />
  </svg>
);
const IconMusic = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    {...IconProps}
  >
    <path d="M9 18V5l12-2v13" />
    <circle cx="6" cy="18" r="3" />
    <circle cx="18" cy="16" r="3" />
  </svg>
);
const IconLanguage = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    {...IconProps}
  >
    <path d="M17 6.1H3" />
    <path d="M21 12.1H3" />
    <path d="M15.1 18.1H3" />
    <path d="m7 2-4 4 4 4" />
    <path d="m11 18 4 4-4 4" />
  </svg>
);
const IconQuote = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="currentColor"
    className="text-white/20"
  >
    <path d="M14.017 21v-7.391c0-2.725-1.195-4.352-3.467-4.352-2.271 0-3.467 1.627-3.467 4.352v7.391h-5.083v-7.391c0-4.661 2.588-8.609 7.55-8.609 4.962 0 7.55 3.948 7.55 8.609v7.391h-5.083z" />
  </svg>
);

// --- Componente de Hero con Aurora y Estrellas ---
const COLORS_TOP = ["#13FFAA", "#1E67C6", "#CE84CF", "#DD335C"];
const AuroraHero = () => {
  const color = useMotionValue(COLORS_TOP[0]);
  useEffect(() => {
    animate(color, COLORS_TOP, {
      ease: "easeInOut",
      duration: 10,
      repeat: Infinity,
      repeatType: "mirror",
    });
  }, []);
  const backgroundImage = useMotionTemplate`radial-gradient(125% 125% at 50% 0%, #020617 50%, ${color})`;
  const border = useMotionTemplate`1px solid ${color}`;
  const boxShadow = useMotionTemplate`0px 4px 24px ${color}`;
  return (
    <motion.section
      style={{ backgroundImage }}
      className="relative grid min-h-screen place-content-center overflow-hidden bg-gray-950 px-4 py-24 text-gray-200"
    >
      <div className="relative z-10 flex flex-col items-center">
        <h1 className="max-w-4xl bg-gradient-to-br from-white to-gray-400 bg-clip-text text-center font-heading text-5xl leading-tight text-transparent sm:text-6xl sm:leading-tight md:text-8xl md:leading-tight">
          Legado Vivo: La Riqueza de los Pueblos Originarios
        </h1>
        <p className="my-6 max-w-xl text-center text-base leading-relaxed md:text-lg md:leading-relaxed">
          Explora la sabiduría ancestral, la resiliencia cultural y las
          contribuciones vitales de las primeras naciones de Chile, cuyo legado
          es fundamental para nuestro futuro.
        </p>
        <motion.button
          style={{ border, boxShadow }}
          whileHover={{ scale: 1.015 }}
          whileTap={{ scale: 0.985 }}
          className="group relative flex w-fit items-center gap-1.5 rounded-full bg-gray-950/10 px-4 py-2 text-gray-50 transition-colors hover:bg-gray-950/50"
        >
          Descubre su Historia
          <ArrowRight className="transition-transform group-hover:-rotate-45 group-active:-rotate-12" />
        </motion.button>
      </div>
      <div className="absolute inset-0 z-0">
        <Canvas>
          <Stars radius={50} count={2500} factor={4} fade speed={2} />
        </Canvas>
      </div>
    </motion.section>
  );
};

// --- Componente de Carrusel Deslizable ---
const SPRING_OPTIONS = { type: "spring", mass: 3, stiffness: 400, damping: 50 };
const SwipeCarousel = ({ items, onButtonClick }) => {
  const [imgIndex, setImgIndex] = useState(0);
  const dragX = useMotionValue(0);
  useEffect(() => {
    const intervalRef = setInterval(() => {
      if (dragX.get() === 0)
        setImgIndex((pv) => (pv === items.length - 1 ? 0 : pv + 1));
    }, 5000);
    return () => clearInterval(intervalRef);
  }, [items.length, dragX]);
  const onDragEnd = () => {
    const x = dragX.get();
    const DRAG_BUFFER = 50;
    if (x <= -DRAG_BUFFER && imgIndex < items.length - 1)
      setImgIndex((pv) => pv + 1);
    else if (x >= DRAG_BUFFER && imgIndex > 0) setImgIndex((pv) => pv - 1);
  };
  return (
    <div className="relative overflow-hidden py-8">
      <motion.div
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        style={{ x: dragX }}
        animate={{ translateX: `-${imgIndex * 100}%` }}
        transition={SPRING_OPTIONS}
        onDragEnd={onDragEnd}
        className="flex cursor-grab items-center active:cursor-grabbing"
      >
        {items.map((item, idx) => (
          <motion.div
            key={idx}
            style={{
              backgroundImage: `url(${item.imagen})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
            animate={{ scale: imgIndex === idx ? 1 : 0.9 }}
            transition={SPRING_OPTIONS}
            className="glass-carousel-card relative aspect-video w-screen shrink-0 rounded-2xl flex flex-col items-center justify-center p-8 text-center"
          >
            <h3
              className="font-heading text-4xl md:text-6xl text-white"
              style={{ textShadow: "2px 2px 8px rgba(0,0,0,0.7)" }}
            >
              {item.nombre}
            </h3>
            <p
              className="mt-2 text-white/90 text-lg max-w-md"
              style={{ textShadow: "1px 1px 4px rgba(0,0,0,0.7)" }}
            >
              {item.tagline}
            </p>
            <AnimatePresence>
              {imgIndex === idx && item.nombre === "Diaguita" && (
                <motion.button
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  onClick={onButtonClick}
                  className="mt-4 px-6 py-2 bg-white/20 backdrop-blur-md text-white font-semibold rounded-lg border border-white/30 hover:bg-white/30 transition-colors"
                >
                  Explorar Legado
                </motion.button>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </motion.div>
      <Dots items={items} imgIndex={imgIndex} setImgIndex={setImgIndex} />
      <GradientEdges />
    </div>
  );
};
const Dots = ({ items, imgIndex, setImgIndex }) => (
  <div className="mt-4 flex w-full justify-center gap-2">
    {items.map((_, idx) => (
      <button
        key={idx}
        onClick={() => setImgIndex(idx)}
        className={`h-3 w-3 rounded-full transition-colors ${
          idx === imgIndex ? "bg-white" : "bg-white/50"
        }`}
      />
    ))}
  </div>
);
const GradientEdges = () => (
  <>
    <div className="pointer-events-none absolute bottom-0 left-0 top-0 w-[10vw] max-w-[100px] bg-gradient-to-r from-[#020617] to-transparent" />
    <div className="pointer-events-none absolute bottom-0 right-0 top-0 w-[10vw] max-w-[100px] bg-gradient-to-l from-[#020617] to-transparent" />
  </>
);

// --- Componente de Cuadrícula de Testimonios ---
const TestimonialGrid = ({ items }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
    {items.map((item, index) => (
      <TestimonialCard key={index} {...item} />
    ))}
  </div>
);
const TestimonialCard = ({ quote, author, title, image }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.5 }}
    transition={{ delay: 0.1 }}
    className="testimonial-grid-card p-6 rounded-2xl flex flex-col md:flex-row items-center gap-6"
  >
    {" "}
    <img
      src={image}
      alt={author}
      className="w-24 h-24 rounded-full object-cover shrink-0"
    />{" "}
    <div className="relative text-center md:text-left">
      <div className="absolute -top-2 right-0">
        <IconQuote />
      </div>
      <p className="text-gray-300 mb-2">"{quote}"</p>
      <div className="font-bold text-white">{author}</div>
      <div className="text-sm text-gray-400">{title}</div>
    </div>
  </motion.div>
);

// --- Componente de Acordeón Vertical ---
const useWindowSize = () => {
  const [size, setSize] = useState({ width: 0, height: 0 });
  useEffect(() => {
    const h = () =>
      setSize({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener("resize", h);
    h();
    return () => window.removeEventListener("resize", h);
  }, []);
  return size;
};
const VerticalAccordion = ({ items }) => {
  const [open, setOpen] = useState(items[0].id);
  return (
    <section className="p-4 bg-transparent">
      <div className="flex flex-col lg:flex-row h-fit lg:h-[450px] w-full max-w-6xl mx-auto shadow-2xl overflow-hidden rounded-2xl">
        {items.map((item) => (
          <Panel key={item.id} open={open} setOpen={setOpen} {...item} />
        ))}
      </div>
    </section>
  );
};
const Panel = ({ open, setOpen, id, Icon, title, imgSrc, description }) => {
  const { width } = useWindowSize();
  const isOpen = open === id;
  const panelVariants = {
    open: { width: "100%", height: "100%" },
    closed: { width: "0%", height: "100%" },
  };
  const panelVariantsSm = {
    open: { width: "100%", height: "200px" },
    closed: { width: "100%", height: "0px" },
  };
  const descriptionVariants = {
    open: { opacity: 1, y: "0%", transition: { delay: 0.125 } },
    closed: { opacity: 0, y: "100%" },
  };
  return (
    <>
      {" "}
      <button
        className="bg-[#10142c] hover:bg-[#1b2046] transition-colors p-3 border-r-[1px] border-b-[1px] border-white/10 flex flex-row-reverse lg:flex-col justify-end items-center gap-4 relative group"
        onClick={() => setOpen(id)}
      >
        {" "}
        <span
          style={{ writingMode: "vertical-lr" }}
          className="hidden lg:block text-xl font-light rotate-180 text-white"
        >
          {title}
        </span>{" "}
        <span className="block lg:hidden text-xl font-light text-white">
          {title}
        </span>{" "}
        <div className="w-6 lg:w-full aspect-square bg-[#1E67C6] text-white grid place-items-center rounded-md">
          <Icon />
        </div>{" "}
        <span className="w-4 h-4 bg-[#10142c] group-hover:bg-[#1b2046] transition-colors border-r-[1px] border-b-[1px] lg:border-b-0 lg:border-t-[1px] border-white/10 rotate-45 absolute bottom-0 lg:bottom-[50%] right-[50%] lg:right-0 translate-y-[50%] translate-x-[50%] z-20" />{" "}
      </button>{" "}
      <AnimatePresence>
        {" "}
        {isOpen && (
          <motion.div
            key={`panel-${id}`}
            variants={width > 1024 ? panelVariants : panelVariantsSm}
            initial="closed"
            animate="open"
            exit="closed"
            style={{
              backgroundImage: `url(${imgSrc})`,
              backgroundPosition: "center",
              backgroundSize: "cover",
            }}
            className="w-full h-full overflow-hidden relative bg-black flex items-end"
          >
            {" "}
            <motion.div
              variants={descriptionVariants}
              initial="closed"
              animate="open"
              exit="closed"
              className="px-4 py-2 bg-black/40 backdrop-blur-sm text-white"
            >
              <p>{description}</p>
            </motion.div>{" "}
          </motion.div>
        )}{" "}
      </AnimatePresence>{" "}
    </>
  );
};

// --- Componente de Vista de Legado ---
const LegacyFocusView = ({ onClose }) => {
  const [activeSection, setActiveSection] = useState("identidad");
  const sections = ["identidad", "cultura", "legado", "desafios", "futuro"];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-50% 0px -50% 0px" }
    );
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () =>
      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el) observer.unobserve(el);
      });
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-[#FDFBF6] z-[100] text-[#403D39] overflow-y-auto"
    >
      <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 shadow-sm">
        <nav className="container mx-auto px-6 py-3 flex justify-between items-center">
          <h1 className="text-xl font-bold text-[#A27B5C]">Pueblo Diaguita</h1>
          <div className="hidden md:flex space-x-8">
            {sections.map((id) => (
              <a
                key={id}
                href={`#${id}`}
                className={`legacy-nav-link text-gray-600 border-b-2 border-transparent pb-1 ${
                  activeSection === id ? "active" : ""
                }`}
              >
                {id.charAt(0).toUpperCase() + id.slice(1)}
              </a>
            ))}
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-gray-200 transition-colors"
          >
            <X size={24} />
          </button>
        </nav>
      </header>
      <main>
        <LegacyContent />
      </main>
      <footer className="bg-[#403D39] text-[#DCD7C9] py-8">
        <div className="container mx-auto px-6 text-center">
          <p>
            Una visualización interactiva basada en el informe "Valor Social y
            Relevancia del Pueblo Originario Diaguita".
          </p>
        </div>
      </footer>
    </motion.div>
  );
};

const LegacyChart = () => {
  const chartRef = useRef(null);
  useEffect(() => {
    const ctx = chartRef.current.getContext("2d");
    const chart = new Chart(ctx, {
      type: "doughnut",
      data: {
        labels: ["Chile", "Argentina"],
        datasets: [
          {
            data: [88474, 67410],
            backgroundColor: ["#A27B5C", "#DCD7C9"],
            borderColor: "#FDFBF6",
            borderWidth: 3,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { position: "top" } },
      },
    });
    return () => chart.destroy();
  }, []);
  return (
    <div className="relative h-[350px] max-w-[400px] mx-auto">
      <canvas ref={chartRef}></canvas>
    </div>
  );
};

const LegacyContent = () => {
  const [activeTab, setActiveTab] = useState("territorio");
  const [activeAccordion, setActiveAccordion] = useState(1);
  const [activeTimeline, setActiveTimeline] = useState("arcaico");
  const ceramicsData = {
    arcaico: {
      title: "Período Arcaico",
      description:
        "Se caracteriza por platos y escudillas con diseños geométricos básicos en el interior. Las formas son semiglobulares y la paleta de colores se centra en el rojo, negro y blanco, sentando las bases de una tradición artística milenaria.",
      icon: "🏺",
    },
    transicional: {
      title: "Período Transicional",
      description:
        'Muestra influencias de la cultura Chincha, introduciendo motivos como triángulos y rombos. Aparecen los icónicos "jarros pato" y "jarros zapato", con formas más verticales y complejas.',
      icon: "🦆",
    },
    clasico: {
      title: "Período Clásico",
      description:
        "Representa el apogeo del arte cerámico. La artesanía se refina, con paredes rectas y diseños complejos que a menudo incluyen figuras humanas y animales, posiblemente representando visiones chamánicas.",
      icon: "✨",
    },
    inca: {
      title: "Influencia Inca",
      description:
        'La llegada del Imperio Inca introduce nuevas formas como el "aríbalo". Los estilos locales se fusionan con los diseños de Cuzco, creando una síntesis cultural única que refleja la adaptación y resiliencia Diaguita.',
      icon: "☀️",
    },
  };
  const accordionData = [
    {
      id: 1,
      title: "Apoyo a Derechos Territoriales y Ambientales",
      content:
        "Es crucial aplicar rigurosamente las leyes que protegen los territorios ancestrales y garantizar el Consentimiento Libre, Previo e Informado (CLPI) ante cualquier proyecto extractivo. Apoyar iniciativas comunitarias de gestión del agua es invertir en resiliencia climática.",
    },
    {
      id: 2,
      title: "Revitalización Cultural y Lingüística",
      content:
        "Aumentar la financiación para programas de revitalización del idioma Kakán y apoyar la transmisión de artes tradicionales como la cerámica. Fomentar la colaboración transfronteriza entre comunidades de Chile y Argentina fortalece la identidad compartida.",
    },
    {
      id: 3,
      title: "Acceso Equitativo y Lucha contra la Discriminación",
      content:
        "Implementar servicios públicos con pertinencia cultural, especialmente en salud y educación. Es fundamental garantizar la participación activa de representantes Diaguitas en la formulación de políticas y combatir la discriminación con campañas de educación pública.",
    },
  ];

  return (
    <>
      <section id="identidad" className="py-16 md:py-24">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold mb-2">
              Identidad Viva
            </h3>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              A pesar de ser declarados "extintos", los Diaguitas son hoy una
              comunidad reconocida cuya presencia desafía el borrado histórico.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h4 className="text-2xl font-semibold mb-4 text-[#A27B5C]">
                Un Pueblo Transandino
              </h4>
              <p className="mb-4 text-gray-700">
                Históricamente, los Diaguitas habitaron el Noroeste Argentino y
                el Norte Chico de Chile. Su territorio abarcaba los fértiles
                valles transversales, demostrando una notable adaptación a
                diversos ecosistemas andinos.
              </p>
              <p className="text-gray-700">
                El reconocimiento oficial en Chile en 2006 (Ley 20.117) fue un
                hito crucial, validando su lucha por la autodeterminación y la
                recuperación de su identidad.
              </p>
            </div>
            <div>
              <h4 className="text-2xl font-semibold mb-4 text-center text-[#A27B5C]">
                Población Actual
              </h4>
              <LegacyChart />
            </div>
          </div>
        </div>
      </section>
      <section id="cultura" className="py-16 md:py-24 bg-[#ECE8DD]">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold mb-2">
              Corazón Cultural
            </h3>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Desde su magistral cerámica hasta su profunda cosmovisión, la
              cultura Diaguita revela una conexión única con el universo.
            </p>
          </div>
          <div className="grid lg:grid-cols-5 gap-12">
            <div className="lg:col-span-2">
              <h4 className="text-2xl font-semibold mb-6 text-[#A27B5C]">
                La Maestría de la Cerámica
              </h4>
              <div className="relative border-l-2 border-[#DCD7C9] pl-8 space-y-12">
                {Object.keys(ceramicsData).map((key) => (
                  <div
                    key={key}
                    className={`legacy-timeline-item cursor-pointer ${
                      activeTimeline === key ? "active" : ""
                    }`}
                    onClick={() => setActiveTimeline(key)}
                  >
                    <h5 className="font-bold text-lg">
                      {ceramicsData[key].title}
                    </h5>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-3 bg-white/50 p-8 rounded-lg shadow-sm">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTimeline}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="text-center"
                >
                  <div className="w-48 h-48 mx-auto mb-4 rounded-full flex items-center justify-center bg-[#DCD7C9]">
                    <span className="text-6xl">
                      {ceramicsData[activeTimeline].icon}
                    </span>
                  </div>
                  <h5 className="text-2xl font-bold mb-2">
                    {ceramicsData[activeTimeline].title}
                  </h5>
                  <p className="text-gray-700">
                    {ceramicsData[activeTimeline].description}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>
      <section id="legado" className="py-16 md:py-24">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold mb-2">
              Legado de Sustentabilidad
            </h3>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Su profundo conocimiento ecológico les permitió prosperar en
              entornos áridos, dejando un legado de prácticas sostenibles que
              hoy son más relevantes que nunca.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h4 className="text-2xl font-semibold mb-4 text-[#A27B5C]">
                Ingeniería Hídrica Ancestral
              </h4>
              <p className="mb-4 text-gray-700">
                Los Diaguitas desarrollaron sofisticados sistemas de riego y
                campos en terrazas para cultivar maíz, papas y quinua en los
                valles áridos. Este ingenio no solo garantizó su subsistencia,
                sino que demuestra una profunda comprensión del manejo del agua
                y la conservación del suelo.
              </p>
              <p className="text-gray-700">
                Hoy, este conocimiento ecológico tradicional (CET) es rescatado.
                Iniciativas como el proyecto "Ariwalo" utilizan vasijas
                ancestrales para un riego eficiente, ofreciendo soluciones
                sostenibles a la sequía moderna. Su legado no es una reliquia,
                sino una fuente viva de soluciones para la crisis climática.
              </p>
            </div>
            <div className="bg-gray-100 p-8 rounded-lg">
              <h5 className="font-bold text-center mb-4">
                Modelo Agrícola Integrado
              </h5>
              <div className="space-y-4">
                <div className="flex items-start">
                  <span className="text-2xl mr-4">🌱</span>
                  <div>
                    <h6 className="font-semibold">Terrazas de Cultivo</h6>
                    <p className="text-sm text-gray-600">
                      Maximizaban el espacio agrícola en laderas y prevenían la
                      erosión del suelo.
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <span className="text-2xl mr-4">💧</span>
                  <div>
                    <h6 className="font-semibold">Canales de Riego</h6>
                    <p className="text-sm text-gray-600">
                      Distribuían eficientemente el agua desde los ríos a los
                      campos de cultivo.
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <span className="text-2xl mr-4">🦙</span>
                  <div>
                    <h6 className="font-semibold">Ganadería y Abono</h6>
                    <p className="text-sm text-gray-600">
                      La cría de llamas y alpacas proveía transporte, lana y
                      abono natural para fertilizar los suelos.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="desafios" className="py-16 md:py-24 bg-[#ECE8DD]">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold mb-2">
              Desafíos Contemporáneos
            </h3>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="flex justify-center border-b-2 border-[#DCD7C9] mb-8">
              <button
                className={`legacy-tab py-2 px-6 font-semibold transition ${
                  activeTab === "territorio" ? "active" : ""
                }`}
                onClick={() => setActiveTab("territorio")}
              >
                Conflictos Territoriales
              </button>
              <button
                className={`legacy-tab py-2 px-6 font-semibold transition ${
                  activeTab === "discriminacion" ? "active" : ""
                }`}
                onClick={() => setActiveTab("discriminacion")}
              >
                Discriminación
              </button>
            </div>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                {activeTab === "territorio" ? (
                  <div>
                    <h4 className="text-2xl font-semibold mb-4 text-[#A27B5C]">
                      La Amenaza Extractivista
                    </h4>
                    <p>
                      Las comunidades enfrentan una "nueva colonización"
                      impulsada por la minería a gran escala, que causa daños
                      irreparables a los glaciares y fuentes de agua, violando
                      sistemáticamente su derecho al consentimiento libre,
                      previo e informado.
                    </p>
                  </div>
                ) : (
                  <div>
                    <h4 className="text-2xl font-semibold mb-4 text-[#A27B5C]">
                      Barreras Sistémicas
                    </h4>
                    <p>
                      La discriminación se manifiesta en la falta de acceso a
                      servicios básicos como agua potable, electricidad y salud
                      con pertinencia cultural. La exclusión en políticas
                      públicas perpetúa un ciclo de vulnerabilidad.
                    </p>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>
      <section id="futuro" className="py-16 md:py-24">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold mb-2">
              Hacia un Futuro Sostenible
            </h3>
          </div>
          <div className="max-w-3xl mx-auto space-y-4">
            {accordionData.map((item) => (
              <div key={item.id} className="border border-gray-200 rounded-lg">
                <div
                  className="flex justify-between items-center p-4 cursor-pointer bg-white/50"
                  onClick={() =>
                    setActiveAccordion(
                      activeAccordion === item.id ? null : item.id
                    )
                  }
                >
                  <h5 className="font-semibold">{item.title}</h5>
                  <motion.span
                    animate={{ rotate: activeAccordion === item.id ? 45 : 0 }}
                    className="text-2xl font-light text-[#A27B5C]"
                  >
                    +
                  </motion.span>
                </div>
                <AnimatePresence>
                  {activeAccordion === item.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="p-4 border-t border-gray-200">
                        <p className="text-gray-700">{item.content}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

// --- Componente Principal ---
export default function App() {
  const [showLegacyView, setShowLegacyView] = useState(false);
  const pueblosDestacados = [
    {
      nombre: "Mapuche",
      imagen: "https://placehold.co/1200x800/8B4513/FFFFFF?text=",
      tagline: "Resistencia y profunda conexión con la tierra y la naturaleza.",
    },
    {
      nombre: "Aymara",
      imagen: "https://placehold.co/1200x800/4682B4/FFFFFF?text=",
      tagline:
        "Guardianes del altiplano, tejedores de cosmos y cultura andina.",
    },
    {
      nombre: "Diaguita",
      imagen: "https://placehold.co/1200x800/CD853F/FFFFFF?text=",
      tagline:
        "Maestros de la cerámica y la ingeniería hídrica en los valles transversales.",
    },
    {
      nombre: "Rapa Nui",
      imagen: "https://placehold.co/1200x800/2E8B57/FFFFFF?text=",
      tagline:
        "Una cultura insular única, constructora de los enigmáticos moai.",
    },
    {
      nombre: "Kawésqar",
      imagen: "https://placehold.co/1200x800/008080/FFFFFF?text=",
      tagline: "Nómades del mar, un pueblo canoero de los fiordos patagónicos.",
    },
  ];
  const testimonials = [
    {
      quote:
        "Comprender el 'Buen Vivir' Aymara ha transformado mi perspectiva sobre el desarrollo sostenible.",
      author: "Dra. Elena Soto",
      title: "Historiadora @ U. de Chile",
      image: "https://placehold.co/100x100/663399/FFFFFF?text=ES",
    },
    {
      quote:
        "La ingeniería hídrica Diaguita ofrece soluciones reales y probadas para la crisis climática actual.",
      author: "Javier Rojas",
      title: "Antropólogo",
      image: "https://placehold.co/100x100/4682B4/FFFFFF?text=JR",
    },
    {
      quote:
        "Este espacio digital finalmente honra la memoria y la lucha de nuestros ancestros con el respeto que merecen.",
      author: "Ana Likan",
      title: "Líder Comunitaria",
      image: "https://placehold.co/100x100/2E8B57/FFFFFF?text=AL",
    },
    {
      quote:
        "La resiliencia del pueblo Mapuche es una lección fundamental para la historia y el presente de Chile.",
      author: "Marcos Pérez",
      title: "Profesor de Historia",
      image: "https://placehold.co/100x100/d35400/FFFFFF?text=MP",
    },
    {
      quote:
        "El arte Rapa Nui no es solo estético; es una biblioteca de conocimiento cosmológico y social.",
      author: "Sofía Castro",
      title: "Diseñadora Gráfica",
      image: "https://placehold.co/100x100/8e44ad/FFFFFF?text=SC",
    },
    {
      quote:
        "Para entender la diversidad de Chile, es esencial conocer la historia de sus pueblos canoeros como los Kawésqar.",
      author: "Carlos Núñez",
      title: "Periodista Cultural",
      image: "https://placehold.co/100x100/2980b9/FFFFFF?text=CN",
    },
  ];
  const accordionItems = [
    {
      id: 1,
      title: "Cosmovisión",
      Icon: IconCosmovision,
      imgSrc: "https://placehold.co/1200x800/2c3e50/FFFFFF?text=Cosmovisión",
      description:
        "Filosofías como el 'Buen Vivir' ofrecen modelos de desarrollo alternativos que priorizan el equilibrio comunitario y ecológico, vitales para la crisis actual.",
    },
    {
      id: 2,
      title: "Arte y Textil",
      Icon: IconArt,
      imgSrc: "https://placehold.co/1200x800/c0392b/FFFFFF?text=Arte",
      description:
        "Más allá de la estética, el arte indígena es una forma de conocimiento. Sus símbolos y técnicas son bibliotecas de historia, espiritualidad y ciencia.",
    },
    {
      id: 3,
      title: "Música y Danza",
      Icon: IconMusic,
      imgSrc: "https://placehold.co/1200x800/8e44ad/FFFFFF?text=Música",
      description:
        "Son expresiones de cohesión social y vehículos para la transmisión de memoria histórica, celebrando la vida, los ciclos naturales y la comunidad.",
    },
    {
      id: 4,
      title: "Lengua",
      Icon: IconLanguage,
      imgSrc: "https://placehold.co/1200x800/27ae60/FFFFFF?text=Lengua",
      description:
        "Cada lengua es un universo de conocimiento. Su revitalización es crucial para preservar saberes únicos sobre ecología, medicina y filosofía.",
    },
  ];

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navLinks = [
    { name: "Pueblos", icon: <Users size={28} /> },
    { name: "Blog", icon: <BookOpen size={28} /> },
    { name: "Mapa", icon: <MapPin size={28} /> },
  ];

  return (
    <div className="font-body bg-[#020617]">
      <header className="fixed top-0 left-0 right-0 z-50 bg-transparent">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-white focus:outline-none md:hidden"
            >
              <Menu size={28} />
            </button>
            <a href="#" className="font-heading text-3xl font-bold text-white">
              PUEBLO DIAGUITA
            </a>
          </div>
          <nav className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href="#"
                className="text-gray-300 hover:text-white transition-colors duration-300 flex items-center gap-2 text-sm uppercase tracking-wider"
              >
                {link.icon}
                <span>{link.name}</span>
              </a>
            ))}
          </nav>
        </div>
        {isMenuOpen && (
          <div className="md:hidden bg-black/50 backdrop-blur-lg border-t border-white/10">
            <nav className="flex flex-col items-start space-y-4 p-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href="#"
                  className="text-gray-300 hover:text-white transition-colors duration-300 flex items-center gap-3 text-lg"
                >
                  {link.icon} {link.name}
                </a>
              ))}
            </nav>
          </div>
        )}
      </header>

      <AuroraHero />

      <main className="container mx-auto px-6">
        <section className="py-20">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            className="mb-12"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-white">
              PUEBLOS, CULTURAS, TERRITORIOS
            </h2>
            <p className="text-lg text-gray-400 mt-2">
              Arrastra o haz clic en los puntos para explorar.
            </p>
          </motion.div>
          <SwipeCarousel
            items={pueblosDestacados}
            onButtonClick={() => setShowLegacyView(true)}
          />
        </section>

        <section className="py-20">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            className="mb-12 text-center"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-white">
              VOCES QUE INSPIRAN
            </h2>
            <p className="text-lg text-gray-400 mt-2">
              La importancia del legado indígena en palabras de expertos y
              líderes.
            </p>
          </motion.div>
          <TestimonialGrid items={testimonials} />
        </section>

        <section className="py-20">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            className="mb-12 text-center"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-white">
              DIMENSIONES DEL LEGADO
            </h2>
            <p className="text-lg text-gray-400 mt-2">
              Explora las áreas clave donde el conocimiento ancestral ilumina
              nuestro presente.
            </p>
          </motion.div>
          <VerticalAccordion items={accordionItems} />
        </section>
      </main>

      <footer className="border-t border-white/10 mt-20">
        <div className="container mx-auto px-6 py-8 text-center text-gray-400">
          <p className="font-heading text-2xl text-white mb-2">Raíces</p>
          <p className="text-sm">
            &copy; {new Date().getFullYear()} - Un proyecto de memoria y futuro.
            Creado con respeto.
          </p>
        </div>
      </footer>

      <AnimatePresence>
        {showLegacyView && (
          <LegacyFocusView onClose={() => setShowLegacyView(false)} />
        )}
      </AnimatePresence>
    </div>
  );
}
