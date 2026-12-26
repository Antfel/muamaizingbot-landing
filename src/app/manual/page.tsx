import type { Metadata } from "next";
import Link from "next/link";
import { B, Beta, Chapter, Option, Pair, Phones, Shot, Steps, Tip } from "@/components/manual";
import { WhatsAppFloat, WhatsAppLink } from "@/components/WhatsAppButton";

export const metadata: Metadata = {
  title: "Manual de usuario",
  description: "Guía paso a paso de MUAmaizingBot: instalar, activar, crear tu perfil, marcar tu spot, eventos, 3V3, Salvage y Mi bot en la web.",
};

const toc = [
  { id: "instalar", label: "Instalar" },
  { id: "activar", label: "Activar el bot" },
  { id: "perfil", label: "Crear tu perfil" },
  { id: "spot", label: "Marcar tu spot" },
  { id: "modos", label: "Elegir el modo" },
  { id: "mantenimiento", label: "Pociones, buff y pets" },
  { id: "salvage", label: "Salvage" },
  { id: "eventos", label: "Eventos del juego" },
  { id: "avanzado", label: "Opciones avanzadas" },
  { id: "jugar", label: "Darle Play" },
  { id: "web", label: "Mi bot en la web" },
  { id: "sistema", label: "Alertas, ajustes y cuenta" },
  { id: "problemas", label: "Si algo falla" },
];

const problems: [string, string][] = [
  ["Play no hace nada", "Revisa en Inicio que Accesibilidad diga «Conectado» y Captura diga «Activa». Si no, actívalos de nuevo."],
  ["«Sin sesión activa» o licencia inválida", "Ve a Cuenta › Avanzado › Cambiar licencia y pega tu clave. Si usas la licencia en otro dispositivo, detén el bot allí primero."],
  ["«Configurá el farm spot»", "Tu perfil no tiene punto. Ve a Perfiles › tu perfil › Lugares › Farm spot y márcalo en el mapa."],
  ["«Agregá al menos un mapa de bosses»", "En Lugares › Farm Bosses agrega uno o más mapas a tu ruta."],
  ["El personaje llega al spot pero no farmea", "Espera unos segundos: el bot activa Auto cuando confirma que llegó. Si no, revisa que el spot esté dentro del mapa caminable."],
  ["Se desconectó el juego", "El bot se pausa y te avisa (en Mi bot y por Telegram). Si activaste «Reconectar» en Avanzado, intentará volver solo."],
  ["La bolsa se llenó y no rompió nada", "Salvage espera tu OK la primera vez, y también cuando subes el tier de «Romper todo». Apruébalo en la app o en Mi bot › Bolsa › Romper."],
  ["Mi bot no muestra mi bot", "El bot tiene que estar abierto con tu licencia. Para las órdenes, la bolsa y la configuración necesitas la versión 1.3.1-rc61 o más nueva."],
  ["No me llegan avisos al celular", "En iPhone, abre Mi bot desde el ícono de la pantalla de inicio (no desde Safari) y permite las notificaciones en Avisos."],
  ["El bot no entra al 3V3", "Necesita nivel 200, la VPN encendida, intentos disponibles y estar dentro del horario. Deja de hacer cola 10 minutos antes del cierre, y si tienes un castigo por quedarte quieto, espera a que termine."],
  ["Después de actualizar la app no funciona", "Android puede apagar la accesibilidad al actualizar. Vuelve a activarla y da permiso de captura otra vez."],
  ["Algo raro que no está aquí", "Toca «Reportar» en el panel flotante: nos llega una captura y lo que estaba haciendo el bot."],
];

