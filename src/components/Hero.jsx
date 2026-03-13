import { useState } from 'react'

function HeroMedia({ src }) {
  const [status, setStatus] = useState(src ? 'loading' : 'error')

  if (!src || status === 'error') {
    return null
  }

  return (
    <div className="hero__media" data-loaded={status === 'loaded'}>
      <img
        alt=""
        aria-hidden="true"
        className="hero__mediaImage"
        src={src}
        onError={() => setStatus('error')}
        onLoad={() => setStatus('loaded')}
      />
    </div>
  )
}

export function Hero({ config, onNavigate }) {
  return (
    <section className="hero section-reveal" data-reveal id="hero">
      <HeroMedia src={config.hero.imagePath} />
      <div className="hero__overlay" />
      <div className="section-shell section-shell--hero hero__content">
        <div className="hero__copy">
          <p className="hero__badge">{config.hero.badge}</p>
          <h1>{config.hero.headline}</h1>
          <p className="hero__subtext">{config.hero.subtext}</p>
          <div className="hero__description">
            {config.hero.description.map((item) => (
              <p key={item}>{item}</p>
            ))}
          </div>
          <button
            className="button button--primary"
            type="button"
            onClick={() => onNavigate(config.hero.secondaryAction.target)}
          >
            {config.hero.secondaryAction.label}
          </button>
        </div>
      </div>
    </section>
  )
}
