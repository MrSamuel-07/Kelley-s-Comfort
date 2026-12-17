import { PhoneIcon } from './Icons';

export function Header() {
  return (
    <>
      <div className="concept">
        Concept demo for Kelley&apos;s Comfort{' '}
        <span>— photos, license number &amp; final details to be confirmed before launch.</span>
      </div>

      <header className="site-header">
        <div className="wrap nav">
          <a
            className="logo"
            href="#top"
            aria-label="Kelley's Comfort Heating and Cooling — home"
          >
            <span className="mark" aria-hidden="true">
              K
            </span>
            <span>
              <b>Kelley&apos;s Comfort</b>
              <small>Heating &amp; Cooling Inc</small>
            </span>
          </a>

          <nav aria-label="Main">
            <a href="#services">Services</a>
            <a href="#how">How it works</a>
            <a href="#reviews">Reviews</a>
            <a href="#faq">FAQ</a>
          </nav>

          <a className="btn btn-amber" href="tel:+15594796727">
            <PhoneIcon />
            559-479-6727
          </a>
        </div>
      </header>
    </>
  );
}
