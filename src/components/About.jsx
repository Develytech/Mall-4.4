import { useState } from 'react'

function AboutImage({ image }) {
  const [status, setStatus] = useState(image.src ? 'loading' : 'error')

  if (!image.src || status === 'error') {
    return null
  }

  return (
    <div className="about__imageWrap" data-loaded={status === 'loaded'}>
      <img
        alt={image.alt}
        className="about__image"
        src={image.src}
        onError={() => setStatus('error')}
        onLoad={() => setStatus('loaded')}
      />
      <div className="about__overlay">
        <span>{image.overlay.label}</span>
        <strong>{image.overlay.text}</strong>
      </div>
    </div>
  )
}

export function About({ config, onNavigate }) {
  return (
    <section className="about section-reveal" data-reveal id="about">
      <div className="section-shell">
        <div className="about__grid">
          <div className="about__content">
            <p className="section-eyebrow">{config.about.eyebrow}</p>
            <h2>{config.about.headline}</h2>
            <div className="about__paragraphs">
              {config.about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <ul className="about__bullets">
              {config.about.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
            <button
              className="button button--secondary"
              type="button"
              onClick={() => onNavigate(config.about.cta.target)}
            >
              {config.about.cta.label}
            </button>
          </div>

          <div className="about__media">
            <AboutImage image={config.about.image} />
          </div>
        </div>
      </div>
    </section>
  )
}
