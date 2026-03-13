import { useEffect, useState } from 'react'

function HeaderLogo({ src }) {
  const [status, setStatus] = useState(src ? 'loading' : 'error')

  if (!src || status === 'error') {
    return null
  }

  return (
    <div className="site-header__logoWrap" data-loaded={status === 'loaded'}>
      <img
        alt=""
        aria-hidden="true"
        className="site-header__logo"
        src={src}
        onError={() => setStatus('error')}
        onLoad={() => setStatus('loaded')}
      />
    </div>
  )
}

export function Header({ config, isScrolled, isMobile, onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const mobileMenuOpen = isMobile && menuOpen

  useEffect(() => {
    if (!mobileMenuOpen) {
      return undefined
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [mobileMenuOpen])

  const navigateTo = (target) => {
    setMenuOpen(false)
    onNavigate(target)
  }

  return (
    <header
      className={`site-header${isScrolled ? ' site-header--scrolled' : ''}`}
    >
      <div className="site-header__inner section-shell section-shell--header">
        <a
          aria-label={config.company.name}
          className="site-header__brand"
          href="#hero"
          onClick={(event) => {
            event.preventDefault()
            navigateTo('hero')
          }}
        >
          <HeaderLogo src={config.branding.logoPath} />
        </a>

        {!isMobile ? (
          <nav aria-label="Huvudnavigation" className="site-header__nav">
            {config.navigation.map((item) => (
              <a
                key={item.target}
                className="site-header__link"
                href={`#${item.target}`}
                onClick={(event) => {
                  event.preventDefault()
                  navigateTo(item.target)
                }}
              >
                {item.label}
              </a>
            ))}
          </nav>
        ) : (
          <button
            aria-controls="mobile-navigation"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Stäng meny' : 'Öppna meny'}
            className="site-header__toggle"
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
            <span />
          </button>
        )}
      </div>

      {mobileMenuOpen ? (
        <nav
          aria-label="Mobilnavigation"
          className="site-header__mobileNav"
          id="mobile-navigation"
        >
          <div className="section-shell section-shell--header site-header__mobileNavInner">
            {config.navigation.map((item) => (
              <a
                key={item.target}
                className="site-header__mobileLink"
                href={`#${item.target}`}
                onClick={(event) => {
                  event.preventDefault()
                  navigateTo(item.target)
                }}
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      ) : null}
    </header>
  )
}
