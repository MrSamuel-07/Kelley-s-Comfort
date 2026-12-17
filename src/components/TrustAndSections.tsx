import {
  ArrowRightIcon,
  BoltIcon,
  DropletIcon,
  FlameIcon,
  HomeIcon,
  MessageIcon,
  SnowflakeDetailedIcon,
  SunIcon,
  ThermometerIcon,
  WrenchIcon,
} from './Icons';

interface ServicesAndInfoProps {
  onSelectService: (service: string) => void;
}

const SERVICES = [
  {
    id: 'AC repair',
    title: 'AC repair',
    description:
      'Warm air, weak airflow, strange noises, or no cooling at all — diagnosed and repaired so your home cools properly again.',
    cta: 'Book AC repair',
    icon: <SnowflakeDetailedIcon />,
  },
  {
    id: 'Heating repair',
    title: 'Heating repair',
    description:
      'Furnace or heater not keeping up? We find the fault and get reliable, even warmth back through the house.',
    cta: 'Book heating repair',
    icon: <FlameIcon strokeWidth={2} />,
  },
  {
    id: 'Maintenance / tune-up',
    title: 'Maintenance & tune-ups',
    description:
      'Seasonal care that helps your system run efficiently and catches small issues before they become big repairs.',
    cta: 'Book a tune-up',
    icon: <WrenchIcon />,
  },
  {
    id: 'New system installation',
    title: 'New system installation',
    description:
      'When repair stops making sense, get honest guidance on a replacement sized right for your home and budget.',
    cta: 'Ask about installation',
    icon: <HomeIcon />,
  },
  {
    id: 'Indoor comfort',
    title: 'Indoor comfort',
    description:
      "Uneven temperatures, stuffy rooms, or air that just doesn't feel right — we look at the whole picture, not just the unit.",
    cta: 'Book a comfort check',
    icon: <DropletIcon />,
  },
  {
    id: 'Not sure — need advice',
    title: "Not sure what's wrong?",
    description:
      "That's fine — most people aren't. Describe the symptoms and we'll help you figure out the next step.",
    cta: 'Get advice',
    icon: <MessageIcon />,
  },
];

export function TrustStrip() {
  return (
    <div className="trust">
      <div>
        <b>
          4.9{' '}
          <span className="stars" aria-hidden="true">
            ★★★★★
          </span>
        </b>
        <span>55 Google reviews</span>
      </div>
      <div>
        <b>Fresno, CA</b>
        <span>Serving the Central Valley</span>
      </div>
      <div>
        <b>@kelleyscomfort</b>
        <span>Follow the team on social</span>
      </div>
      <div>
        <b>
          <a href="tel:+15594796727">559-479-6727</a>
        </b>
        <span>Call or text to book</span>
      </div>
    </div>
  );
}

export function ProblemSection() {
  return (
    <section className="site-section" aria-labelledby="problem-h">
      <div className="sec-head">
        <span className="eyebrow">Sound familiar?</span>
        <h2 id="problem-h" className="sec-title">
          When home doesn&apos;t <em>feel like home</em>
        </h2>
        <p>
          Comfort problems rarely fix themselves — they just get more expensive. If any of these
          sound like your house, it&apos;s time to call Kelley&apos;s.
        </p>
      </div>
      <div className="problems">
        <article className="problem">
          <span className="ic">
            <SunIcon />
          </span>
          <h3>The AC can&apos;t keep up</h3>
          <p>
            Running all afternoon and the house still feels warm? Weak airflow, warm vents, or a
            system that never quite catches up.
          </p>
        </article>
        <article className="problem">
          <span className="ic">
            <ThermometerIcon />
          </span>
          <h3>Cold rooms, colder mornings</h3>
          <p>
            One room freezing, another fine — or a heater that struggles to start when you need it
            most.
          </p>
        </article>
        <article className="problem">
          <span className="ic">
            <BoltIcon />
          </span>
          <h3>Bills climbing, comfort falling</h3>
          <p>
            Paying more every season for less comfort usually means your system is working harder
            than it should.
          </p>
        </article>
      </div>
    </section>
  );
}

export function ServicesSection({ onSelectService }: ServicesAndInfoProps) {
  return (
    <section id="services" className="site-section" aria-labelledby="services-h">
      <div className="sec-head">
        <span className="eyebrow">What we do</span>
        <h2 id="services-h" className="sec-title">
          Heating &amp; cooling, <em>start to finish</em>
        </h2>
        <p>
          Pick what you need below and we&apos;ll pre-fill your booking — or just call and describe
          what&apos;s happening. We&apos;ll take it from there.
        </p>
      </div>
      <div className="services">
        {SERVICES.map((svc) => (
          <article className="svc" key={svc.id}>
            <span className="ic">{svc.icon}</span>
            <h3>{svc.title}</h3>
            <p>{svc.description}</p>
            <button type="button" onClick={() => onSelectService(svc.id)}>
              {svc.cta}
              <ArrowRightIcon />
            </button>
          </article>
        ))}
      </div>
      <p className="note">
        Service list shown for this concept — final services to be confirmed with Kelley&apos;s
        Comfort before launch.
      </p>
    </section>
  );
}

export function StepsSection() {
  return (
    <section id="how" className="site-section" aria-labelledby="how-h">
      <div className="sec-head">
        <span className="eyebrow">How it works</span>
        <h2 id="how-h" className="sec-title">
          Comfortable again in <em>three easy steps</em>
        </h2>
      </div>
      <div className="steps">
        <article className="step">
          <span className="num">1</span>
          <h3>Call or text</h3>
          <p>
            Reach Kelley&apos;s Comfort at <a href="tel:+15594796727">559-479-6727</a> — or use the
            booking form below and we&apos;ll prepare the text for you.
          </p>
        </article>
        <article className="step">
          <span className="num">2</span>
          <h3>Tell us what&apos;s happening</h3>
          <p>
            Warm air? Cold rooms? A system that won&apos;t start? A few details help the team arrive
            prepared.
          </p>
        </article>
        <article className="step">
          <span className="num">3</span>
          <h3>Get comfortable again</h3>
          <p>
            The team gets your heating or cooling sorted, and your home goes back to feeling like
            home.
          </p>
        </article>
      </div>
    </section>
  );
}

export function ProofSection() {
  return (
    <section id="reviews" className="site-section" aria-labelledby="reviews-h">
      <div className="proof">
        <div className="proof-score">
          <div className="big">4.9</div>
          <div className="stars" aria-hidden="true">
            ★★★★★
          </div>
          <span>55 Google reviews</span>
        </div>
        <div>
          <span className="eyebrow">Rated by your neighbors</span>
          <h2 id="reviews-h" className="sec-title">
            Fresno homeowners rate Kelley&apos;s <em>4.9 out of 5</em>
          </h2>
          <p>
            That rating comes from 55 Google reviews from customers across Fresno and the Central
            Valley. See the team&apos;s latest work and updates on social.
          </p>
          <p className="handle">@kelleyscomfort</p>
        </div>
      </div>
    </section>
  );
}
