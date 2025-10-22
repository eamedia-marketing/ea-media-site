import { BrowserRouter as Router, Routes, Route, Link, NavLink, useParams, useNavigate } from "react-router-dom";

// BRAND COLORS
// Base: neutral-950 (black)
// Accents: pink-500/600, purple-600

// ---------- DATA ----------
const BRANDS = [
  {
    name: "HillView Off‑Road",
    slug: "hillview-offroad",
    category: "Туризъм / Приключения",
    summary:
      "Офроуд разходки, електрически байкове и скутери – Пловдив/Устина. Органично съдържание + UGC + лендинг оферти.",
    services: [
      "Креативни видеа (Reels/TikTok)",
      "Фотографии и сторителинг",
      "Партньорства (Villa Yustina)",
      "Месечни стратегии и пакети",
      "Реклами Meta",
    ],
    results: [
      "+ органични гледания и запитвания",
      "+ пакетни резервации",
      "+ разширяване на присъствието в Пловдив",
    ],
    links: [
      { label: "Instagram", url: "https://www.instagram.com/hillviewvt/" },
    ],
    embeds: [
      "https://www.instagram.com/reel/DIHMcyQtAeb/",
      "https://www.instagram.com/p/DIoE8dTo7dD/",
      "https://www.instagram.com/reel/DGctl3gt_E0/",
      "https://www.instagram.com/reel/DFU76UatQVm/",
      "https://www.instagram.com/p/DB06SD6NWae/",
      "https://www.tiktok.com/@hillview_bulgaria/video/7462661258370616598",
      "https://www.tiktok.com/@hillview_bulgaria/video/7400728452141206817",
    ],
  },
  {
    name: "Chamurkov Guest House",
    slug: "chamurkov-guesthouse",
    category: "Настаняване",
    summary:
      "Арбанаси – видеосъдържание, UGC и кампании за резервации.",
    services: ["Сценарии и видеа", "Фото, карусели", "Оферти и лендинг страници", "Meta Ads"],
    results: ["+ запитвания", "+ ангажираност"],
    links: [],
    embeds: [
      "https://www.facebook.com/photo/?fbid=1445836943780308&set=pcb.1445837000446969",
      "https://www.facebook.com/photo/?fbid=1398200341877302&set=pcb.1398200401877296",
      "https://www.facebook.com/share/r/1JXri8XXDQ/",
      "https://www.facebook.com/share/r/1CMr3JWBRp/",
      "https://www.facebook.com/share/r/1EvZ9PRAty/",
    ],
  },
  {
    name: "Ares Hunting",
    slug: "ares-hunting",
    category: "Ловно облекло",
    summary:
      "Стратегия, продуктово съдържание и UGC за екипировка от Cordura.",
    services: ["UGC скриптове", "Продуктови фотосесии", "Копирайтинг", "Реклами (Always‑On)"],
    results: ["+ продажби", "+ UGC клипове"],
    links: [],
    embeds: [
      "https://www.instagram.com/reel/DOGqz_fjHWf/",
      "https://www.instagram.com/p/DOyCZSvjBM8/",
      "https://www.instagram.com/p/DOk9b7dERTR/",
      "https://www.instagram.com/p/DO3EOQakfz5/",
      "https://www.instagram.com/p/DPRP0EQDBjC/",
    ],
  },
  {
    name: "Na Chisto",
    slug: "na-chisto",
    category: "Магазини за почистващи препарати",
    summary:
      "Сторита, Reels и продуктови карусели с фокус ползи/решения.",
    services: ["Продуктови видеа", "Фото", "Копи и промо карусели", "Локална реклама"],
    results: ["+ reach", "+ footfall"],
    links: [],
    embeds: [
      "https://www.instagram.com/p/DP_M88kDOYS/",
      "https://www.instagram.com/p/DPJ4yY_ES03/",
      "https://www.instagram.com/reel/DQE16I-gtmf/",
      "https://www.instagram.com/reel/DOGrTYuAgQR/",
      "https://www.instagram.com/reel/DNfkDJWilLC/",
    ],
  },
  {
    name: "The Green 1",
    slug: "the-green-1",
    category: "Кафе/бар",
    summary:
      "Лайфстайл и забавни сценарии за Reels, UGC и промоции.",
    services: ["UGC видеа", "Сторителинг", "Фото меню"],
    results: ["+ посещаемост", "+ взаимодействия"],
    links: [],
    embeds: [
      "https://www.tiktok.com/@_thegreen_1/video/7460412769343442199",
      "https://www.tiktok.com/@_thegreen_1/video/7437054073511185686",
      "https://www.tiktok.com/@_thegreen_1/video/7493081685983268119",
      "https://www.tiktok.com/@_thegreen_1/video/7470455253058587926",
      "https://www.instagram.com/reel/DP1mxMADX6I/",
      "https://www.instagram.com/p/DO7-_zxDZpp/",
      "https://www.instagram.com/reel/DPMelKoDf0E/",
    ],
  },
  {
    name: "Kamen‑Cars",
    slug: "kamen-cars",
    category: "Rent‑a‑car",
    summary:
      "Хумористични скечове, 10+ видеа месечно, SEO копи и рекламни кампании.",
    services: ["Видео сценарии", "Снимки", "Reels", "Реклами"],
    results: ["+ запитвания", "+ последователи"],
    links: [],
    embeds: [
      "https://www.tiktok.com/@kamen_cars/video/7558099008217025814",
      "https://www.tiktok.com/@kamen_cars/video/7504233753791696150",
      "https://www.tiktok.com/@kamen_cars/video/7509092879361477910",
    ],
  },
  {
    name: "Мезета Трухчевата къща",
    slug: "truhtcheva-mezeta",
    category: "Храни / Деликитеси",
    summary:
      "Хумористични скечове и продуктови истории.",
    services: ["Сценарии", "Видео", "Копирайтинг"],
    results: [],
    links: [],
    embeds: [
      "https://www.facebook.com/share/r/1HJdD4vvTT/",
      "https://www.facebook.com/share/r/15u84ErsH7/",
      "https://www.facebook.com/share/r/17FJBTmdPV/",
    ],
  },
  {
    name: "New Key",
    slug: "new-key",
    category: "Автоключар / Услуги",
    summary:
      "Информативни Reels и постове за ключарски услуги.",
    services: ["Сценарии", "Монтаж", "Кратки формати"],
    results: [],
    links: [],
    embeds: [
      "https://www.facebook.com/share/r/1FgJPKizFi/",
      "https://www.facebook.com/share/r/19ysRcqjrJ/",
      "https://www.facebook.com/share/r/1Badvrdtt1/",
    ],
  },
  {
    name: "Vinpalas Hotel",
    slug: "vinpalas-hotel",
    category: "Хотел / Арбанаси",
    summary:
      "Оферти, събития, уелнес и нощен бар – мултиформатно съдържание.",
    services: ["Кампания за пакети", "Събитийно съдържание", "Фото и видео"],
    results: ["+ запитвания за пакети"],
    links: [],
    embeds: [],
  },
  {
    name: "Kaprizna Bulka",
    slug: "kaprizna-bulka",
    category: "Сватбена декорация",
    summary:
      "Продуктови карусели, behind‑the‑scenes и рилсове.",
    services: ["Фото", "Креатив за карусели", "UGC"],
    results: ["+ ангажираност"],
    links: [],
    embeds: [],
  },
  {
    name: "GoalWear",
    slug: "goalwear",
    category: "Спортно облекло (женски футбол)",
    summary:
      "Бранд концепция, лого и социални формати.",
    services: ["Branding", "UGC", "Фото"],
    results: [],
    links: [],
    embeds: [],
  },
];

