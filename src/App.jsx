import { useEffect, useMemo, useState } from 'react'
import { About } from './components/About'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { Gallery } from './components/Gallery'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Services } from './components/Services'
import { getFontStack, siteConfig } from './content/site'
import { useReducedMotion } from './hooks/useReducedMotion'
import { useScrollPosition } from './hooks/useScrollPosition'

function hexToRgb(hex) {
  const sanitized = hex.replace('#', '')
  const value = Number.parseInt(sanitized, 16)
  const red = (value >> 16) & 255
  const green = (value >> 8) & 255
  const blue = value & 255
  return `${red}, ${green}, ${blue}`
}

function getIsMobileViewport() {
  if (typeof window === 'undefined') {
    return false
  }

  return window.innerWidth < 900
}

function App() {
  const reducedMotion = useReducedMotion()
  const scrollY = useScrollPosition()
  const [isMobile, setIsMobile] = useState(getIsMobileViewport)

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(getIsMobileViewport())
    }

    handleResize()
    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  useEffect(() => {
    document.documentElement.lang = siteConfig.language.content
    document.title = siteConfig.company.name
  }, [])

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll('[data-reveal]'))

    if (reducedMotion) {
      sections.forEach((section) => section.classList.add('is-visible'))
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      {
        threshold: 0.18,
        rootMargin: '0px 0px -10% 0px',
      },
    )

    sections.forEach((section) => observer.observe(section))

    return () => {
      observer.disconnect()
    }
  }, [reducedMotion])

  const rootStyle = useMemo(() => {
    const accentRgb = hexToRgb(siteConfig.branding.accentColor)

    return {
      '--color-accent': siteConfig.branding.accentColor,
      '--color-accent-rgb': accentRgb,
      '--color-bg': siteConfig.branding.backgroundColor,
      '--color-text': siteConfig.branding.textColor,
      '--color-footer-bg': siteConfig.branding.footerBackground,
      '--color-footer-text': siteConfig.branding.footerTextColor,
      '--font-base': getFontStack(siteConfig.branding.fontFamily),
      '--radius-base': `${siteConfig.layout.borderRadiusPx}px`,
      '--header-height': `${siteConfig.layout.headerHeightPx}px`,
      '--section-padding-mobile': `${siteConfig.layout.sectionPaddingYMobilePx}px`,
      '--section-padding-desktop': `${siteConfig.layout.sectionPaddingYDesktopPx}px`,
      '--motion-duration': `${siteConfig.motion.durationMs}ms`,
    }
  }, [])

  const scrollToSection = (target) => {
    const element = document.getElementById(target)
    if (!element) {
      return
    }

    const offset = siteConfig.layout.headerHeightPx
    const top = element.getBoundingClientRect().top + window.scrollY - offset

    window.scrollTo({
      top,
      behavior: reducedMotion ? 'auto' : 'smooth',
    })
  }

  return (
    <div className="app" style={rootStyle}>
      <Header
        config={siteConfig}
        isMobile={isMobile}
        isScrolled={scrollY > 40}
        onNavigate={scrollToSection}
      />
      <main className="page">
        <Hero config={siteConfig} onNavigate={scrollToSection} />
        <About config={siteConfig} onNavigate={scrollToSection} />
        <Services config={siteConfig} />
        <Gallery config={siteConfig} reducedMotion={reducedMotion} />
        <Contact config={siteConfig} />
      </main>
      <Footer config={siteConfig} onNavigate={scrollToSection} />
    </div>
  )
}

export default App
