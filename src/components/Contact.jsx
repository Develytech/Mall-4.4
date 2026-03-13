import { useState } from 'react'

const initialFormState = {
  name: '',
  email: '',
  phone: '',
  message: '',
  company: '',
}

export function Contact({ config }) {
  const [formData, setFormData] = useState(initialFormState)
  const [status, setStatus] = useState({ type: 'idle', message: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const fields = config.contactSection.form.fields
  const infoLabels = config.contactSection.infoLabels

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setIsSubmitting(true)
    setStatus({ type: 'idle', message: '' })

    try {
      const response = await fetch(config.contactSection.form.endpoint, {
        method: config.contactSection.form.method,
        headers: {
          'Content-Type': config.contactSection.form.contentType,
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          message: formData.message,
          company: formData.company,
        }),
      })

      const data = await response.json().catch(() => ({}))

      if (!response.ok || !data.ok) {
        throw new Error(data.error || config.contactSection.form.errorMessage)
      }

      setFormData(initialFormState)
      setStatus({
        type: 'success',
        message: config.contactSection.form.successMessage,
      })
    } catch {
      setStatus({
        type: 'error',
        message: config.contactSection.form.errorMessage,
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="contact section-reveal" data-reveal id="contact">
      <div className="section-shell section-shell--contact">
        <div className="contact__wrapper">
          <div className="contact__title">
            <h2>{config.contactSection.sectionTitle}</h2>
            <p>{config.contactSection.sectionText}</p>
          </div>

          <div className="contact__grid">
            <div className="contact__info">
              {config.contact.phone ? (
                <div className="contact__infoBlock">
                  <span className="contact__label">{infoLabels.phone}</span>
                  <a
                    className="contact__value"
                    href={`tel:${config.contact.phone.replace(/\s+/g, '')}`}
                  >
                    {config.contact.phone}
                  </a>
                </div>
              ) : null}
              {config.contact.email ? (
                <div className="contact__infoBlock">
                  <span className="contact__label">{infoLabels.email}</span>
                  <a
                    className="contact__value"
                    href={`mailto:${config.contact.email}`}
                  >
                    {config.contact.email}
                  </a>
                </div>
              ) : null}
              {config.company.location ? (
                <div className="contact__infoBlock">
                  <span className="contact__label">{infoLabels.location}</span>
                  <p className="contact__value">{config.company.location}</p>
                </div>
              ) : null}
              {config.contactSection.contactText ? (
                <div className="contact__supportBlock">
                  <span className="contact__label">{infoLabels.support}</span>
                  <p className="contact__supportText">
                    {config.contactSection.contactText}
                  </p>
                </div>
              ) : null}
            </div>

            <div className="contact__formColumn">
              {config.contactSection.form.enabled ? (
                <form className="contact__form" onSubmit={handleSubmit}>
                  <label className="contact__field">
                    <span>{fields.nameLabel}</span>
                    <input
                      autoComplete="name"
                      name="name"
                      onChange={handleChange}
                      placeholder={fields.namePlaceholder}
                      required
                      type="text"
                      value={formData.name}
                    />
                  </label>
                  <label className="contact__field">
                    <span>{fields.emailLabel}</span>
                    <input
                      autoComplete="email"
                      name="email"
                      onChange={handleChange}
                      placeholder={fields.emailPlaceholder}
                      required
                      type="email"
                      value={formData.email}
                    />
                  </label>
                  <label className="contact__field">
                    <span>{fields.phoneLabel}</span>
                    <input
                      autoComplete="tel"
                      name="phone"
                      onChange={handleChange}
                      placeholder={fields.phonePlaceholder}
                      type="tel"
                      value={formData.phone}
                    />
                  </label>
                  <label className="contact__field">
                    <span>{fields.messageLabel}</span>
                    <textarea
                      name="message"
                      onChange={handleChange}
                      placeholder={fields.messagePlaceholder}
                      required
                      rows="6"
                      value={formData.message}
                    />
                  </label>
                  <input
                    aria-hidden="true"
                    autoComplete="off"
                    className="contact__honeypot"
                    name="company"
                    onChange={handleChange}
                    tabIndex={-1}
                    type="text"
                    value={formData.company}
                  />
                  <button
                    className="button button--primary"
                    disabled={isSubmitting}
                    type="submit"
                  >
                    {fields.submitText}
                  </button>
                  {status.message ? (
                    <p
                      className={`contact__status contact__status--${status.type}`}
                      role="status"
                    >
                      {status.message}
                    </p>
                  ) : null}
                </form>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
