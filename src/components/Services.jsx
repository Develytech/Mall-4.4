import { services } from '../content/services'

export function Services({ config }) {
  return (
    <section className="services section-reveal" data-reveal id="services">
      <div className="section-shell">
        <div className="section-heading">
          <h2>{config.services.sectionTitle}</h2>
          <p>{config.services.sectionText}</p>
        </div>

        <div className="services__list" role="list">
          {services.map((service) => (
            <article className="services__item" key={service.title} role="listitem">
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
