import { useEffect, useRef, useState } from 'react';
import { CalendarCheckIcon, MessageIcon, PhoneIcon, PlusIcon } from './Icons';

type ModalType = 'privacy' | 'terms' | null;

export function FaqSection() {
  return (
    <section id="faq" className="site-section" aria-labelledby="faq-h">
      <div className="sec-head">
        <span className="eyebrow">Questions</span>
        <h2 id="faq-h" className="sec-title">
          Before you <em>call</em>
        </h2>
      </div>
      <div className="faq">
        <details>
          <summary>
            Which areas do you serve?
            <span className="plus">
              <PlusIcon />
            </span>
          </summary>
          <div className="a">
            Kelley&apos;s Comfort is based in Fresno and serves homes across the Central Valley. If
            you&apos;re not sure whether your neighborhood is covered, text{' '}
            <a href="sms:+15594796727">559-479-6727</a> and ask — it takes a minute.
          </div>
        </details>

        <details>
          <summary>
            How do I book service?
            <span className="plus">
              <PlusIcon />
            </span>
          </summary>
          <div className="a">
            Call or text <a href="tel:+15594796727">559-479-6727</a>, or use the{' '}
            <a href="#book">booking form above</a> — it prepares a ready-to-send text with your
            details so nothing gets missed.
          </div>
        </details>

        <details>
          <summary>
            What should I tell you when I book?
            <span className="plus">
              <PlusIcon />
            </span>
          </summary>
          <div className="a">
            Your name, your area, and what the system is doing (or not doing): warm air, cold
            rooms, odd noises, won&apos;t start. The more specific, the better prepared the team
            arrives.
          </div>
        </details>

        <details>
          <summary>
            Do you handle both heating and cooling?
            <span className="plus">
              <PlusIcon />
            </span>
          </summary>
          <div className="a">
            Yes — Kelley&apos;s Comfort Heating &amp; Cooling Inc covers both sides of home comfort,
            from summer AC problems to winter heating issues.
          </div>
        </details>

        <details>
          <summary>
            Where can I see reviews and recent work?
            <span className="plus">
              <PlusIcon />
            </span>
          </summary>
          <div className="a">
            Kelley&apos;s Comfort is rated 4.9 out of 5 from 55 Google reviews. You can also follow
            the team at <strong>@kelleyscomfort</strong> for updates and recent jobs.
          </div>
        </details>
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <div className="final">
      <h2>
        Ready to feel <em>comfortable</em> again?
      </h2>
      <p>
        Call or text Kelley&apos;s Comfort today — Fresno and Central Valley homes, handled like
        family.
      </p>
      <div className="row">
        <a className="btn btn-amber" href="tel:+15594796727">
          <PhoneIcon />
          Call 559-479-6727
        </a>
        <a className="btn btn-ghost" href="#book">
          Book online
        </a>
      </div>
    </div>
  );
}

export function FooterAndDock() {
  const [activeModal, setActiveModal] = useState<ModalType>(null);
  const privacyDialogRef = useRef<HTMLDialogElement>(null);
  const termsDialogRef = useRef<HTMLDialogElement>(null);
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    const privacyDialog = privacyDialogRef.current;
    const termsDialog = termsDialogRef.current;

    if (activeModal === 'privacy' && privacyDialog && !privacyDialog.open) {
      privacyDialog.showModal();
    } else if (activeModal !== 'privacy' && privacyDialog?.open) {
      privacyDialog.close();
    }

    if (activeModal === 'terms' && termsDialog && !termsDialog.open) {
      termsDialog.showModal();
    } else if (activeModal !== 'terms' && termsDialog?.open) {
      termsDialog.close();
    }
  }, [activeModal]);

  const handleBackdropClick = (
    e: React.MouseEvent<HTMLDialogElement>,
    dialogEl: HTMLDialogElement | null
  ) => {
    if (!dialogEl) return;
    const r = dialogEl.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) {
      setActiveModal(null);
    }
  };

  return (
    <>
      <footer className="site-footer">
        <div className="wrap">
          <div className="foot">
            <div>
              <b>Kelley&apos;s Comfort</b>
              <p className="small">
                Kelley&apos;s Comfort Heating &amp; Cooling Inc
                <br />
                Fresno &amp; the Central Valley, CA
                <br />
                <a href="tel:+15594796727">559-479-6727</a> · @kelleyscomfort
              </p>
              <p className="small">
                CA license #: <em>to be confirmed</em>
              </p>
            </div>
            <nav aria-label="Footer">
              <a href="#services">Services</a>
              <a href="#how">How it works</a>
              <a href="#reviews">Reviews</a>
              <a href="#book">Book service</a>
              <a href="#faq">FAQ</a>
            </nav>
          </div>

          <div className="foot-base">
            <span>
              © {currentYear} Kelley&apos;s Comfort Heating &amp; Cooling Inc. Concept demo —
              details to confirm before launch.
            </span>
            <span>
              <button type="button" onClick={() => setActiveModal('privacy')}>
                Privacy
              </button>{' '}
              ·{' '}
              <button type="button" onClick={() => setActiveModal('terms')}>
                Terms
              </button>
            </span>
          </div>
        </div>
      </footer>

      <nav className="dock" aria-label="Quick actions">
        <a href="tel:+15594796727" aria-label="Call Kelley's Comfort at 559-479-6727">
          <PhoneIcon />
        </a>
        <a href="sms:+15594796727" aria-label="Text Kelley's Comfort">
          <MessageIcon />
        </a>
        <a className="book" href="#book" aria-label="Book service">
          <CalendarCheckIcon />
        </a>
      </nav>

      <dialog
        ref={privacyDialogRef}
        className="info-dialog"
        aria-labelledby="privacy-h"
        onClose={() => setActiveModal(null)}
        onClick={(e) => handleBackdropClick(e, privacyDialogRef.current)}
      >
        <div className="modal-body">
          <h3 id="privacy-h">Privacy</h3>
          <p>
            This concept page does not collect or store your information. The booking form simply
            prepares a text message on your own device, which you choose to send to Kelley&apos;s
            Comfort at 559-479-6727. A full privacy policy will be published here before launch.
          </p>
          <button
            className="btn btn-forest"
            type="button"
            onClick={() => setActiveModal(null)}
          >
            Close
          </button>
        </div>
      </dialog>

      <dialog
        ref={termsDialogRef}
        className="info-dialog"
        aria-labelledby="terms-h"
        onClose={() => setActiveModal(null)}
        onClick={(e) => handleBackdropClick(e, termsDialogRef.current)}
      >
        <div className="modal-body">
          <h3 id="terms-h">Terms</h3>
          <p>
            This is a concept demo for Kelley&apos;s Comfort Heating &amp; Cooling Inc. Service
            details, licensing information, and terms will be confirmed and published here before
            launch. To discuss service, call or text 559-479-6727.
          </p>
          <button
            className="btn btn-forest"
            type="button"
            onClick={() => setActiveModal(null)}
          >
            Close
          </button>
        </div>
      </dialog>
    </>
  );
}
