import { FormEvent, useRef, useState } from 'react';
import { ArrowRightIcon, PinIcon } from './Icons';
import { copyToClipboard } from '../utils/clipboard';

interface BookingSectionProps {
  selectedService: string;
  onSelectService: (service: string) => void;
}

const SERVICE_OPTIONS = [
  { value: 'AC repair', label: 'AC repair' },
  { value: 'Heating repair', label: 'Heating repair' },
  { value: 'Maintenance / tune-up', label: 'Maintenance / tune-up' },
  { value: 'New system installation', label: 'New installation' },
  { value: 'Indoor comfort', label: 'Indoor comfort' },
  { value: 'Not sure — need advice', label: 'Not sure' },
];

interface FormErrors {
  service: boolean;
  name: boolean;
  phone: boolean;
  area: boolean;
  consent: boolean;
}

export function BookingSection({ selectedService, onSelectService }: BookingSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [area, setArea] = useState('');
  const [details, setDetails] = useState('');
  const [consent, setConsent] = useState(false);

  const [errors, setErrors] = useState<FormErrors>({
    service: false,
    name: false,
    phone: false,
    area: false,
    consent: false,
  });

  const [preparedMsg, setPreparedMsg] = useState<string>('');
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [copiedMsg, setCopiedMsg] = useState(false);

  const serviceFieldRef = useRef<HTMLDivElement>(null);
  const nameFieldRef = useRef<HTMLDivElement>(null);
  const phoneFieldRef = useRef<HTMLDivElement>(null);
  const areaFieldRef = useRef<HTMLDivElement>(null);
  const consentFieldRef = useRef<HTMLDivElement>(null);
  const preparedBoxRef = useRef<HTMLDivElement>(null);

  const handleCopyPhone = async () => {
    const ok = await copyToClipboard('559-479-6727');
    if (ok) {
      setCopiedPhone(true);
      window.setTimeout(() => setCopiedPhone(false), 1800);
    }
  };

  const handleCopyMessage = async () => {
    if (!preparedMsg) return;
    const ok = await copyToClipboard(preparedMsg);
    if (ok) {
      setCopiedMsg(true);
      window.setTimeout(() => setCopiedMsg(false), 1800);
    }
  };

  const handleChipClick = (value: string) => {
    onSelectService(value);
    setErrors((prev) => ({ ...prev, service: false }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const trimmedArea = area.trim();
    const trimmedDetails = details.trim();
    const digits = trimmedPhone.replace(/\D/g, '');

    const nextErrors: FormErrors = {
      service: !selectedService,
      name: trimmedName.length < 2,
      phone: digits.length < 10,
      area: trimmedArea.length < 2,
      consent: !consent,
    };

    setErrors(nextErrors);

    const firstInvalidRef = nextErrors.service
      ? serviceFieldRef
      : nextErrors.name
        ? nameFieldRef
        : nextErrors.phone
          ? phoneFieldRef
          : nextErrors.area
            ? areaFieldRef
            : nextErrors.consent
              ? consentFieldRef
              : null;

    if (firstInvalidRef?.current) {
      firstInvalidRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    const lines = [
      "Hi Kelley's Comfort! I'd like to book service.",
      `Service: ${selectedService}`,
      `Name: ${trimmedName}`,
      `Phone: ${trimmedPhone}`,
      `Area: ${trimmedArea}`,
    ];
    if (trimmedDetails) {
      lines.push(`Details: ${trimmedDetails}`);
    }
    const msg = lines.join('\n');
    setPreparedMsg(msg);

    window.setTimeout(() => {
      preparedBoxRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 30);
  };

  const smsHref = preparedMsg
    ? `sms:+15594796727?&body=${encodeURIComponent(preparedMsg)}`
    : 'sms:+15594796727';

  return (
    <section id="book" className="site-section" aria-labelledby="book-h">
      <div className="book-grid">
        <div>
          <span className="eyebrow">Book service</span>
          <h2 id="book-h" className="sec-title">
            Tell us what&apos;s <em>going on</em>
          </h2>
          <p className="lead book-lead">
            Fill this in and we&apos;ll prepare a ready-to-send text to Kelley&apos;s Comfort. You
            review it, tap send, and you&apos;re booked in — no account, no fuss.
          </p>

          <div className="area-chips" aria-label="Service area">
            <span className="chip static">
              <PinIcon />
              Fresno, CA
            </span>
            <span className="chip static">
              <PinIcon />
              Central Valley
            </span>
          </div>

          <p className="note">
            Serving Fresno and the Central Valley. Not sure if you&apos;re in the area? Text{' '}
            <a href="sms:+15594796727" className="note-sms">
              559-479-6727
            </a>{' '}
            and ask.
          </p>

          <div className="phone-row">
            <span>Prefer to talk?</span>
            <a href="tel:+15594796727">559-479-6727</a>
            <button className="copy-btn" type="button" onClick={handleCopyPhone}>
              {copiedPhone ? 'Copied ✓' : 'Copy number'}
            </button>
          </div>
        </div>

        <form className="book-form" onSubmit={handleSubmit} noValidate>
          <h3>Request service</h3>
          <p className="sub">
            Takes about 30 seconds. Your details go into a text you send yourself.
          </p>

          <div
            ref={serviceFieldRef}
            className={`field ${errors.service && !selectedService ? 'invalid' : ''}`}
            id="f-service"
          >
            <label id="serviceLabel">What do you need?</label>
            <div className="svc-chips" role="group" aria-labelledby="serviceLabel" id="svcChips">
              {SERVICE_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  className="chip"
                  aria-pressed={selectedService === opt.value}
                  onClick={() => handleChipClick(opt.value)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            <p className="err" role="alert">
              Please pick a service so the team knows what to prepare for.
            </p>
          </div>

          <div ref={nameFieldRef} className={`field ${errors.name ? 'invalid' : ''}`} id="f-name">
            <label htmlFor="name">Your name</label>
            <input
              type="text"
              id="name"
              name="name"
              autoComplete="name"
              placeholder="e.g. Maria Garcia"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errors.name) setErrors((prev) => ({ ...prev, name: false }));
              }}
            />
            <p className="err" role="alert">
              Please add your name.
            </p>
          </div>

          <div ref={phoneFieldRef} className={`field ${errors.phone ? 'invalid' : ''}`} id="f-phone">
            <label htmlFor="phone">Mobile number</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              autoComplete="tel"
              inputMode="tel"
              placeholder="e.g. 559-555-0123"
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                if (errors.phone) setErrors((prev) => ({ ...prev, phone: false }));
              }}
            />
            <p className="err" role="alert">
              Please add a valid phone number (at least 10 digits).
            </p>
          </div>

          <div ref={areaFieldRef} className={`field ${errors.area ? 'invalid' : ''}`} id="f-area">
            <label htmlFor="area">Neighborhood / area</label>
            <input
              type="text"
              id="area"
              name="area"
              placeholder="e.g. Fresno — near Fig Garden"
              value={area}
              onChange={(e) => {
                setArea(e.target.value);
                if (errors.area) setErrors((prev) => ({ ...prev, area: false }));
              }}
            />
            <p className="err" role="alert">
              Please add your area so we can confirm coverage.
            </p>
          </div>

          <div className="field">
            <label htmlFor="details">
              What&apos;s happening? <span className="optional-tag">(optional)</span>
            </label>
            <textarea
              id="details"
              name="details"
              placeholder="e.g. AC blowing warm air since yesterday, upstairs is the worst…"
              value={details}
              onChange={(e) => setDetails(e.target.value)}
            />
          </div>

          <div
            ref={consentFieldRef}
            className={`field ${errors.consent ? 'invalid' : ''}`}
            id="f-consent"
          >
            <label className="consent" htmlFor="consent">
              <input
                type="checkbox"
                id="consent"
                checked={consent}
                onChange={(e) => {
                  setConsent(e.target.checked);
                  if (errors.consent) setErrors((prev) => ({ ...prev, consent: false }));
                }}
              />
              <span>
                I agree to be contacted by Kelley&apos;s Comfort Heating &amp; Cooling Inc by call or
                text about my request at the number above. Message &amp; data rates may apply. Reply
                STOP to opt out.
              </span>
            </label>
            <p className="err" role="alert">
              Please tick the consent box so we can text you back.
            </p>
          </div>

          <button className="btn btn-amber submit-btn" type="submit">
            Prepare my text
            <ArrowRightIcon />
          </button>

          <div
            ref={preparedBoxRef}
            className={`prepared ${preparedMsg ? 'show' : ''}`}
            id="prepared"
            aria-live="polite"
          >
            <b>Your text is ready.</b> Review it, then open your messaging app to send it to
            559-479-6727.
            <pre>{preparedMsg}</pre>
            <div className="row">
              <a className="btn btn-forest" href={smsHref}>
                Open text app
              </a>
              <button className="btn btn-ghost" type="button" onClick={handleCopyMessage}>
                {copiedMsg ? 'Copied ✓' : 'Copy message'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
