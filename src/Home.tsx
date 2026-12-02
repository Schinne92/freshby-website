import { useEffect, useRef, useState, type ReactNode } from 'react';
import Aurora from './reactbits/Aurora/Aurora';
import BlurText from './reactbits/BlurText/BlurText';
import RotatingText from './reactbits/RotatingText/RotatingText';
import ShinyText from './reactbits/ShinyText/ShinyText';
import GradientText from './reactbits/GradientText/GradientText';
import SpotlightCard from './reactbits/SpotlightCard/SpotlightCard';
import AnimatedContent from './reactbits/AnimatedContent/AnimatedContent';
import StarBorder from './reactbits/StarBorder/StarBorder';
import { BRAND, CONTACT, useColorScheme } from './shared';

const GRADIENT = [BRAND.green, BRAND.blue, BRAND.yellow, BRAND.green];

export default function Home() {
  const scheme = useColorScheme();
  return (
    <>
      <Hero scheme={scheme} />
      <Steps scheme={scheme} />
      <Features scheme={scheme} />
      <Privacy scheme={scheme} />
      <Closing scheme={scheme} />
    </>
  );
}

type Scheme = { scheme: 'light' | 'dark' };

/** Karte mit Lichtkegel unter dem Mauszeiger, in Grün statt Weiß. */
function Card({ scheme, className = '', children }: Scheme & { className?: string; children: ReactNode }) {
  return (
    <SpotlightCard
      theme={scheme}
      className={`card ${className}`}
      spotlightColor={scheme === 'dark' ? 'rgba(89, 205, 144, 0.9)' : 'rgba(46, 158, 91, 0.9)'}
      intensity={scheme === 'dark' ? 0.16 : 0.5}
      spotlightSize={280}
    >
      {children}
    </SpotlightCard>
  );
}

/* ---------- Kopfbereich ---------- */

function Hero({ scheme }: Scheme) {
  const dark = scheme === 'dark';
  return (
    <div className="hero">
      <div className="hero-aurora" aria-hidden="true">
        <Aurora
          key={scheme}
          colorStops={[BRAND.blue, BRAND.greenLight, BRAND.yellow]}
          lightMode={!dark}
          amplitude={1.2}
          blend={0.6}
          height={0.6}
          glow={0.9}
          brightness={dark ? 1.25 : 1}
          speed={0.6}
          opacity={dark ? 1 : 0.8}
          mouseInteraction={false}
        />
      </div>
      <div className="wrap">
        <div>
          <AnimatedContent trigger="mount" distance={16} duration={0.7}>
            <span className="eyebrow">
              <span className="dot" />
              <ShinyText
                text="Bald für Android und iPhone"
                color={dark ? '#c9d6cd' : '#3d4a41'}
                shineColor={dark ? '#ffffff' : BRAND.green}
                speed={3}
              />
            </span>
          </AnimatedContent>

          <h1 className="hero-title">
            <span className="sr-only">Weniger wegwerfen. Mehr aufbrauchen.</span>
            <span aria-hidden="true">
              <BlurText text="Weniger wegwerfen." animateBy="words" direction="top" delay={120} trigger="mount" />
              <span className="line2">
                <BlurText text="Mehr" animateBy="words" direction="top" delay={120} trigger="mount" />
                <RotatingText
                  texts={['aufbrauchen.', 'genießen.', 'sparen.']}
                  highlight
                  mainClassName="rotate-pill"
                  staggerFrom="last"
                  staggerDuration={0.025}
                  rotationInterval={2600}
                />
              </span>
            </span>
          </h1>

          <AnimatedContent trigger="mount" delay={0.35} distance={20} duration={0.8}>
            <p className="lead">
              Freshby merkt sich, was in Kühlschrank, Tiefkühler und Vorrat liegt und wann es abläuft. Rechtzeitig
              vorher bekommst du eine Erinnerung. Ohne Konto und ohne Werbung, deine Daten bleiben auf deinem Handy.
            </p>
            <div className="stores">
              <StoreBadge scheme={scheme} small="Bald bei" name="Google Play" />
              <StoreBadge scheme={scheme} small="Bald im" name="App Store" />
            </div>
            <ul className="facts">
              {['Kostenlos', 'Ohne Konto', 'Funktioniert offline'].map((fact) => (
                <li key={fact}>
                  <Check />
                  {fact}
                </li>
              ))}
            </ul>
          </AnimatedContent>
        </div>

        <AnimatedContent trigger="mount" delay={0.2} distance={60} duration={1.1} scale={0.96}>
          <Phone />
        </AnimatedContent>
      </div>
    </div>
  );
}

