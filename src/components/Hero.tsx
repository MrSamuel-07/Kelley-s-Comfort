import { useState } from 'react';
import {
  ArrowRightIcon,
  CheckIcon,
  FlameIcon,
  MessageIcon,
  SnowflakeDetailedIcon,
  SnowflakeSimpleIcon,
} from './Icons';
import { copyToClipboard } from '../utils/clipboard';

type ClimateMode = 'cool' | 'heat';

function getTempNote(mode: ClimateMode, temp: number): string {
  if (mode === 'cool') {
    if (temp <= 66) return 'Crisp & cool';
    if (temp <= 72) return 'Just right';
    if (temp <= 76) return 'Gentle breeze';
    return 'Barely cooling';
  }
  if (temp <= 66) return 'Light warmth';
  if (temp <= 72) return 'Just right';
  if (temp <= 76) return 'Cozy & warm';
  return 'Toasty';
}

export function Hero() {
  const [mode, setMode] = useState<ClimateMode>('cool');
  const [temp, setTemp] = useState<number>(72);
  const [copiedPhone, setCopiedPhone] = useState<boolean>(false);

  const handleCopyPhone = async () => {
    const ok = await copyToClipboard('559-479-6727');
    if (ok) {
      setCopiedPhone(true);
      window.setTimeout(() => setCopiedPhone(false), 1800);
    }
  };

  return (
    <div className="hero">
      <div className="wrap hero-grid">
        <div>
          <div className="title-row">
            <span className="eyebrow">Fresno &amp; the Central Valley</span>
            <span className="rating">
              <span className="stars" aria-hidden="true">
                ★★★★★
              </span>{' '}
              4.9 <span>· 55 Google reviews</span>
            </span>
          </div>

          <h1>
            Too hot. Too cold. <em>Just right</em> — <span className="u">handled like family.</span>
          </h1>

          <p className="lead">
            Kelley&apos;s Comfort Heating &amp; Cooling Inc keeps Fresno and Central Valley homes
            comfortable in every season. One call or text, and a local team that treats your home
            like their own.
          </p>

          <div className="hero-ctas">
            <a className="btn btn-forest" href="#book">
              Book service
              <ArrowRightIcon />
            </a>
            <a className="btn btn-ghost" href="sms:+15594796727">
              <MessageIcon />
              Text us
            </a>
          </div>

          <div className="phone-row">
            <span>Call or text</span>
            <a href="tel:+15594796727">559-479-6727</a>
            <button
              className="copy-btn"
              type="button"
              onClick={handleCopyPhone}
            >
              {copiedPhone ? 'Copied ✓' : 'Copy number'}
            </button>
          </div>

          <ul className="hero-points">
            <li>
              <CheckIcon />
              Heating &amp; cooling
            </li>
            <li>
              <CheckIcon />
              Local to Fresno
            </li>
            <li>
              <CheckIcon />
              @kelleyscomfort
            </li>
          </ul>
        </div>

        <div>
          <div
            className="split"
            id="splitCard"
            data-mode={mode}
            aria-label="Interactive heating and cooling preview"
          >
            <div className="split-half cool">
              <span className="tag">Cooling</span>
              <h3>Cool, calm air</h3>
              <p>For long Central Valley summers.</p>
              <span className="big-icon" aria-hidden="true">
                <SnowflakeDetailedIcon />
              </span>
            </div>

            <div className="split-half warm">
              <span className="tag">Heating</span>
              <h3>Warm, easy mornings</h3>
              <p>For chilly nights and cold snaps.</p>
              <span className="big-icon" aria-hidden="true">
                <FlameIcon strokeWidth={2} />
              </span>
            </div>

            <div className="dial" aria-live="polite">
              <span className="mode-label">{mode === 'cool' ? 'Cooling to' : 'Heating to'}</span>
              <span className="temp">
                <span>{temp}</span>
                <sup>°F</sup>
              </span>
              <small>{getTempNote(mode, temp)}</small>
            </div>

            <div className="mode-toggle" role="group" aria-label="Choose heating or cooling">
              <button
                type="button"
                aria-pressed={mode === 'cool'}
                onClick={() => setMode('cool')}
              >
                <SnowflakeSimpleIcon />
                Cool
              </button>
              <button
                type="button"
                aria-pressed={mode === 'heat'}
                onClick={() => setMode('heat')}
              >
                <FlameIcon strokeWidth={2.2} />
                Heat
              </button>
            </div>
          </div>

          <div className="temp-control">
            <label htmlFor="tempRange">
              Your comfort zone{' '}
              <output htmlFor="tempRange">{temp}°F</output>
            </label>
            <input
              type="range"
              id="tempRange"
              min={62}
              max={82}
              step={1}
              value={temp}
              onChange={(e) => setTemp(Number(e.target.value))}
              aria-describedby="tempHint"
            />
            <p id="tempHint">
              Slide to your perfect temperature — then let Kelley&apos;s keep it there.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
