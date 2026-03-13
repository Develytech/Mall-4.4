import { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { galleryImages } from '../content/gallery'

function GalleryImage({ image, onAssetError }) {
  const [status, setStatus] = useState(image.src ? 'loading' : 'error')

  if (!image.src || status === 'error') {
    return null
  }

  return (
    <div className="gallery__imageWrap" data-loaded={status === 'loaded'}>
      <img
        alt={image.alt}
        className="gallery__image"
        src={image.src}
        onError={() => {
          setStatus('error')
          onAssetError()
        }}
        onLoad={() => setStatus('loaded')}
      />
    </div>
  )
}

function GalleryFullscreenImage({ image, onAssetError }) {
  const [status, setStatus] = useState(image.src ? 'loading' : 'error')

  if (!image.src || status === 'error') {
    return null
  }

  return (
    <div
      className="gallery__fullscreenImageWrap"
      data-loaded={status === 'loaded'}
    >
      <img
        alt={image.alt}
        className="gallery__fullscreenImage"
        src={image.src}
        onError={() => {
          setStatus('error')
          onAssetError()
        }}
        onLoad={() => setStatus('loaded')}
      />
    </div>
  )
}

function getIsMobileViewport() {
  if (typeof window === 'undefined') {
    return false
  }

  return window.innerWidth < 900
}

export function Gallery({ config, reducedMotion }) {
  const railRef = useRef(null)
  const scrollLockRef = useRef({
    scrollY: 0,
    applied: false,
    styles: {},
  })
  const touchStateRef = useRef({ startX: 0, deltaX: 0 })
  const [isMobile, setIsMobile] = useState(getIsMobileViewport)
  const [fullscreenIndex, setFullscreenIndex] = useState(null)
  const [failedImages, setFailedImages] = useState([])

  useEffect(() => {
    const handleResize = () => {
      const mobile = getIsMobileViewport()
      setIsMobile(mobile)
      if (!mobile) {
        setFullscreenIndex(null)
      }
    }

    handleResize()
    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  useEffect(() => {
    if (fullscreenIndex === null) {
      if (scrollLockRef.current.applied) {
        const { scrollY, styles } = scrollLockRef.current
        document.body.style.position = styles.position || ''
        document.body.style.top = styles.top || ''
        document.body.style.left = styles.left || ''
        document.body.style.right = styles.right || ''
        document.body.style.width = styles.width || ''
        document.body.style.overflow = styles.overflow || ''
        window.scrollTo(0, scrollY)
        scrollLockRef.current.applied = false
      }

      return undefined
    }

    if (!scrollLockRef.current.applied) {
      const scrollY = window.scrollY
      scrollLockRef.current = {
        scrollY,
        applied: true,
        styles: {
          position: document.body.style.position,
          top: document.body.style.top,
          left: document.body.style.left,
          right: document.body.style.right,
          width: document.body.style.width,
          overflow: document.body.style.overflow,
        },
      }

      document.body.style.position = 'fixed'
      document.body.style.top = `-${scrollY}px`
      document.body.style.left = '0'
      document.body.style.right = '0'
      document.body.style.width = '100%'
      document.body.style.overflow = 'hidden'
    }

    return () => {
      if (!scrollLockRef.current.applied) {
        return
      }

      const { scrollY, styles } = scrollLockRef.current
      document.body.style.position = styles.position || ''
      document.body.style.top = styles.top || ''
      document.body.style.left = styles.left || ''
      document.body.style.right = styles.right || ''
      document.body.style.width = styles.width || ''
      document.body.style.overflow = styles.overflow || ''
      window.scrollTo(0, scrollY)
      scrollLockRef.current.applied = false
    }
  }, [fullscreenIndex])

  const galleryVars = useMemo(
    () => ({
      '--g-gap': `${config.gallery.behavior.gapPx}px`,
      '--g-edge': `${config.gallery.behavior.edgePaddingPx}px`,
      '--g-cols': config.gallery.behavior.desktopColumns,
    }),
    [config],
  )

  const visibleImages = useMemo(
    () =>
      galleryImages.filter((image) => !failedImages.includes(image.src)),
    [failedImages],
  )
  const activeFullscreenImage =
    fullscreenIndex !== null ? visibleImages[fullscreenIndex] : null

  const scrollByOneCard = (direction) => {
    const rail = railRef.current
    if (!rail) {
      return
    }

    const firstCard = rail.querySelector('.gallery__card')
    if (!firstCard) {
      return
    }

    const styles = window.getComputedStyle(rail)
    const gap = Number.parseFloat(styles.columnGap || styles.gap || '0')
    const step = firstCard.getBoundingClientRect().width + gap

    rail.scrollBy({
      left: direction * step,
      behavior: reducedMotion ? 'auto' : 'smooth',
    })
  }

  const goToFullscreenIndex = (nextIndex) => {
    if (nextIndex < 0 || nextIndex >= visibleImages.length) {
      return
    }

    setFullscreenIndex(nextIndex)
  }

  const fullscreenViewer =
    isMobile && fullscreenIndex !== null && activeFullscreenImage
      ? createPortal(
          <div
            aria-label="Fullscreen bildvisare"
            className="gallery__fullscreen"
            role="dialog"
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                setFullscreenIndex(null)
              }
            }}
          >
            <button
              aria-label="Stäng bildvisare"
              className="gallery__fullscreenClose"
              type="button"
              onClick={() => setFullscreenIndex(null)}
            >
              ✕
            </button>
            <div className="gallery__fullscreenIndex">
              {fullscreenIndex + 1} / {visibleImages.length}
            </div>
            <div
              className="gallery__fullscreenStage"
              onTouchEnd={() => {
                const delta = touchStateRef.current.deltaX
                if (delta <= -40) {
                  goToFullscreenIndex(fullscreenIndex + 1)
                }
                if (delta >= 40) {
                  goToFullscreenIndex(fullscreenIndex - 1)
                }
                touchStateRef.current.deltaX = 0
              }}
              onTouchMove={(event) => {
                touchStateRef.current.deltaX =
                  event.changedTouches[0].clientX -
                  touchStateRef.current.startX
              }}
              onTouchStart={(event) => {
                touchStateRef.current.startX = event.changedTouches[0].clientX
              }}
            >
              <button
                aria-label="Föregående bild"
                className="gallery__fullscreenNav gallery__fullscreenNav--left"
                type="button"
                onClick={() => goToFullscreenIndex(fullscreenIndex - 1)}
              >
                <svg aria-hidden="true" viewBox="0 0 24 24">
                  <path d="M8.5 5.5l7 6.5-7 6.5" />
                </svg>
              </button>
              <div className="gallery__fullscreenSlide is-active">
                <GalleryFullscreenImage
                  image={activeFullscreenImage}
                  onAssetError={() => {
                    setFailedImages((current) =>
                      current.includes(activeFullscreenImage.src)
                        ? current
                        : [...current, activeFullscreenImage.src],
                    )
                    setFullscreenIndex(null)
                  }}
                />
              </div>
              <button
                aria-label="Nästa bild"
                className="gallery__fullscreenNav gallery__fullscreenNav--right"
                type="button"
                onClick={() => goToFullscreenIndex(fullscreenIndex + 1)}
              >
                <svg aria-hidden="true" viewBox="0 0 24 24">
                  <path d="M8.5 5.5l7 6.5-7 6.5" />
                </svg>
              </button>
            </div>
          </div>,
          document.body,
        )
      : null

  return (
    <>
      <section
        className="gallery section-reveal"
        data-reveal
        id="gallery"
        style={galleryVars}
      >
        <div className="section-shell section-shell--gallery">
          <div className="section-heading">
            <h2>{config.gallery.sectionTitle}</h2>
            <p>{config.gallery.sectionText}</p>
          </div>

          <div className="gallery__railWrap">
            <div className="gallery__viewport">
              {!isMobile ? (
                <button
                  aria-label="Föregående bild"
                  className="gallery__arrow gallery__arrow--left"
                  type="button"
                  onClick={() => scrollByOneCard(-1)}
                >
                  <svg aria-hidden="true" viewBox="0 0 24 24">
                    <path d="M8.5 5.5l7 6.5-7 6.5" />
                  </svg>
                </button>
              ) : null}

              <div
                aria-label="Bildgalleri"
                className="gallery__rail"
                ref={railRef}
                tabIndex={0}
              >
                {visibleImages.map((image, index) => {
                  const cardContent = (
                    <GalleryImage
                      image={image}
                      onAssetError={() => {
                        setFailedImages((current) =>
                          current.includes(image.src)
                            ? current
                            : [...current, image.src],
                        )
                      }}
                    />
                  )

                  if (isMobile) {
                    return (
                      <button
                        className="gallery__card"
                        key={image.src}
                        type="button"
                        onClick={() => {
                          setFullscreenIndex(index)
                        }}
                      >
                        {cardContent}
                      </button>
                    )
                  }

                  return (
                    <div className="gallery__card" key={image.src}>
                      {cardContent}
                    </div>
                  )
                })}
              </div>

              {!isMobile ? (
                <button
                  aria-label="Nästa bild"
                  className="gallery__arrow gallery__arrow--right"
                  type="button"
                  onClick={() => scrollByOneCard(1)}
                >
                  <svg aria-hidden="true" viewBox="0 0 24 24">
                    <path d="M8.5 5.5l7 6.5-7 6.5" />
                  </svg>
                </button>
              ) : null}
            </div>
          </div>
        </div>
      </section>
      {fullscreenViewer}
    </>
  )
}