function StoreBadge({ scheme, small, name }: Scheme & { small: string; name: string }) {
  const dark = scheme === 'dark';
  return (
    <StarBorder
      as="div"
      className="store-pill"
      theme={scheme}
      color={dark ? BRAND.greenLight : BRAND.green}
      radius={16}
      backgroundColor="var(--surface)"
      textColor="var(--text)"
      borderColor="var(--line)"
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
        <rect x="6" y="2.5" width="12" height="19" rx="3" />
        <path d="M10.5 18.5h3" />
      </svg>
      <span>
        <small>{small}</small>
        <strong>{name}</strong>
      </span>
    </StarBorder>
  );
}

/** Nachgebaute Startseite der App. Neigt sich leicht zum Mauszeiger. */
function Phone() {
  const ref = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const timer = window.setTimeout(() => setReady(true), 500);
    const phone = ref.current;
    const fine = window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)').matches;
    if (!phone || !fine) return () => window.clearTimeout(timer);
    const onMove = (event: PointerEvent) => {
      const x = event.clientX / window.innerWidth - 0.5;
      const y = event.clientY / window.innerHeight - 0.5;
      phone.style.transform = `rotateY(${(x * 14).toFixed(2)}deg) rotateX(${(-y * 10).toFixed(2)}deg)`;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  const rows = [
    { emoji: '🥛', name: 'Joghurt Natur', meta: 'Kühlschrank · heute', value: 6, color: 'var(--red)' },
    { emoji: '🧀', name: 'Frischkäse', meta: 'Kühlschrank · heute', value: 9, color: 'var(--red)' },
    { emoji: '🥦', name: 'Brokkoli', meta: 'Kühlschrank · in 2 Tagen', value: 24, color: 'var(--orange)' },
    { emoji: '🍞', name: 'Vollkornbrot', meta: 'Vorrat · in 3 Tagen', value: 33, color: 'var(--orange)' },
    { emoji: '🫐', name: 'Heidelbeeren', meta: 'TK · in 4 Monaten', value: 64, color: 'var(--green)' },
  ];

  return (
    <div className="phone-stage" aria-hidden="true">
      <div ref={ref} className={`phone${ready ? ' ready' : ''}`}>
        <div className="screen">
          <div className="app-card">
            <div className="app-date">Dienstag, 1. Dezember</div>
            <div className="app-status">2 Artikel heute aufbrauchen</div>
            <div className="app-sub">14 Artikel im Bestand</div>
            <div className="app-scan">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                <path d="M4 7V5a1 1 0 0 1 1-1h2M17 4h2a1 1 0 0 1 1 1v2M20 17v2a1 1 0 0 1-1 1h-2M7 20H5a1 1 0 0 1-1-1v-2M8 8v8M11 8v8M14 8v8M17 8v8" />
              </svg>
              Einkauf scannen
            </div>
          </div>
          <div className="app-places">
            <div className="app-place fridge"><b>8</b>Kühlschrank</div>
            <div className="app-place tk"><b>4</b>TK</div>
            <div className="app-place pantry"><b>2</b>Vorrat</div>
          </div>
          <div className="app-section">Läuft bald ab</div>
          <div className="app-card app-list">
            {rows.map((row) => (
              <div className="app-row" key={row.name}>
                <div className="app-thumb">{row.emoji}</div>
                <div className="grow">
                  <div className="name">{row.name}</div>
                  <div className="meta">{row.meta}</div>
                </div>
                <svg className="ring" viewBox="0 0 30 30">
                  <circle className="track" cx="15" cy="15" r="12" />
                  <circle className="value" cx="15" cy="15" r="12" stroke={row.color} style={{ ['--value' as string]: row.value }} />
                </svg>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- So geht's ---------- */

function SectionHead({ kicker, title, children }: { kicker: string; title: string; children: ReactNode }) {
  return (
    <AnimatedContent className="section-head" distance={40} duration={0.8}>
      <GradientText className="kicker" colors={GRADIENT} animationSpeed={6}>
        {kicker}
      </GradientText>
      <h2>{title}</h2>
      <p>{children}</p>
    </AnimatedContent>
  );
}

function Steps({ scheme }: Scheme) {
  const steps = [
    ['Einkauf scannen', 'Du hältst Barcode und Mindesthaltbarkeitsdatum vor die Kamera. Freshby liest beides, Artikel für Artikel, ohne Tippen.'],
    ['Einsortieren', 'In der Durchsicht „Einkauf von heute“ legst du fest, was in den Kühlschrank, ins Tiefkühlfach oder in den Vorrat kommt. Bekannte Produkte sind schon vorsortiert.'],
    ['Rechtzeitig aufbrauchen', 'Bevor etwas abläuft, erinnert dich Freshby. Auf der Startseite siehst du auf einen Blick, was heute weg muss.'],
  ];
  return (
    <section id="so-gehts">
      <div className="wrap">
        <SectionHead kicker="So geht’s" title="Vom Einkauf bis zum Teller">
          Freshby ist für den Moment gebaut, in dem die Tüten auf dem Küchentisch stehen. Ein paar Sekunden pro Artikel,
          danach musst du an nichts mehr denken.
        </SectionHead>
        <AnimatedContent className="steps" stagger={0.12} distance={50}>
          {steps.map(([title, text], index) => (
            <Card scheme={scheme} key={title}>
              <div className="step-number">
                <GradientText colors={GRADIENT} animationSpeed={5}>{`0${index + 1}`}</GradientText>
              </div>
              <h3>{title}</h3>
              <p>{text}</p>
            </Card>
          ))}
        </AnimatedContent>
      </div>
    </section>
  );
}

/* ---------- Funktionen ---------- */

function Features({ scheme }: Scheme) {
  return (
    <section id="funktionen" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <SectionHead kicker="Funktionen" title="Alles, was du brauchst. Nichts, was nervt.">
          Freshby bleibt bei einer Aufgabe: dir zu zeigen, was bald abläuft, damit weniger im Müll landet.
        </SectionHead>
        <AnimatedContent className="bento" stagger={0.08} distance={50}>
          <Card scheme={scheme} className="wide">
            <div className="scene" aria-hidden="true">
              <span className="corner tl" /><span className="corner tr" /><span className="corner bl" /><span className="corner br" />
              <div className="label-mock">
                <small>Mindestens haltbar bis</small>
                <strong>12.03.27</strong>
              </div>
              <span className="scanline" />
              <span className="found">MHD erkannt</span>
            </div>
            <div className="text">
              <h3>MHD per Kamera</h3>
              <p>Freshby erkennt das aufgedruckte Datum in den gängigen Schreibweisen. Fehlt eins, schlägt die App eins vor, gelernt aus deinen früheren Käufen.</p>
            </div>
          </Card>
          <Feature scheme={scheme} color="blue" title="Drei Lagerorte" icon={<><rect x="5" y="2.5" width="14" height="19" rx="2.5" /><path d="M5 9.5h14M8.5 5.5v1.5M8.5 12.5v3" /></>}>
            Kühlschrank, TK und Vorrat haben je eine eigene Liste. Ein Frische-Ring zeigt bei jedem Artikel, wie viel Zeit noch bleibt.
          </Feature>
          <Feature scheme={scheme} color="green" title="Produktfotos" icon={<><path d="M4 8.5A2.5 2.5 0 0 1 6.5 6h1.8l1.4-2h4.6l1.4 2h1.8A2.5 2.5 0 0 1 20 8.5v9a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 17.5z" /><circle cx="12" cy="13" r="3.5" /></>}>
            Ein Foto der Vorderseite hilft beim Wiederfinden. Freshby stellt das Produkt automatisch frei, direkt auf deinem Handy.
          </Feature>
          <Card scheme={scheme} className="wide">
            <div className="scene" aria-hidden="true">
              <div className="notification">
                <img src="/assets/freshby-icon.svg" alt="" />
                <div className="title">Frischkäse läuft morgen ab</div>
                <div className="body">Kühlschrank · MHD 2. Dezember</div>
                <div className="actions"><span>Gegessen</span><span>Weggeworfen</span><span>Noch da</span></div>
              </div>
            </div>
            <div className="text">
              <h3>Erinnerungen</h3>
              <p>Zur Uhrzeit deiner Wahl, ein paar Tage vor dem MHD. Direkt in der Benachrichtigung tippst du auf „Gegessen“, „Weggeworfen“ oder „Noch da“.</p>
            </div>
          </Card>
          <Feature scheme={scheme} color="blue" title="Noch da?" icon={<><circle cx="12" cy="12" r="9" /><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6M12 17h.01" /></>}>
            Was abgelaufen ist oder lange nicht angefasst wurde, fragt Freshby in einer kurzen Runde ab. So stimmt dein Bestand auch nach Wochen noch.
          </Feature>
          <Card scheme={scheme} className="wide">
            <div className="scene" aria-hidden="true">
              <div className="bilanz">
                {[40, 55, 48, 70, 62, 85, 92].map((value, index) => (
                  <span key={index} style={{ height: `${value}%` }} />
                ))}
                <span className="bad" style={{ height: '14%' }} />
              </div>
            </div>
            <div className="text">
              <h3>Deine Bilanz</h3>
              <p>Wie viel hast du gegessen, wie viel weggeworfen? Die Bilanz zeigt dir, ob du besser wirst.</p>
            </div>
          </Card>
        </AnimatedContent>
      </div>
    </section>
  );
}

function Feature({ scheme, color, title, icon, children }: Scheme & { color: 'green' | 'blue' | 'yellow'; title: string; icon: ReactNode; children: ReactNode }) {
  return (
    <Card scheme={scheme}>
      <div className={`icon ${color}`}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          {icon}
        </svg>
      </div>
      <div className="text">
        <h3>{title}</h3>
        <p>{children}</p>
      </div>
    </Card>
  );
}

/* ---------- Privatsphäre ---------- */

function Privacy({ scheme }: Scheme) {
  const points: [string, string, ReactNode][] = [
    ['Kein Konto', 'Installieren und loslegen, ohne Anmeldung und ohne E-Mail-Adresse.', <><circle cx="12" cy="8" r="4" /><path d="M4.5 20a7.5 7.5 0 0 1 15 0" /></>],
    ['Keine Werbung', 'Keine Anzeigen, keine Werbe-ID, keine Analyse-Dienste in der App.', <><circle cx="12" cy="12" r="9" /><path d="M5.6 5.6l12.8 12.8" /></>],
    ['Erkennung auf dem Gerät', 'Kamerabilder werden auf dem Handy ausgewertet und nicht hochgeladen.', <><rect x="6" y="2.5" width="12" height="19" rx="3" /><path d="M10.5 18.5h3" /></>],
    ['Produktsuche nur auf Wunsch', 'Bei unbekannten Barcodes fragt Freshby Open Food Facts nach dem Namen. Übertragen wird nur der Barcode, und du kannst es abschalten.', <path d="M5 12h14M13 6l6 6-6 6" />],
  ];
  return (
    <section className="privacy" id="privatsphaere">
      <div className="wrap">
        <div className="sticky">
          <SectionHead kicker="Privatsphäre" title="Deine Vorräte gehen nur dich etwas an.">
            Freshby hat keinen eigenen Server. Alles, was du erfasst, bleibt auf deinem Handy.{' '}
            <a href="/datenschutz/">Datenschutzerklärung lesen</a>
          </SectionHead>
        </div>
        <AnimatedContent className="checklist" stagger={0.1} distance={40} direction="horizontal">
          {points.map(([title, text, icon]) => (
            <Card scheme={scheme} key={title}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                {icon}
              </svg>
              <div>
                <strong>{title}</strong>
                <span>{text}</span>
              </div>
            </Card>
          ))}
        </AnimatedContent>
      </div>
    </section>
  );
}

/* ---------- Abschluss ---------- */

function Closing({ scheme }: Scheme) {
  return (
    <section className="cta">
      <div className="wrap">
        <AnimatedContent className="cta-box" distance={50} scale={0.97}>
          <img src="/assets/freshby-icon.svg" alt="" width="76" height="76" />
          <h2>
            Freshby{' '}
            <GradientText colors={GRADIENT} animationSpeed={6}>kommt bald.</GradientText>
          </h2>
          <p>Die App ist gerade in der Testphase. Sobald sie in den Stores steht, findest du die Links hier. Fragen oder Ideen? Schreib mir.</p>
          <StarBorder
            as="a"
            href={`mailto:${CONTACT}`}
            theme={scheme}
            color={scheme === 'dark' ? BRAND.greenLight : BRAND.green}
            radius={999}
            backgroundColor="var(--accent)"
            textColor="var(--accent-text)"
            borderColor="transparent"
            style={{ fontWeight: 700 }}
          >
            {CONTACT}
          </StarBorder>
        </AnimatedContent>
      </div>
    </section>
  );
}

function Check() {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 8.5l3 3 7-7" />
    </svg>
  );
}
