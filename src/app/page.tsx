import Image from "next/image";
import type { ReactNode } from "react";
import { ModeTabs, type Mode } from "@/components/ModeTabs";
import { Pricing } from "@/components/Pricing";
import { Reveal } from "@/components/Reveal";
import { SocialLinks } from "@/components/SocialLinks";
import { WhatsAppFloat, WhatsAppLink } from "@/components/WhatsAppButton";
import { getLatestRelease } from "@/lib/release";

export const revalidate = 600;

const facts = ["Sin root", "Android 9 o superior", "BlueStacks y teléfonos", "Control desde la web", "Español · English · Português"];

type Feature = { title: string; text: string; icon: ReactNode; beta?: boolean };

const icon = (path: ReactNode) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6" aria-hidden>
    {path}
  </svg>
);

const features: Feature[] = [
  {
    title: "Farmea en tu spot",
    text: "Viaja solo al mapa, wire y lugar que elegiste, activa el combate y vuelve si se aleja.",
    icon: icon(<><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11Z" /><circle cx="12" cy="10" r="2.5" /></>),
  },
  {
    title: "Caza bosses",
    text: "Recorre tus mapas y wires, encuentra los bosses vivos y pelea. Si uno está disputado, pasa al siguiente.",
    icon: icon(<><path d="M5 20h14" /><path d="M6 20l-1-9 4 3 3-7 3 7 4-3-1 9" /></>),
  },
  {
    title: "Alterna farm y bosses",
    text: "Programa ciclos u horarios: bosses cuando conviene, farm el resto del tiempo.",
    icon: icon(<><path d="M4 12a8 8 0 0 1 14-5.3L20 9" /><path d="M20 4v5h-5" /><path d="M20 12a8 8 0 0 1-14 5.3L4 15" /><path d="M4 20v-5h5" /></>),
  },
  {
    title: "Buff de elfa",
    text: "Va por el buff cuando se acaba, o convierte a tu elfa en quien reparte buffs, también en guerra y APEX.",
    icon: icon(<><path d="M12 3l2.6 5.6L20 9.5l-4 4 1 5.8L12 16.6 7 19.3l1-5.8-4-4 5.4-.9Z" /></>),
  },
  {
    title: "Eventos del día",
    text: "Devil Square, Blood Castle, Chaos Castle, Gadd Trial, Guild Master, Kundun, Warrior Quest y Mysticland, cada uno a su hora. Y abre los cofres de Daily Goal.",
    icon: icon(<><rect x="4" y="5" width="16" height="15" rx="1.5" /><path d="M4 10h16M9 3v4M15 3v4" /><path d="m9.5 15 1.8 1.8 3.5-3.6" /></>),
  },
  {
    title: "Cross-Server 3V3",
    text: "Entra solo en Solo Mode, pelea por el dragón, empuja la puerta y el cristal, y al terminar vuelve a lo suyo.",
    beta: true,
    icon: icon(<><path d="M5 4l11 11M19 4 8 15" /><path d="m14 17 3-3M7 14l3 3" /><path d="m16 16 4 4M8 16l-4 4" /></>),
  },
  {
    title: "Eventos de temporada",
    text: "Navidad, Halloween, Año Nuevo: Mysticland y boss de temporada y los cobros gratis de cada día. Nunca gasta diamantes.",
    beta: true,
    icon: icon(<><path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9" /><path d="m9.5 4.5 2.5 2 2.5-2M9.5 19.5l2.5-2 2.5 2" /></>),
  },
  {
    title: "Invasión de dragones",
    text: "Va a cada mapa de la invasión, pelea con los dragones, recoge lo que cae y vuelve a tu modo.",
    beta: true,
    icon: icon(<path d="M12 3c1 3.5 5.5 5.5 5.5 10.5a5.5 5.5 0 0 1-11 0C6.5 11 8 9.5 9 8c.3 1.6 1 2.5 2 3 .8-2.5 0-5.5 1-8Z" />),
  },
  {
    title: "Evasión inteligente",
    text: "Si un boss te ganaría peleando parado, pelea alejándose. Para personajes con más alcance que el boss.",
    beta: true,
    icon: icon(<><circle cx="7" cy="12" r="3" /><path d="M13 8.5 16.5 12 13 15.5M17.5 8.5 21 12l-3.5 3.5" /></>),
  },
  {
    title: "Salvage con tus reglas",
    text: "Antes de reciclar rompe lo que no te sirve: eliges por tipo, opciones excelentes, nivel o tier. Lo que vale, lo guarda.",
    icon: icon(<><path d="m14 4 6 6-9 9H5v-6Z" /><path d="m11 7 6 6" /><path d="M4 21h16" /></>),
  },
  {
    title: "Compra pociones",
    text: "Nota cuando se acaban, compra en la tienda y regresa a lo que estaba haciendo.",
    icon: icon(<><path d="M9 3h6" /><path d="M10 3v5L5.5 16a3 3 0 0 0 2.6 4.5h7.8a3 3 0 0 0 2.6-4.5L14 8V3" /><path d="M7.5 14h9" /></>),
  },
  {
    title: "Revive y vuelve",
    text: "Si tu personaje muere, revive, recupera el buff y regresa a su puesto.",
    icon: icon(<><path d="M12 21c4.4 0 8-3.6 8-8 0-5-4-8-8-11-4 3-8 6-8 11 0 4.4 3.6 8 8 8Z" /><path d="M12 10v6M9 13h6" /></>),
  },
  {
    title: "Inventario y mascota",
    text: "Recicla cuando la bolsa se llena y mantiene la mascota correcta para cada modo y cada evento.",
    icon: icon(<><rect x="4" y="7" width="16" height="13" rx="1.5" /><path d="M9 7V5a3 3 0 0 1 6 0v2" /></>),
  },
  {
    title: "Manéjalo desde el celular",
    text: "En Mi bot ves cómo va, lo pausas o lo reanudas, cambias su configuración y revisas su bolsa, estés donde estés.",
    icon: icon(<><rect x="7" y="2.5" width="10" height="19" rx="2" /><path d="M11 18.5h2" /></>),
  },
  {
    title: "Te avisa",
    text: "Muerte, desconexión, drops que te interesan: el aviso te llega al celular o por Telegram. Opcional: que reconecte solo.",
    icon: icon(<><path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15Z" /><path d="M10 20.5a2 2 0 0 0 4 0" /></>),
  },
  {
    title: "Lee el servidor",
    text: "Con la VPN del juego sabe qué bosses siguen vivos, qué cayó y la hora del servidor, sin tocar el tráfico.",
    icon: icon(<><circle cx="12" cy="12" r="8.5" /><path d="M3.5 12h17M12 3.5c2.5 2.3 3.6 5.2 3.6 8.5s-1.1 6.2-3.6 8.5c-2.5-2.3-3.6-5.2-3.6-8.5S9.5 5.8 12 3.5Z" /></>),
  },
];

const modes: Mode[] = [
  {
    id: "farm",
    label: "Farm",
    title: "Sube de nivel mientras no juegas",
    summary: "Eliges dónde farmear y el bot se encarga de llegar, pelear y quedarse ahí.",
    points: [
      "Marca tu spot tocándolo en el mapa del juego.",
      "Si muere, se queda sin pociones o pierde el buff, lo resuelve y vuelve.",
      "Opcional: entra a Devil Square cuando abre.",
    ],
    image: "/screens/farm.jpg",
    imageAlt: "Personaje farmeando en su spot con el combate automático activo",
  },
  {
    id: "bosses",
    label: "Bosses",
    title: "Una ruta de bosses que se recorre sola",
    summary: "Le das una lista de mapas y el bot revisa cada wire buscando bosses vivos.",
    points: [
      "Solo va por los bosses que siguen vivos.",
      "Si otro jugador lo pelea y te mata, lo salta un rato.",
      "Combina con el farm por ciclos u horario.",
    ],
    image: "/screens/bosses-map.jpg",
    imageAlt: "Mapa del juego con los bosses vivos marcados",
  },
  {
    id: "elf",
    label: "Elfa que da buff",
    title: "Tu elfa reparte buffs a tu grupo",
    summary: "Se queda en un punto y da buff a los aliados que pasan, una y otra vez.",
    points: [
      "Busca aliados cercanos y les lanza los buffs.",
      "Solo apunta a tu grupo o unión, no a cualquiera.",
      "Ideal para acompañar a otras cuentas.",
    ],
    image: "/screens/elf-giver.jpg",
    imageAlt: "Elfa con un aliado seleccionado para darle buff",
  },
  {
    id: "war",
    label: "Guerra / APEX",
    title: "Buff en guerra y APEX",
    summary: "En medio de la batalla busca a tus aliados en pantalla y les da buff sin parar.",
    points: [
      "Encuentra aliados aunque haya mucho movimiento.",
      "No cambia de modo ni se mueve de su puesto.",
      "Pensado para eventos con muchos jugadores.",
    ],
    image: "/screens/war-apex.jpg",
    imageAlt: "Elfa dando buff a su unión durante APEX",
  },
];

const steps = [
  { title: "Descarga e instala", text: "Baja el APK desde esta página e instálalo en tu teléfono o en BlueStacks." },
  { title: "Activa el bot", text: "Ingresa tu licencia, activa la accesibilidad y la captura de pantalla, y enciende la VPN del juego." },
  { title: "Crea tu perfil y dale Play", text: "Elige el modo, el mapa y tu spot. Abre MU y presiona Play en el botón flotante." },
];

const faqs = [
  {
    q: "¿Necesito root?",
    a: "No. El bot mira la pantalla y toca como lo harías tú, con los permisos normales de Android.",
  },
  {
    q: "¿Funciona en mi teléfono?",
    a: "Sí, si tiene Android 9 o superior. Usa el APK principal; si tu teléfono es muy antiguo y no instala, prueba la versión de 32 bits.",
  },
  {
    q: "Google Play Protect bloquea la instalación",
    a: "Es normal en apps que no vienen de la Play Store. Toca “Más detalles” y luego “Instalar de todas formas”.",
  },
  {
    q: "No me deja activar la accesibilidad",
    a: "Android 13 o superior la marca como “configuración restringida”. Ve a Ajustes › Apps › MUAmaizingBot, abre el menú ⋮ y elige “Permitir configuración restringida”. Luego actívala de nuevo.",
  },
  {
    q: "¿Necesito una licencia?",
    a: "Sí. La app pide una clave al iniciar. Cada licencia admite un número de sesiones a la vez según tu plan (desde 5 USD al mes, ver Precios). Pídela por WhatsApp con el botón verde.",
  },
  {
    q: "¿Puedo manejar el bot desde el celular?",
    a: "Sí. Abre Mi bot (license.muamaizingbot.com/mi) y entra con tu licencia. Ves el estado, la bolsa y la bitácora, das órdenes y cambias la configuración. Agrégala a la pantalla de inicio para recibir avisos.",
  },
  {
    q: "¿Para qué sirve la VPN del bot?",
    a: "Deja que el bot lea lo que el servidor del juego envía: bosses vivos, drops, tu bolsa y la hora del servidor. Solo pasa el tráfico del juego, sin cambiarlo, y no sale de tu teléfono.",
  },
  {
    q: "¿Cómo actualizo?",
    a: "En la app, Cuenta › Actualizar todo baja los mapas y la versión nueva. También puedes descargarla aquí e instalarla encima: tus perfiles se mantienen. Si Android apaga la accesibilidad, vuelve a activarla.",
  },
];

function formatDate(iso: string): string {
  return new Intl.DateTimeFormat("es", { day: "numeric", month: "long", year: "numeric" }).format(new Date(iso));
}

function Kicker({ children }: { children: ReactNode }) {
  return (
    <p className="font-[family-name:var(--font-display)] text-xs tracking-[0.28em] text-brass uppercase">{children}</p>
  );
}

function DownloadButton({ size, className = "" }: { size?: number | null; className?: string }) {
  return (
    <a
      href="/descargar"
      className={`group inline-flex items-center gap-3 bg-brass px-6 py-3.5 font-[family-name:var(--font-display)] text-sm font-semibold tracking-wide text-ink transition hover:bg-[#e0c484] ${className}`}
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5 transition group-hover:translate-y-0.5" aria-hidden>
        <path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 20h14" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      Descargar APK{size ? ` · ${size} MB` : ""}
    </a>
  );
}

/** The customer web app (license-admin): status, orders, bag, settings and alerts for each bot. */
const MI_BOT_URL = "https://license.muamaizingbot.com/mi";

const webPoints = [
  "Estado de cada bot: qué hace, dónde está y el botín de hoy.",
  "Pausar, seguir, cambiar de modo o reciclar con un toque.",
  "Tu bolsa con las opciones de cada objeto, y Salvage a mano.",
  "La configuración del perfil y tus lugares en el mapa, sincronizados con la app.",
  "Bitácora de muertes, bosses, eventos y avisos al celular.",
];

/** Free trial: license-admin redirects to the Telegram bot (`?start=trial`), which sends the key. */
const TRIAL_URL = "https://license.muamaizingbot.com/trial";

function TrialButton({ className = "" }: { className?: string }) {
  return (
    <a
      href={TRIAL_URL}
      target="_blank"
      rel="noopener"
      className={`group inline-flex items-center gap-3 border border-emerald/70 px-6 py-3.5 font-[family-name:var(--font-display)] text-sm font-semibold tracking-wide text-emerald transition hover:bg-emerald hover:text-ink ${className}`}
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5" aria-hidden>
        <path d="M20 12v8H4v-8M2 7h20v5H2zM12 22V7M12 7H7.5a2.5 2.5 0 1 1 0-5C11 2 12 7 12 7Zm0 0h4.5a2.5 2.5 0 1 0 0-5C13 2 12 7 12 7Z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      Probar gratis 3 días
    </a>
  );
}

export default async function HomePage() {
  const release = await getLatestRelease();

  return (
    <main className="relative bg-ink text-fog">
      <header className="fixed inset-x-0 top-0 z-30 bg-ink/70 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-4 sm:gap-4 sm:px-5 md:px-10">
          <a href="#" className="shrink-0 font-[family-name:var(--font-display)] text-xs font-semibold tracking-[0.08em] text-brass uppercase sm:text-sm sm:tracking-[0.18em]">
            MUAmaizingBot
          </a>
          <nav className="flex items-center gap-2.5 whitespace-nowrap text-xs tracking-wide text-mist sm:gap-5">
            <a href="#que-hace" className="hidden transition hover:text-brass sm:inline">Qué hace</a>
            <a href="#modos" className="hidden transition hover:text-brass sm:inline">Modos</a>
            <a href="#precios" className="transition hover:text-brass">Precios</a>
            <a href="/manual" className="hidden transition hover:text-brass sm:inline">Manual</a>
            <a href="#preguntas" className="hidden transition hover:text-brass md:inline">Preguntas</a>
            <SocialLinks className="hidden sm:flex" iconClassName="h-4 w-4" />
            <a href={MI_BOT_URL} className="transition hover:text-brass">Mi bot</a>
            <a href="#descargar" className="border border-brass/70 px-2.5 py-1.5 sm:px-3 text-brass transition hover:bg-brass hover:text-ink">
              Descargar
            </a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="relative isolate min-h-[100svh] overflow-hidden noise-veil">
        <div className="absolute inset-0">
          <Image
            src="/screens/hero.jpg"
            alt=""
            fill
            priority
            className="animate-drift object-cover object-center opacity-55"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(7,11,16,0.35)_45%,rgba(7,11,16,0.92)_100%)]" />
          <div className="absolute inset-0 bg-gradient-to-b from-ink/50 via-transparent to-ink" />
        </div>

        <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-5 pb-16 pt-28 md:justify-center md:px-10 md:pb-24">
          <p className="animate-rise font-[family-name:var(--font-display)] text-xs tracking-[0.3em] text-brass uppercase">
            Bot para MU en Android
          </p>
          <h1 className="animate-rise-delay-1 mt-5 max-w-3xl font-[family-name:var(--font-display)] text-4xl leading-[1.05] font-bold tracking-tight text-white sm:text-5xl md:text-7xl">
            Tu personaje sigue avanzando, aunque no estés jugando.
          </h1>
          <p className="animate-rise-delay-2 mt-6 max-w-xl text-base leading-relaxed text-mist md:text-lg">
            MUAmaizingBot juega por ti: farmea, caza bosses, entra a los eventos, reparte buffs y se recupera solo cuando algo sale mal. Y lo manejas desde tu celular.
          </p>
          <div className="animate-rise-delay-2 mt-9 flex flex-wrap items-center gap-4">
            <DownloadButton size={release?.sizeMb.arm64} />
            <TrialButton />
            <a
              href="#que-hace"
              className="inline-flex items-center border border-[var(--line)] px-6 py-3.5 font-[family-name:var(--font-display)] text-sm tracking-wide text-fog transition hover:border-brass hover:text-brass"
            >
              Ver qué hace
            </a>
          </div>
          {release && (
            <p className="animate-rise-delay-2 mt-4 text-xs text-mist/80">
              Versión {release.version} · {formatDate(release.publishedAt)}
            </p>
          )}
          <ul className="animate-rise-delay-2 mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-fog/80">
            {facts.map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span aria-hidden className="h-1.5 w-1.5 rotate-45 bg-emerald" />
                {f}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Features */}
      <section id="que-hace" className="scroll-mt-20 border-t border-[var(--line)] px-5 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <Kicker>Qué hace por ti</Kicker>
            <h2 className="mt-3 max-w-2xl font-[family-name:var(--font-display)] text-3xl font-semibold text-white md:text-4xl">
              Lo repetitivo, en piloto automático
            </h2>
            <p className="mt-4 max-w-2xl text-mist md:text-lg">
              Configuras una vez. El bot cuida a tu personaje las horas que haga falta.
            </p>
          </Reveal>
          <div className="mt-12 grid gap-px overflow-hidden border border-[var(--line)] bg-[var(--line)] sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f, i) => (
              <Reveal key={f.title} delay={(i % 4) * 80} className="h-full">
                <article className="group h-full bg-ink p-6 transition hover:bg-ink-soft">
                  <div className="text-brass transition group-hover:-translate-y-0.5">{f.icon}</div>
                  <h3 className="mt-5 font-[family-name:var(--font-display)] text-lg font-semibold text-white">
                    {f.title}{" "}
                    {f.beta && <span className="inline-block border border-brass/70 px-1.5 py-0.5 align-middle text-[10px] tracking-wider text-brass">BETA</span>}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-mist">{f.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Modes */}
      <section id="modos" className="scroll-mt-20 border-t border-[var(--line)] px-5 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <Kicker>Modos</Kicker>
            <h2 className="mt-3 max-w-2xl font-[family-name:var(--font-display)] text-3xl font-semibold text-white md:text-4xl">
              Elige cómo quieres jugar
            </h2>
          </Reveal>
          <Reveal delay={100} className="mt-10">
            <ModeTabs modes={modes} />
          </Reveal>
        </div>
      </section>

      {/* Web app */}
      <section id="mi-bot" className="scroll-mt-20 border-t border-[var(--line)] px-5 py-20 md:px-10 md:py-28">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1fr_300px] md:items-center">
          <Reveal>
            <Kicker>Mi bot</Kicker>
            <h2 className="mt-3 max-w-xl font-[family-name:var(--font-display)] text-3xl font-semibold text-white md:text-4xl">
              Tu bot en el bolsillo
            </h2>
            <p className="mt-4 max-w-xl text-mist md:text-lg">
              Desde el celular o la computadora, sin instalar nada. Entras con tu licencia y ves todos tus bots.
            </p>
            <ul className="mt-8 space-y-3">
              {webPoints.map((p) => (
                <li key={p} className="flex gap-3 text-fog/90">
                  <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-emerald" />
                  {p}
                </li>
              ))}
            </ul>
            <a
              href={MI_BOT_URL}
              className="mt-9 inline-flex items-center gap-3 border border-brass/70 px-6 py-3.5 font-[family-name:var(--font-display)] text-sm font-semibold tracking-wide text-brass transition hover:bg-brass hover:text-ink"
            >
              Abrir Mi bot →
            </a>
            <p className="mt-4 max-w-xl text-sm text-mist/80">
              En el celular, agrégala a la pantalla de inicio para usarla como una app y recibir avisos.
            </p>
          </Reveal>
          <Reveal delay={120} className="mx-auto w-full max-w-[300px]">
            <div className="relative aspect-[9/19.5] overflow-hidden rounded-[2rem] border border-[var(--line)] bg-ink-soft shadow-[0_30px_80px_rgba(0,0,0,0.45)]">
              <Image src="/screens/mi-bot.jpg" alt="Mi bot en el celular: estado del bot, botín de hoy y órdenes" fill className="object-cover object-top" sizes="300px" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Steps */}
      <section className="border-t border-[var(--line)] px-5 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <Kicker>Cómo empezar</Kicker>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-semibold text-white md:text-4xl">
              Listo en tres pasos
            </h2>
          </Reveal>
          <Reveal delay={60}>
            <a href="/manual" className="mt-4 inline-flex items-center gap-2 text-brass underline decoration-brass/40 underline-offset-4 transition hover:decoration-brass">
              Ver el manual completo con capturas →
            </a>
          </Reveal>
          <ol className="mt-12 grid gap-8 md:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.title}>
                <Reveal delay={i * 120} className="border-t border-brass/50 pt-6">
                  <span className="font-[family-name:var(--font-display)] text-5xl font-bold text-brass/30 tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 font-[family-name:var(--font-display)] text-xl font-semibold text-white">{s.title}</h3>
                  <p className="mt-2 text-mist">{s.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Pricing */}
      <section id="precios" className="scroll-mt-20 border-t border-[var(--line)] px-5 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <Kicker>Precios</Kicker>
            <h2 className="mt-3 max-w-2xl font-[family-name:var(--font-display)] text-3xl font-semibold text-white md:text-4xl">
              Más cuentas, menos por sesión
            </h2>
            <p className="mt-4 max-w-2xl text-mist md:text-lg">
              Cada sesión es un dispositivo o emulador con el bot corriendo. Precio base: 5 USD por sesión al mes, y baja mientras más sesiones tengas.
            </p>
          </Reveal>
          <Reveal delay={100} className="mt-10">
            <Pricing />
          </Reveal>
          <Reveal delay={160}>
            <div className="mt-10 grid gap-6 border-t border-[var(--line)] pt-8 md:grid-cols-3">
              <div>
                <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-white">
                  {process.env.NEXT_PUBLIC_CHECKOUT_URL ? "PayPal o Binance" : "Pago por Binance"}
                </h3>
                <p className="mt-2 text-sm text-mist">
                  {process.env.NEXT_PUBLIC_CHECKOUT_URL
                    ? "Con PayPal (cuenta o tarjeta) la clave aparece al instante al pagar. Con Binance Pay pagas el mismo monto en USDT: escríbenos por WhatsApp y te pasamos el ID."
                    : "En USDT con Binance Pay. Escríbenos por WhatsApp y te pasamos el ID para pagar; tu licencia se activa al confirmar."}
                </p>
              </div>
              <div>
                <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-white">Sube de bloque cuando quieras</h3>
                <p className="mt-2 text-sm text-mist">Pagas solo la diferencia por los días que quedan. Más de 20 sesiones: precio a conversar.</p>
              </div>
              <div>
                <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-white">Prueba gratis 3 días</h3>
                <p className="mt-2 text-sm text-mist">Una sesión para un personaje, antes de pagar.</p>
                <TrialButton className="mt-4" />
              </div>
            </div>
            <WhatsAppLink label="Contratar por WhatsApp" className="mt-8" />
          </Reveal>
        </div>
      </section>

      {/* Download */}
      <section id="descargar" className="relative scroll-mt-20 overflow-hidden border-t border-[var(--line)] px-5 py-20 md:px-10 md:py-28">
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(212,176,106,0.12),transparent_60%)]" />
        <div className="relative mx-auto grid max-w-6xl gap-10 md:grid-cols-2 md:items-center">
          <Reveal>
            <Kicker>Descarga</Kicker>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-semibold text-white md:text-5xl">
              Siempre la última versión
            </h2>
            <p className="mt-4 max-w-lg text-mist md:text-lg">
              Este botón descarga la versión más reciente. Para actualizar, instálala encima de la anterior: tus perfiles se conservan.
            </p>
            <div className="mt-8 flex flex-col items-start gap-3">
              <DownloadButton size={release?.sizeMb.arm64} />
              <a href="/descargar/32" className="text-sm text-mist underline decoration-[var(--line)] underline-offset-4 transition hover:text-brass">
                ¿Teléfono antiguo? Descarga la versión de 32 bits{release?.sizeMb.arm32 ? ` (${release.sizeMb.arm32} MB)` : ""}
              </a>
            </div>
            <div className="mt-8 border-t border-[var(--line)] pt-6">
              <p className="text-sm text-mist">¿Quieres probarlo antes?</p>
              <p className="mt-1 max-w-lg text-sm text-mist/80">
                Pide tu key de prueba en Telegram: 3 días, una por persona y por personaje. Para activarla entra al juego con la VPN del bot encendida.
              </p>
              <TrialButton className="mt-3" />
            </div>
            <div className="mt-8 border-t border-[var(--line)] pt-6">
              <p className="text-sm text-mist">¿Aún no tienes licencia o tienes dudas?</p>
              <WhatsAppLink label="Pide tu licencia por WhatsApp" className="mt-3" />
            </div>
            {release && (
              <p className="mt-6 text-xs text-mist/70">
                Versión {release.version} · publicada el {formatDate(release.publishedAt)}
              </p>
            )}
          </Reveal>
          <Reveal delay={120}>
            <div className="relative aspect-[16/9] overflow-hidden border border-[var(--line)] shadow-[0_30px_80px_rgba(0,0,0,0.45)]">
              <Image
                src="/screens/boss-fight.jpg"
                alt="Personaje peleando contra un boss"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section id="preguntas" className="scroll-mt-20 border-t border-[var(--line)] px-5 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <Kicker>Preguntas frecuentes</Kicker>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-semibold text-white md:text-4xl">
              Antes de instalar
            </h2>
          </Reveal>
          <div className="mt-10 divide-y divide-[var(--line)] border-y border-[var(--line)]">
            {faqs.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-[family-name:var(--font-display)] text-lg text-white transition hover:text-brass">
                  {f.q}
                  <span aria-hidden className="text-2xl leading-none text-brass transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-mist">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-[var(--line)] px-5 py-10 md:px-10">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 text-sm text-mist/70 md:flex-row md:items-center md:justify-between">
          <p className="font-[family-name:var(--font-display)] tracking-wide text-brass/80">MUAmaizingBot</p>
          <a href="/manual" className="transition hover:text-brass">Manual de usuario</a>
          <a href={MI_BOT_URL} className="transition hover:text-brass">Mi bot</a>
          <SocialLinks />
          <p>www.muamaizingbot.com · No afiliado a Webzen ni a los desarrolladores de MU</p>
        </div>
      </footer>

      <WhatsAppFloat />
    </main>
  );
}