// ---------- SIMPLE TESTS (runtime checks) ----------
function parseInstagram(url) {
  const m = /instagram\.com\/(reel|p)\/([A-Za-z0-9_-]+)/.exec(url);
  return m ? { type: m[1], id: m[2] } : null;
}

(function runtimeTests() {
  // Ensure our embed parser works for provided Ares links
  const tests = [
    "https://www.instagram.com/reel/DOGqz_fjHWf/",
    "https://www.instagram.com/p/DOyCZSvjBM8/",
  ];
  tests.forEach((u) => {
    const r = parseInstagram(u);
    console.assert(r && r.id, `Embed parser failed for: ${u}`);
  });
})();

// ---------- UI ----------
function NavBar() {
  const linkBase = "px-3 py-2 rounded-xl text-sm font-medium hover:bg-white/5";
  const active = ({ isActive }) =>
    isActive ? `${linkBase} bg-white/10` : linkBase;

  return (
    <header className="sticky top-0 z-40 backdrop-blur bg-neutral-950/80 border-b border-white/10">
      <nav className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold tracking-tight">EA Media</Link>
        <div className="hidden md:flex gap-2">
          <NavLink to="/portfolio" className={active}>Портфолио</NavLink>
          <NavLink to="/team" className={active}>Екип</NavLink>
          <NavLink to="/about" className={active}>За нас</NavLink>
          <NavLink to="/contact" className={active}>Контакт</NavLink>
        </div>
        <Link to="/contact" className="rounded-2xl bg-pink-600 px-4 py-2 text-sm font-semibold hover:bg-pink-500">Свържи се с нас</Link>
      </nav>
    </header>
  );
}