export default function ManualPage() {
  return (
    <main className="bg-ink text-fog">
      <header className="sticky top-0 z-30 border-b border-[var(--line)] bg-ink/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 md:px-10">
          <Link href="/" className="font-[family-name:var(--font-display)] text-xs font-semibold tracking-[0.08em] text-brass uppercase sm:text-sm sm:tracking-[0.18em]">
            MUAmaizingBot
          </Link>
          <nav className="flex items-center gap-4 whitespace-nowrap text-xs tracking-wide text-mist sm:gap-5">
            <Link href="/" className="transition hover:text-brass">Inicio</Link>
            <a href="https://license.muamaizingbot.com/mi" className="transition hover:text-brass">Mi bot</a>
            <Link href="/#descargar" className="border border-brass/70 px-3 py-1.5 text-brass transition hover:bg-brass hover:text-ink">
              Descargar
            </Link>
          </nav>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-5 pt-14 pb-24 md:px-10">
        <p className="font-[family-name:var(--font-display)] text-xs tracking-[0.3em] text-brass uppercase">Manual de usuario</p>
        <h1 className="mt-3 max-w-3xl font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight text-white md:text-5xl">
          De cero a farmeando en 10 minutos
        </h1>
        <p className="mt-4 max-w-2xl text-mist md:text-lg">
          Sigue los pasos en orden. Cada uno muestra la pantalla exacta de la app y qué tocar.
        </p>

        <div className="mt-12 grid gap-12 lg:grid-cols-[220px_1fr]">
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <p className="font-[family-name:var(--font-display)] text-xs tracking-[0.2em] text-mist uppercase">Contenido</p>
            <ol className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm sm:grid-cols-3 lg:grid-cols-1">
              {toc.map((t, i) => (
                <li key={t.id}>
                  <a href={`#${t.id}`} className="flex gap-2 text-mist transition hover:text-brass">
                    <span className="text-brass/60 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                    {t.label}
                  </a>
                </li>
              ))}
            </ol>
          </aside>

          <div className="min-w-0 max-w-3xl">
            <Chapter id="instalar" n={1} title="Instalar la app" intro="Funciona en teléfonos Android 9 o superior y en BlueStacks.">
              <Steps
                items={[
                  <>Descarga el APK desde el <Link href="/#descargar" className="text-brass underline underline-offset-4">botón de descarga</Link>.</>,
                  <>Abre el archivo descargado y toca <B>Instalar</B>.</>,
                  <>Si aparece Google Play Protect, toca <B>Más detalles</B> › <B>Instalar de todas formas</B>. Es normal en apps que no vienen de la Play Store.</>,
                ]}
              />
              <Tip>En BlueStacks configura la pantalla en <B>1280×720</B> y <B>240 DPI</B> (Ajustes › Pantalla). Es la resolución con la que el bot trabaja mejor.</Tip>
            </Chapter>

            <Chapter id="activar" n={2} title="Activar el bot" intro="Antes del primer uso el bot necesita tu licencia, dos permisos de Android y la VPN del juego.">
              <Shot src="/manual/licencia.jpg" alt="Pantalla Cuenta" caption="Menú ☰ › Cuenta: el estado de tu licencia, tus versiones y Actualizar todo." />
              <Steps
                items={[
                  <>Abre el menú <B>☰</B> › <B>Cuenta</B> › <B>Avanzado</B> › <B>Cambiar licencia</B>, pega tu clave y guárdala.</>,
                  <>Vuelve a <B>Inicio</B>. Activa la <B>Accesibilidad</B>: es lo que permite al bot tocar la pantalla del juego.</>,
                  <>Toca <B>Iniciar captura</B> y acepta: así el bot puede ver el juego.</>,
                  <>Toca <B>Iniciar VPN</B> y acepta. Solo pasa el tráfico del juego, sin cambios: con ella el bot sabe qué bosses siguen vivos, qué cayó, qué hay en tu bolsa y la hora del servidor.</>,
                  <>Toca <B>Mostrar overlay</B> para tener el panel flotante encima del juego.</>,
                ]}
              />
              <Shot src="/manual/inicio.jpg" alt="Pantalla de Inicio" caption="Inicio: el estado del bot, los interruptores de cada servicio y tu perfil activo." />
              <Tip tone="warn">
                En Android 13 o superior, si no te deja activar la accesibilidad: Ajustes › Apps › MUAmaizingBot › menú <B>⋮</B> › <B>Permitir configuración restringida</B>. Luego actívala de nuevo.
              </Tip>
              <WhatsAppLink label="¿No tienes licencia? Pídela por WhatsApp" />
            </Chapter>

            <Chapter id="perfil" n={3} title="Crear tu perfil" intro="Un perfil guarda todo lo de un personaje: qué hace, dónde y cómo se cuida. Puedes tener varios y elegir cuál está activo.">
              <Shot src="/manual/perfiles.jpg" alt="Lista de perfiles" caption="Menú ☰ › Perfiles. El perfil con la etiqueta ACTIVO es el que usa Play." />
              <Steps
                items={[
                  <>Ve a <B>Perfiles</B> y toca <B>Crear con asistente</B>. Tocar un perfil lo deja activo; el lápiz lo abre para editarlo.</>,
                  <>Escribe un nombre y elige el estilo de juego (lo explicamos en el paso 5).</>,
                  <>Toca <B>Siguiente</B> y sigue los 5 pasos del asistente. Al final toca <B>Empezar</B>.</>,
                ]}
              />
              <Shot src="/manual/asistente-estilo.jpg" alt="Asistente, paso 1" caption="Asistente, paso 1: nombre y estilo." />
              <Shot src="/manual/asistente-lugares.jpg" alt="Asistente, paso 2" caption="Paso 2: marca tu spot. El asistente no te deja seguir hasta que el punto esté puesto." />
              <p className="text-mist">
                Para cambiar algo después, toca el lápiz de tu perfil. El editor tiene cinco secciones:
                <B> Estilo</B>, <B>Lugares</B>, <B>Mantenimiento</B>, <B>Eventos del juego</B> y <B>Avanzado</B>. Los cambios se guardan solos,
                y también puedes hacerlos desde <B>Mi bot</B> en la web (paso 11).
              </p>
              <Shot src="/manual/editor-estilo.jpg" alt="Editor de perfil, sección Estilo" caption="Editor del perfil. Arriba ves un resumen: programación, spot y mapas de bosses." />
            </Chapter>

            <Chapter id="spot" n={4} title="Marcar tu spot en el mapa" intro="Es el lugar al que el bot lleva a tu personaje a farmear. Se marca tocando el mapa del juego, igual que en MU.">
              <Shot src="/manual/editor-lugares.jpg" alt="Sección Lugares" caption="Lugares: farm spot, mapas de bosses, zona de la elfa y salida tras el buff." />
              <Steps
                items={[
                  <>En tu perfil abre <B>Lugares</B> › <B>Farm spot</B>.</>,
                  <>Elige la mascota que usará al farmear y toca <B>Editar punto en mapa</B>.</>,
                  <>Arriba elige el <B>Mapa</B> y el <B>Wire</B>.</>,
                  <>Toca en el mapa el lugar exacto donde quieres farmear. Aparece un círculo y abajo las coordenadas del juego.</>,
                  <>Toca <B>Guardar</B>.</>,
                ]}
              />
              <Pair>
                <Shot src="/manual/spot-opciones.jpg" alt="Opciones del farm spot" caption="Mascota de farm y botón para editar el punto." />
                <Shot src="/manual/spot-mapa.jpg" alt="Selector de punto en el mapa" caption="El mapa del juego con sus bosses. El círculo verde es tu spot; arriba, sugerencias para tu nivel." />
              </Pair>
              <Tip>Usa <B>+</B> y <B>−</B> para acercar el mapa y ser más preciso. Si sabes la coordenada, puedes escribirla arriba en Coord X y Coord Y.</Tip>
              <p className="text-mist">La zona del elfo, la salida tras el buff y el puesto de guerra se marcan igual.</p>
            </Chapter>

            <Chapter id="modos" n={5} title="Elegir el modo de juego" intro="En Estilo eliges qué hace el bot. Puedes cambiarlo cuando quieras.">
              <div className="grid gap-4 sm:grid-cols-2">
                <Option name="Solo farm">Va a tu spot, activa Auto y se queda ahí. Si se aleja, muere o necesita algo, vuelve solo.</Option>
                <Option name="Solo bosses">Recorre tu lista de mapas, busca bosses vivos en cada wire y los pelea.</Option>
                <Option name="Farm ↔ Bosses">Alterna los dos: caza bosses y descansa farmeando. Puedes programarlo por ciclos u horario.</Option>
                <Option name="Elf buff">Tu elfa se queda en un punto dando buff a tu grupo. Tiene versión para mundo abierto y para guerra/APEX.</Option>
              </div>

              <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold text-white">Armar tu ruta de bosses</h3>
              <Steps
                items={[
                  <>En <B>Lugares</B> toca <B>Farm Bosses</B>.</>,
                  <>En <B>Agregar mapa</B> busca el mapa (por ejemplo «Kalima») y tócalo. Se suma a <B>Tu ruta</B>.</>,
                  <>Ordena la ruta con las flechas <B>↑ ↓</B> o arrastrando. El bot la recorre en ese orden.</>,
                  <>Activa <B>Incluir golden mobs</B> si también quieres que cace los dorados.</>,
                ]}
              />
              <Shot src="/manual/bosses-ruta.jpg" alt="Ruta de bosses" caption="Tu ruta a la izquierda, mapas para agregar a la derecha." />
              <div className="grid gap-4 sm:grid-cols-2">
                <Option name="Caza inteligente">Con la VPN el bot sabe cuándo revive cada boss. Si todos están muertos, farmea en tu spot y vuelve un poco antes del respawn.</Option>
                <Option name="Bosses disputados">Si te matan peleando un boss, lo deja 10 minutos y sigue con el siguiente.</Option>
                <Option name="Recojo de drops">Sin privilege card espera a que Auto recoja lo que cayó antes de irse. Con la tarjeta sigue de inmediato.</Option>
                <Option name="Bosses de evento">Red Dragon, Golden Red Dragon y Pumpkin Jack aparecen marcados en el mapa cuando llegan.</Option>
              </div>

              <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold text-white">Alternar farm y bosses</h3>
              <p className="text-mist">Con el estilo <B>Farm ↔ Bosses</B>, en <B>Programación</B> eliges:</p>
              <div className="grid gap-4 sm:grid-cols-2">
                <Option name="Ciclos">Termina una vuelta completa de bosses y farmea en tu spot los minutos que elijas. Luego repite.</Option>
                <Option name="Horario">Indicas a qué hora (HH:MM) va al spot y a qué hora a bosses.</Option>
              </div>

              <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold text-white">Elfa que da buff</h3>
              <p className="text-mist">
                Marca el puesto de la elfa en Lugares. En <B>mundo abierto</B> da buff a los aliados que pasan. En
                <B> guerra / APEX</B> actívalo ya dentro del evento: busca aliados en pantalla y no se mueve de su puesto.
              </p>
            </Chapter>

            <Chapter id="mantenimiento" n={6} title="Pociones, buff y mascotas" intro="Así el bot cuida a tu personaje sin que estés mirando.">
              <Pair>
                <Shot src="/manual/mantenimiento.jpg" alt="Mantenimiento: pociones y buff" caption="Pociones y búsqueda del buff de elfa." />
                <Shot src="/manual/mantenimiento-sellos.jpg" alt="Mantenimiento: mascotas y movimiento" caption="Mascota de cada modo y Random Teleport Seal." />
              </Pair>
              <div className="grid gap-4 sm:grid-cols-2">
                <Option name="Config Pociones">Cuando se acaban, compra la cantidad de stacks de HP y MP que indiques y vuelve. Si falta zen, puede comprarlo con MU Coin.</Option>
                <Option name="Buscar elf buff">Si se acaba el buff, va a la zona del elfo (en Lugares), lo recibe y regresa.</Option>
                <Option name="Pet (Farm) / Pet (Bosses)">La mascota de cada modo. Si falta, la equipa o la compra.</Option>
                <Option name="Random Teleport Seal">Usa sellos para acortar caminatas largas hacia el spot. Puedes limitar cuántos usa por viaje.</Option>
                <Option name="Bolsa">El inventario lleno se recicla solo. Antes, si lo activas, Salvage rompe lo que no te sirve (paso 7).</Option>
              </div>
              <Tip>Si el personaje muere, revive y vuelve a su lugar: el spot, el boss o el puesto. No necesitas activarlo.</Tip>
            </Chapter>

            <Chapter id="salvage" n={7} title="Salvage: romper lo que no sirve" intro="Salvage rompe objetos de la bolsa y te devuelve materiales y oro. El bot lo hace solo, con tus reglas, justo antes de reciclar.">
              <Steps
                items={[
                  <>En tu perfil abre <B>Mantenimiento</B> › <B>Bolsa</B> › <B>Salvage</B>.</>,
                  <>Activa <B>Romper cuando la bolsa se llena</B> y elige con cuántos <B>espacios libres</B> empieza (mínimo 24: con menos, el bot ya recicla).</>,
                  <>En <B>Qué se rompe</B> toca cada tipo y elige su regla. En armas y armaduras marcas las opciones excelentes que no te sirven y el tier máximo.</>,
                  <>La primera vez el bot te muestra la lista y espera tu <B>Aprobar</B>, en la app o en Mi bot. Después lo hace solo y te avisa.</>,
                ]}
              />
              <Pair>
                <Shot src="/manual/salvage.jpg" alt="Salvage en la app" caption="Mantenimiento › Bolsa › Salvage: cuándo rompe y el tier de «Romper todo»." />
                <Shot src="/manual/salvage-regla.jpg" alt="Regla de un tipo" caption="La regla de cada tipo: marca las opciones excelentes que no te sirven." />
              </Pair>
              <div className="grid gap-4 sm:grid-cols-2">
                <Option name="Todas están marcadas">Rompe la pieza solo si todas sus opciones excelentes son de las que marcaste. Si tiene una que te sirve, la guarda.</Option>
                <Option name="Alguna está marcada">Basta una opción marcada para romperla, aunque tenga otras buenas.</Option>
                <Option name="Romper todo hasta un tier">Rompe todo el equipo hasta el tier que elijas, sin mirar opciones. Al subirlo vuelve a pedir tu OK.</Option>
                <Option name="Qué se conserva siempre">Piezas con muchas opciones excelentes o mejoradas desde el nivel que elijas, y siempre lo bloqueado, lo equipado, las alas y las frutas.</Option>
              </div>
              <p className="text-mist">
                También hay reglas para fluoritas (por elemento y nivel), piedras de suerte, cuarzos, Rosy Signet, piezas Rosy, Shining y Glorious, y pases Super de evento.
                Cada tipo te dice qué devuelve al romperlo.
              </p>
              <Phones
                shots={[
                  { src: "/manual/web-romper.jpg", alt: "Romper a mano en Mi bot", caption: "Mi bot › Bolsa › Romper: eliges a mano qué romper." },
                  { src: "/manual/web-romper-auto.jpg", alt: "Salvage automático en Mi bot", caption: "Automático: las mismas reglas que en la app." },
                  { src: "/manual/web-bolsa.jpg", alt: "Bolsa en Mi bot", caption: "La bolsa, con las opciones de cada objeto." },
                ]}
              />
              <Tip>Desde Mi bot también puedes romper a mano: tocas los objetos, revisas sus opciones y envías la orden. El bot la cumple en el próximo momento seguro.</Tip>
            </Chapter>

            <Chapter id="eventos" n={8} title="Eventos del juego" intro="En la sección Eventos del juego del perfil activas los que quieres que juegue. Cada uno tiene su hora de inicio, su mascota, sus pociones y su forma de pelear.">
              <Shot src="/manual/eventos.jpg" alt="Eventos del juego" caption="Eventos del juego: el interruptor de cada evento y la prioridad cuando chocan. Toca un evento para ver sus opciones." />
              <div className="grid gap-4 sm:grid-cols-2">
                <Option name="Devil Square y Blood Castle">Horas pares e impares. Prepara mascota, pociones y un buff nuevo de elfa, entra y vuelve a lo suyo.</Option>
                <Option name="Chaos Castle">Martes 20:00.</Option>
                <Option name="Guild Master">11:30 y 19:30, si tienes gremio. Sube los pisos y, si activas la subasta del gremio y le pones reglas, compra ahí con tus MU coins.</Option>
                <Option name="Kundun Invasion">12:00 y 19:00. Pelea a rango o melee y se defiende si un jugador lo caza.</Option>
                <Option name="Warrior Quest">Una vez al día, con los refrescos que elijas. Si otro jugador te ataca, se defiende.</Option>
                <Option name="Mysticland Boss">Cuatro al día, en el piso más alto para tu nivel. También se defiende de otros jugadores.</Option>
                <Option name="Gadd Trial">Sus entradas diarias, y si quieres, entradas extra con Gadd Emblems.</Option>
                <Option name="Cofres de Daily Goal">Abre los cofres gratis cuando llegas a sus puntos.</Option>
              </div>
              <p className="text-mist">
                Las horas se muestran en la hora de tu teléfono. Si dos eventos chocan, en <B>Prioridad de eventos</B> eliges cuál va primero.
                Al terminar, el bot vuelve a tu spot o a tu ruta de bosses.
              </p>
              <Tip tone="warn">La subasta del gremio ya no tiene el modo «solo mirar»: si está encendida y con reglas, compra. Revísala antes de darle Play.</Tip>

              <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold text-white">Cross-Server 3V3 <Beta /></h3>
              <p className="text-mist">
                De 12:00 a 14:30 y de 21:00 a 23:30, hora del servidor. El bot entra solo en Solo Mode, juega la partida y, al terminar, vuelve a tu modo.
                Necesitas nivel 200 y la VPN encendida.
              </p>
              <Steps
                items={[
                  <>En tu perfil abre <B>Eventos del juego</B> y activa <B>Cross-Server 3V3</B>.</>,
                  <>Tócalo para ver sus opciones: la mascota que lleva y con cuánta vida se pone a salvo.</>,
                  <>Si tienes <B>Advent of Angel</B>, indica en qué casilla de poderes está. Si no la tienes, pon 0.</>,
                ]}
              />
              <Shot src="/manual/evento-3v3.jpg" alt="Opciones de Cross-Server 3V3" caption="Cross-Server 3V3: vida baja, casilla de Advent of Angel y mascota." />
              <div className="grid gap-4 sm:grid-cols-2">
                <Option name="Cómo juega">Domina el centro para tomar el dragón. Con el dragón de tu lado, empuja la puerta y el cristal del rival.</Option>
                <Option name="Cómo se cuida">Con poca vida usa Advent of Angel o busca el buff de vida. Si es de rango y le pegan, pelea alejándose.</Option>
                <Option name="Intentos">Juega los que quepan en el horario. Cuando se acaban, espera al día siguiente. Nunca compra intentos.</Option>
                <Option name="Lo que pone el juego">Al entrar se pierde el buff de elfa y no se puede usar la bolsa.</Option>
              </div>
              <Tip tone="warn">El juego castiga con 3 horas sin 3V3 a quien se queda quieto 90 segundos. Si detienes el bot en plena partida, termínala a mano.</Tip>

              <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold text-white">Eventos de temporada <Beta /></h3>
              <p className="text-mist">
                Navidad, Halloween, Año Nuevo… El juego repite los mismos eventos con otro tema. Vienen apagados: actívalos en
                <B> Eventos del juego</B> › <B>Eventos de temporada</B>. Nunca gastan diamantes ni dinero.
              </p>
              <Shot src="/manual/eventos-temporada.jpg" alt="Eventos de temporada" caption="Eventos de temporada: cada parte tiene su interruptor." />
              <div className="grid gap-4 sm:grid-cols-2">
                <Option name="Cobros diarios">La firma de 7 días, los dados del Monopoly, el Carnaval y los canjes que elijas, en tu orden.</Option>
                <Option name="Mysticland de temporada">Usa 1 llave por entrada, mata a los bosses, sale y vuelve cuando reaparecen. Sin llaves no entra.</Option>
                <Option name="Boss de temporada">12:10 y 18:30, hora del servidor. Recorre Lorencia, Devias, Noria y Dungeon 1.</Option>
              </div>

              <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold text-white">Invasión de dragones <Beta /></h3>
              <p className="text-mist">
                10:30, 13:30, 16:30 y 21:30, hora del servidor. El bot va a cada mapa, pelea con los dragones vivos, recoge lo que cae y vuelve a tu modo.
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                <Option name="Dragones rojos">Lorencia, Devias y Noria.</Option>
                <Option name="Dragones dorados">Divine Realm. Son más fuertes: necesitas nivel 300 y un servidor de 25 días o más.</Option>
              </div>
              <Tip>Si muere 2 veces, deja los dragones hasta la siguiente invasión. Los eventos de hora fija van primero.</Tip>
            </Chapter>

            <Chapter id="avanzado" n={9} title="Opciones avanzadas" intro="No son necesarias para empezar, pero te dan más control.">
              <Pair>
                <Shot src="/manual/avanzado.jpg" alt="Avanzado: modo PK" caption="Modo PK y poderes." />
                <Shot src="/manual/avanzado-2.jpg" alt="Avanzado: más opciones" caption="Reconexión y bosses." />
              </Pair>
              <div className="grid gap-4 sm:grid-cols-2">
                <Option name="Modo PK">Peace no ataca a otros jugadores. Team, Union o All se defienden si alguien se acerca a tu spot.</Option>
                <Option name="Poderes en pelea">Elige qué tecla (1 a 7) usar, cada cuánto y en qué momento: farmeando, contra un boss o defendiéndote.</Option>
                <Option name="Reconectar si el juego se desconecta">Vuelve a entrar al juego solo y sigue con el modo.</Option>
                <Option name="Al morir en un boss">Qué evitar por 10 minutos si te matan peleando: nada, ese boss o todo el wire.</Option>
                <Option name="Evasión inteligente (beta)">Si un jefe o dorado te ganaría peleando parado, el bot pelea alejándose. Es para personajes con más alcance que el jefe y usa la VPN.</Option>
                <Option name="MU Coin">Si te quedas sin zen para pociones, compra el paquete de zen en la tienda MU Coin.</Option>
              </div>
            </Chapter>

            <Chapter id="jugar" n={10} title="Darle Play" intro="Abre MU, entra con tu personaje y usa el panel flotante.">
              <Shot src="/manual/overlay.jpg" alt="Panel flotante del bot sobre el juego" caption="Toca el botón MU para abrir el panel. Abajo: Play, Pausa y Stop." />
              <Steps
                items={[
                  <>Toca el botón redondo <B>MU</B> que flota sobre el juego.</>,
                  <>Toca <B>▶ Play</B>. El bot empieza con tu perfil activo.</>,
                  <><B>Pausa</B> lo detiene un momento; <B>Stop</B> lo apaga del todo.</>,
                  <>Si ves algo raro, toca <B>Reportar</B>: nos llega una captura para revisarlo.</>,
                ]}
              />
              <Tip>Plegado, el panel es una pestaña en el borde con un aro de color: verde corriendo, naranja en pausa, rojo con error. Si el bot necesita tocar donde está, se aparta solo.</Tip>
            </Chapter>

            <Chapter id="web" n={11} title="Mi bot en la web" intro="Maneja tus bots desde el celular o la computadora, sin instalar nada. Necesitas la versión 1.3.1-rc61 o más nueva.">
              <Steps
                items={[
                  <>Abre <a href="https://license.muamaizingbot.com/mi" className="text-brass underline underline-offset-4">license.muamaizingbot.com/mi</a> y entra con tu licencia.</>,
                  <>En el celular, agrégala a la pantalla de inicio (Safari: Compartir › <B>Agregar a pantalla de inicio</B>; Chrome: menú › <B>Instalar app</B>). Así se abre como una app.</>,
                  <>En <B>Ajustes</B> › <B>Avisos</B> permite las notificaciones y elige de qué quieres enterarte.</>,
                ]}
              />
              <div className="grid gap-4 sm:grid-cols-2">
                <Option name="Vigía">Qué hace cada bot ahora, el botín de hoy y botones para pausar, seguir, reciclar o cambiar de modo. Con varios bots, puedes pausarlos todos a la vez.</Option>
                <Option name="Mundo">Los bosses del mapa donde está, vivos o muertos, y los eventos que va a jugar hoy.</Option>
                <Option name="Bolsa">Todo lo que tiene, con las opciones de cada objeto, lo nuevo de hoy y Romper (Salvage).</Option>
                <Option name="Ajustes">El perfil completo: estilo, mantenimiento, eventos y avanzado. Se sincroniza con la app: gana el último cambio guardado.</Option>
                <Option name="Lugares">Cambia tu spot de farm, la zona de la elfa o el puesto de guerra tocando el mapa. Necesitas la versión 1.3.1-rc64 o más nueva.</Option>
              </div>
              <Phones
                shots={[
                  { src: "/manual/web-vigia.jpg", alt: "Vigía", caption: "Vigía: estado, órdenes y botín de hoy." },
                  { src: "/manual/web-mundo.jpg", alt: "Mundo", caption: "Mundo: bosses vivos del mapa." },
                  { src: "/manual/web-ajustes.jpg", alt: "Ajustes", caption: "Ajustes: el perfil, igual que en la app." },
                ]}
              />
              <Shot src="/manual/web-bitacora.jpg" alt="Bitácora" caption="Bitácora: jefes, muertes, eventos, reciclajes, Salvage y tus órdenes de los últimos 14 días." />
              <Tip>Las órdenes llegan al bot en segundos y las cumple en un momento seguro: nunca en medio de una pelea con un boss. Los permisos de Android y la VPN se encienden en el teléfono, no desde la web.</Tip>
            </Chapter>

            <Chapter id="sistema" n={12} title="Alertas, ajustes y cuenta" intro="Menú ☰ › Alertas, Ajustes y Cuenta.">
              <Pair>
                <Shot src="/manual/sistema.jpg" alt="Alertas" caption="Alertas: vincula Telegram con un toque." />
                <Shot src="/manual/sistema-telegram.jpg" alt="Qué avisa" caption="Elige de qué quieres enterarte." />
              </Pair>
              <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold text-white">Recibir alertas en Telegram</h3>
              <Steps
                items={[
                  <>En <B>Alertas</B> toca <B>Vincular Telegram</B>: se abre el chat del bot.</>,
                  <>En Telegram toca <B>Start</B> (Iniciar).</>,
                  <>Vuelve a la app: queda vinculado solo y los avisos te llegan a ese chat.</>,
                ]}
              />
              <p className="text-mist">
                En <B>Alertas</B> también eliges qué <B>drops</B> te avisan. En <B>Ajustes</B> cambias el idioma de la app y el <B>tamaño del overlay</B>.
                En <B>Cuenta</B> ves tu licencia y <B>Actualizar todo</B> baja los mapas nuevos y la última versión de la app.
              </p>
              <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold text-white">Qué trae cada versión</h3>
              <p className="text-mist">
                Al abrir la app después de actualizar, una ventana te cuenta lo nuevo, lo que mejoró y lo que se corrigió. Puedes volver a verla en el menú <B>☰</B> › <B>Novedades</B>.
                Lo que lleva la marca <Beta /> es muy reciente y tiene pocas horas de uso: si algo falla, toca <B>Reportar</B>.
              </p>
              <Shot src="/manual/novedades.jpg" alt="Ventana de novedades" caption="Novedades: aparece sola una vez después de cada actualización." />
            </Chapter>

            <section id="problemas" className="scroll-mt-24 border-t border-[var(--line)] py-14">
              <p className="font-[family-name:var(--font-display)] text-xs tracking-[0.28em] text-brass uppercase">Ayuda</p>
              <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-semibold text-white md:text-3xl">Si algo falla</h2>
              <div className="mt-8 divide-y divide-[var(--line)] border-y border-[var(--line)]">
                {problems.map(([q, a]) => (
                  <details key={q} className="group py-4">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-white transition hover:text-brass">
                      {q}
                      <span aria-hidden className="text-xl leading-none text-brass transition group-open:rotate-45">+</span>
                    </summary>
                    <p className="mt-2 text-sm text-mist">{a}</p>
                  </details>
                ))}
              </div>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <p className="text-mist">¿Sigues con dudas?</p>
                <WhatsAppLink />
              </div>
            </section>
          </div>
        </div>
      </div>

      <WhatsAppFloat />
    </main>
  );
}
