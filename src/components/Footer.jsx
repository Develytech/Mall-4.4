export function Footer({ config, onNavigate }) {
  const year = new Date().getFullYear()
  const copyrightText = config.footer.textTemplate
    .replace('{YEAR}', String(year))
    .replace('{COMPANY}', config.company.name)

  return (
    <footer className="site-footer">
      <div className="section-shell section-shell--footer">
        <div className="site-footer__grid">
          <div className="site-footer__column">
            <h2 className="site-footer__company">{config.company.name}</h2>
            <p className="site-footer__text">{config.footer.description}</p>
          </div>

          <div className="site-footer__column">
            <h3 className="site-footer__title">{config.footer.navigationTitle}</h3>
            <nav aria-label="Footer navigation" className="site-footer__nav">
              {config.navigation.map((item) => (
                <a
                  key={item.target}
                  className="site-footer__link"
                  href={`#${item.target}`}
                  onClick={(event) => {
                    event.preventDefault()
                    onNavigate(item.target)
                  }}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="site-footer__column">
            <h3 className="site-footer__title">{config.footer.contactTitle}</h3>
            <div className="site-footer__contact">
              {config.contact.phone ? (
                <a
                  className="site-footer__link"
                  href={`tel:${config.contact.phone.replace(/\s+/g, '')}`}
                >
                  {config.contact.phone}
                </a>
              ) : null}
              {config.contact.email ? (
                <a
                  className="site-footer__link"
                  href={`mailto:${config.contact.email}`}
                >
                  {config.contact.email}
                </a>
              ) : null}
              {config.company.location ? (
                <p className="site-footer__text">{config.company.location}</p>
              ) : null}
            </div>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p className="site-footer__meta">{copyrightText}</p>
        </div>
      </div>
    </footer>
  )
}