function HomeHero() {
  return (
    <section id="hero" className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-pink-600/30 via-purple-600/20 to-cyan-400/10 blur-[120px]" />
      <div className="relative mx-auto max-w-7xl px-4 py-24 md:py-32">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-black leading-tight">
            Правим брандове, които <span className="text-pink-400">се гледат</span> и <span className="text-purple-300">се купуват</span>.
          </h1>
          <p className="mt-5 text-neutral-300 text-lg md:text-xl">
            Стратегия, съдържание и реклами за локални бизнеси в България. Reels/TikTok, UGC и лендинг страници, които превръщат вниманието в резултати.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <Link to="/contact" className="inline-flex items-center justify-center rounded-2xl px-6 py-3 font-semibold bg-pink-600 text-white hover:bg-pink-500">Запази консултация</Link>
            <Link to="/portfolio" className="inline-flex items-center justify-center rounded-2xl px-6 py-3 font-semibold ring-1 ring-white/20 hover:bg-white/5">Виж наши проекти</Link>
          </div>
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm text-neutral-400">
            <div className="rounded-2xl border border-white/10 p-4">6+ активни клиенти</div>
            <div className="rounded-2xl border border-white/10 p-4">Видеа с 100k+ гледания</div>
            <div className="rounded-2xl border border-white/10 p-4">Meta & Google Ads</div>
            <div className="rounded-2xl border border-white/10 p-4">Велико Търново • Пловдив</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  const services = [
    { title: "Стратегия и бранд", desc: "Позициониране, Tone of Voice, рубрики, месечни календари." },
    { title: "Креатив и продъкшън", desc: "Снимки, Reels/TikTok, UGC, сторителинг, монтаж." },
    { title: "Реклама (Meta & Google)", desc: "Цели, аудитории, криейтиви, A/B тестове, отчети." },
    { title: "Уеб и лендинг страници", desc: "Бързи, модерни и SEO‑подготвени страници за кампании." }
  ];
  return (
    <section id="services" className="mx-auto max-w-7xl px-4 py-16 md:py-24">
      <h2 className="text-3xl md:text-4xl font-bold">Как помагаме</h2>
      <p className="mt-2 text-neutral-300 max-w-2xl">Комбинираме стратегия, креатив и реклами, за да движим реални бизнес цели: запитвания, резервации, продажби.</p>
      <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {services.map((s, i) => (
          <div key={i} className="rounded-2xl border border-white/10 p-5 hover:border-white/20 transition">
            <h3 className="font-semibold">{s.title}</h3>
            <p className="mt-2 text-sm text-neutral-300">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function ProjectsPreview() {
  const projects = BRANDS.slice(0, 3);
  return (
    <section id="work" className="mx-auto max-w-7xl px-4 py-16 md:py-24">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold">Избрани проекти</h2>
          <p className="mt-2 text-neutral-300 max-w-2xl">Кратък преглед на брандове, с които работим дългосрочно.</p>
        </div>
        <Link to="/portfolio" className="hidden md:inline-flex items-center rounded-2xl px-4 py-2 text-sm font-medium ring-1 ring-white/20 hover:bg-white/5">Всички брандове</Link>
      </div>
      <div className="mt-8 grid md:grid-cols-3 gap-4">
        {projects.map((p, i) => (
          <article key={i} className="rounded-2xl overflow-hidden border border-white/10 hover:border-white/20 transition">
            <div className="aspect-[4/3] bg-gradient-to-br from-neutral-800 to-neutral-900" />
            <div className="p-5">
              <div className="text-xs uppercase tracking-wide text-neutral-400">{p.category}</div>
              <h3 className="mt-1 text-lg font-semibold">{p.name}</h3>
              <p className="mt-2 text-sm text-neutral-300">{p.summary}</p>
              <Link to={`/portfolio/${p.slug}`} className="mt-3 inline-flex text-sm text-pink-400 underline underline-offset-4">Виж кейс</Link>
            </div>
          </article>
        ))}
      </div>
      <div className="mt-8">
        <Link to="/portfolio" className="inline-flex items-center rounded-2xl px-5 py-3 font-semibold bg-white text-neutral-900 hover:opacity-90">Виж цялото портфолио</Link>
      </div>
    </section>
  );
}

function Packages() {
  const packages = [
    { tier: "Starter", price: "750 лв./мес", items: ["8–10 поста", "2 Reels", "Основни сторита", "Базови реклами"] },
    { tier: "Growth", price: "1200 лв./мес", items: ["12–16 поста", "4 Reels", "UGC/продуктови фотоси", "Реклами + отчети"] },
    { tier: "Pro", price: "1600 лв./мес", items: ["16–20 поста", "6 Reels", "Видео ден снимки", "Фунийни реклами + CRO"] },
  ];
  return (
    <section id="packages" className="mx-auto max-w-7xl px-4 py-16 md:py-24">
      <h2 className="text-3xl md:text-4xl font-bold">Пакети</h2>
      <p className="mt-2 text-neutral-300 max-w-2xl">Примерни месечни нива. Правим и индивидуални оферти според целите и пазара.</p>
      <div className="mt-8 grid md:grid-cols-3 gap-4">
        {packages.map((pkg, i) => (
          <div key={i} className="rounded-2xl border border-white/10 p-6 flex flex-col">
            <div className="text-sm text-neutral-400">{pkg.tier}</div>
            <div className="text-3xl font-bold mt-1">{pkg.price}</div>
            <ul className="mt-4 space-y-2 text-sm text-neutral-300">
              {pkg.items.map((it, idx) => (
                <li key={idx} className="flex items-start gap-2"><span>✔</span><span>{it}</span></li>
              ))}
            </ul>
            <Link to="/contact" className="mt-6 inline-flex items-center justify-center rounded-2xl px-4 py-2 font-semibold bg-white text-neutral-900 hover:opacity-90">Запитай</Link>
          </div>
        ))}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="mx-auto max-w-7xl px-4 py-10 text-sm text-neutral-400">
      © {new Date().getFullYear()} EA Media. Всички права запазени.
    </footer>
  );
}

// --------- PAGES ---------
function HomePage() {
  return (
    <>
      <HomeHero />
      <Services />
      <ProjectsPreview />
      <Packages />
    </>
  );
}

function AboutPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 md:py-24">
      <p className="text-pink-400 font-semibold">Историята на вашия бранд започва тук!</p>
      <h1 className="mt-3 text-4xl md:text-5xl font-extrabold max-w-4xl">
        В EA Media вярваме, че всяка марка има своя уникална история, която заслужава да бъде разказана.
      </h1>
      <p className="mt-6 text-neutral-300 max-w-4xl text-lg">
        Ние съчетаваме креативност и стратегия, за да създаваме съдържание и кампании, които не само привличат вниманието, но и изграждат истинска връзка с вашата аудитория.
      </p>

      <div className="mt-14 grid md:grid-cols-2 gap-10 items-start">
        <div>
          <h2 className="text-3xl font-bold text-pink-400 mb-2">Защо EA Media?</h2>
          <h3 className="text-4xl font-extrabold text-pink-500 mb-4">Твоят избор!</h3>
          <p className="text-neutral-300 max-w-2xl">
            В EA Media работим с отдаденост и внимание към детайла, защото знаем, че успехът на нашите клиенти е и наш успех. Всяка стъпка от процеса е създадена така, че да ви доближи до целите ви и да ви осигури реални резултати.
          </p>
        </div>
        <div className="rounded-2xl border border-white/10 p-6 bg-neutral-900">
          <h4 className="text-xl font-semibold mb-2">За нас</h4>
          <p className="text-neutral-300">
            EA Media е креативна маркетинг агенция, която помага на брандовете да разкажат своята история по начин, който ангажира и вдъхновява. Създаваме стратегии, визуално съдържание и кампании, които превръщат идеите в реални резултати. Нашият екип съчетава опит в маркетинга, дизайна и създаването на съдържание, за да изгради пълноценни решения за бизнеса ви. Вярваме в персоналния подход и дългосрочните партньорства, защото успехът на нашите клиенти е и наш успех.
          </p>
        </div>
      </div>
    </section>
  );
}

function TeamPage() {
  const team = [
    { name: "@ani.smm.content", role: "Creative Director & Visual Designer", title: "Co‑Founder" },
    { name: "@damqnovae", role: "Content Creator & Video Editor", title: "Co‑Founder" },
    { name: "@natalia.radoeva_02", role: "Marketing Strategist & Analyst", title: "Co‑Founder" },
  ];
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 md:py-24">
      <h1 className="text-4xl md:text-5xl font-bold text-pink-400">Лицата на EA Media</h1>
      <p className="text-neutral-300 mt-2 mb-8">Творци, стратези и разказвачи на истории – работим за успеха на вашия бранд.</p>
      <div className="grid md:grid-cols-3 gap-6">
        {team.map((p, i) => (
          <article key={i} className="rounded-2xl overflow-hidden border border-white/10 bg-neutral-900">
            <div className="aspect-[3/4] bg-neutral-800" />
            <div className="p-4">
              <h3 className="font-semibold text-lg">{p.name}</h3>
              <p className="text-sm text-pink-400">{p.role}</p>
              <p className="text-xs text-neutral-400">{p.title}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function PortfolioCard({ b }) {
  return (
    <article className="rounded-2xl overflow-hidden border border-white/10 hover:border-white/20 transition">
      <div className="aspect-[4/3] bg-gradient-to-br from-neutral-800 to-neutral-900" />
      <div className="p-5">
        <div className="text-xs uppercase tracking-wide text-neutral-400">{b.category}</div>
        <h3 className="mt-1 text-lg font-semibold">{b.name}</h3>
        <p className="mt-2 text-sm text-neutral-300 line-clamp-2">{b.summary}</p>
        <Link to={`/portfolio/${b.slug}`} className="mt-3 inline-flex text-sm text-pink-400 underline underline-offset-4">Отвори проект</Link>
      </div>
    </article>
  );
}

function PortfolioPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 md:py-24">
      <h1 className="text-4xl md:text-5xl font-bold">Портфолио</h1>
      <p className="text-neutral-300 mt-2">Всички брандове, с които работим/сме работили. Натисни върху бранд за детайли и примери.</p>
      <div className="mt-8 grid sm:grid-cols-2 md:grid-cols-3 gap-4">
        {BRANDS.map((b) => (
          <PortfolioCard key={b.slug} b={b} />
        ))}
      </div>
    </section>
  );
}

function Embed({ url }) {
  let type = null;
  let id = null;
  try {
    const u = new URL(url);
    const host = u.hostname;
    const path = u.pathname;

    // Instagram (reel / p)
    if (host.includes('instagram.com')) {
      const parts = path.split('/').filter(Boolean); // [ 'reel', 'ID' ] or [ 'p', 'ID' ]
      if (parts.length >= 2 && (parts[0] === 'reel' || parts[0] === 'p')) {
        type = parts[0];
        id = parts[1];
        const src = `https://www.instagram.com/${type}/${id}/embed`;
        return (
          <iframe
            className="w-full aspect-[9/16] md:aspect-video rounded-2xl border border-white/10"
            src={src}
            allow="autoplay; clipboard-write; encrypted-media; picture-in-picture"
            allowFullScreen
            title={`instagram-${id}`}
          />
        );
      }
    }

    // TikTok
    if (host.includes('tiktok.com') && path.includes('/video/')) {
      const after = path.split('/video/')[1] || '';
      id = after.split(/[?/]/)[0];
      if (id) {
        const src = `https://www.tiktok.com/embed/v2/video/${id}`;
        return (
          <iframe
            className="w-full aspect-[9/16] md:aspect-video rounded-2xl border border-white/10"
            src={src}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            title={`tiktok-${id}`}
          />
        );
      }
    }

    // Facebook (post/photo/share)
    if (host.includes('facebook.com')) {
      const src = `https://www.facebook.com/plugins/post.php?href=${encodeURIComponent(url)}&show_text=true&width=750`;
      return (
        <iframe
          className="w-full rounded-2xl border border-white/10"
          style={{ aspectRatio: '16/9' }}
          src={src}
          scrolling="no"
          frameBorder={0}
          allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
          allowFullScreen
          title={`facebook-embed`}
        />
      );
    }
  } catch (e) {
    // Fallback below if URL parsing fails
  }

  // Fallback as external link
  return (
    <a href={url} target="_blank" rel="noreferrer" className="block p-4 text-pink-400 underline">Виж съдържанието →</a>
  );
}

function BrandPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const brand = BRANDS.find((b) => b.slug === slug);

  if (!brand) {
    return (
      <section className="mx-auto max-w-7xl px-4 py-24">
        <h1 className="text-3xl font-bold">Проектът не е намерен</h1>
        <button onClick={() => navigate(-1)} className="mt-4 rounded-xl px-4 py-2 ring-1 ring-white/20 hover:bg-white/5">Назад</button>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 md:py-24">
      <div className="flex items-start justify-between gap-6 flex-col md:flex-row">
        <div className="max-w-3xl">
          <div className="text-xs uppercase tracking-wide text-neutral-400">{brand.category}</div>
          <h1 className="text-4xl md:text-5xl font-bold mt-1">{brand.name}</h1>
          <p className="mt-4 text-neutral-300 text-lg">{brand.summary}</p>
          <div className="mt-6 grid sm:grid-cols-2 gap-4">
            <div className="rounded-2xl border border-white/10 p-5">
              <h3 className="font-semibold mb-2 text-pink-400">Какво правихме</h3>
              <ul className="space-y-1 text-sm text-neutral-300 list-disc pl-5">
                {brand.services.map((s, i) => <li key={i}>{s}</li>)}
              </ul>
            </div>
            <div className="rounded-2xl border border-white/10 p-5">
              <h3 className="font-semibold mb-2 text-pink-400">Ефект</h3>
              <ul className="space-y-1 text-sm text-neutral-300 list-disc pl-5">
                {brand.results.length ? brand.results.map((r, i) => <li key={i}>{r}</li>) : <li>Работата е в процес – ще добавим метрики.</li>}
              </ul>
            </div>
          </div>
          {!!brand.links.length && (
            <div className="mt-6 flex flex-wrap gap-3 text-sm">
              {brand.links.map((l, i) => (
                <a key={i} className="inline-flex items-center gap-2 rounded-xl px-3 py-2 ring-1 ring-white/20 hover:bg-white/5 underline underline-offset-4" href={l.url} target="_blank" rel="noreferrer">{l.label}</a>
              ))}
            </div>
          )}
        </div>

        <div className="w-full md:w-[38rem]">
          <div className="rounded-2xl border border-white/10 aspect-video bg-neutral-900 flex items-center justify-center text-neutral-500">
            <span>Тук ще вмъкнем видео/пост (YouTube/външни линкове)</span>
          </div>
          {brand.embeds.map((src, i) => (
            <div key={i} className="mt-4">
              <Embed url={src} />
            </div>
          ))}
        </div>
      </div>
      <div className="mt-10">
        <Link to="/portfolio" className="rounded-2xl px-4 py-2 ring-1 ring-white/20 hover:bg-white/5">← Обратно към портфолиото</Link>
      </div>
    </section>
  );
}

function ContactPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 md:py-24">
      <h1 className="text-4xl md:text-5xl font-bold text-pink-400">Как можем да ви помогнем?</h1>
      <p className="text-neutral-300 max-w-2xl mt-2 mb-10">В EA Media комбинираме креативност и стратегия, за да изграждаме силни брандове в дигиталното пространство. Нашите услуги са създадени така, че да ви осигурят видимост, ангажираност и реални резултати.</p>
      <div className="rounded-3xl border border-white/10 p-8 bg-neutral-900">
        <form className="space-y-4" onSubmit={(e)=>e.preventDefault()}>
          <div>
            <label className="block text-sm mb-1">Име</label>
            <input className="w-full rounded-xl bg-neutral-800 border border-white/10 px-4 py-3 outline-none focus:border-pink-400" placeholder="Въведете име" />
          </div>
          <div>
            <label className="block text-sm mb-1">Имейл</label>
            <input type="email" className="w-full rounded-xl bg-neutral-800 border border-white/10 px-4 py-3 outline-none focus:border-pink-400" placeholder="you@example.com" />
          </div>
          <div>
            <label className="block text-sm mb-1">Съобщение</label>
            <textarea rows={4} className="w-full rounded-xl bg-neutral-800 border border-white/10 px-4 py-3 outline-none focus:border-pink-400" placeholder="Разкажете ни накратко за проекта" />
          </div>
          <button className="rounded-2xl px-5 py-3 font-semibold bg-pink-600 text-white hover:bg-pink-500">Изпрати</button>
        </form>
        <div className="mt-6 text-sm text-neutral-300 space-y-1">
          <div>Instagram: <a className="underline underline-offset-4" href="https://www.instagram.com/ea.marketing.social/" target="_blank" rel="noreferrer">@ea.marketing.social</a></div>
          <div>TikTok: <a className="underline underline-offset-4" href="https://www.tiktok.com/@ea.mediamagic?is_from_webapp=1&sender_device=pc" target="_blank" rel="noreferrer">@ea.mediamagic</a></div>
          <div>Facebook: <a className="underline underline-offset-4" href="https://www.facebook.com/ea.marketing.social" target="_blank" rel="noreferrer">EA Media</a></div>
          <div>Имейл: <a className="underline underline-offset-4" href="mailto:ea.media.magic@gmail.com">ea.media.magic@gmail.com</a></div>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100">
      <Router>
        <NavBar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/team" element={<TeamPage />} />
          <Route path="/portfolio" element={<PortfolioPage />} />
          <Route path="/portfolio/:slug" element={<BrandPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
        <Footer />
      </Router>
    </div>
  );
}
