import { validateContactMessage } from '../utils/contactValidation.js'
import { useLanguage } from '../context/LanguageContext.jsx'
import { useEffect, useRef, useState } from 'react'
import './ContactForm.css'

const polishCategories = {
  feature: 'Propozycja funkcjonalności',
  bug: 'Zgłoszenie błędu',
  question: 'Pytanie o projekt',
  other: 'Inny temat',
}

export default function ContactForm() {
  const { text, language } = useLanguage()
  const formRef = useRef(null)
  const requestRef = useRef(null)

  useEffect(() => () => {
    requestRef.current?.abort()
    requestRef.current = null
  }, [])
  const categories = {
    feature: text(polishCategories.feature, 'Feature suggestion'),
    bug: text(polishCategories.bug, 'Bug report'),
    question: text(polishCategories.question, 'Project question'),
    other: text(polishCategories.other, 'Other subject'),
  }
  const [category, setCategory] = useState('')
  const [messageLength, setMessageLength] = useState(0)
  const [status, setStatus] = useState('')
  const [isSending, setIsSending] = useState(false)

  useEffect(() => {
    for (const field of formRef.current?.elements || []) {
      if (typeof field.setCustomValidity === 'function') field.setCustomValidity('')
    }
  }, [language])

  const statusMessages = {
    sending: text('Wysyłanie wiadomości…', 'Sending your message…'),
    success: text('Wiadomość została wysłana. Dziękuję!', 'Your message has been sent. Thank you!'),
    error: text('Nie udało się wysłać wiadomości. Treść została zachowana. Spróbuj ponownie lub napisz do mnie e-mail przez sekcję Kontakt na stronie głównej.', 'Could not send your message. Your text has been kept. Try again or email me through Contact on the home page.'),
  }

  async function sendMessage(event) {
    event.preventDefault()
    if (isSending || requestRef.current) return
    const form = event.currentTarget
    const fields = form.elements
    fields.message.setCustomValidity('')
    fields.customSubject?.setCustomValidity('')
    fields.category.setCustomValidity('')
    const invalid = validateContactMessage({ category, subject: fields.customSubject?.value, message: fields.message.value })
    const validationMessages = {
      required: text('Wybierz kategorię.', 'Choose a category.'),
      shortSubject: text('Wpisz temat zawierający co najmniej 3 znaki.', 'Enter a subject with at least 3 characters.'),
      shortMessage: text('Wpisz co najmniej 10 znaków, nie licząc spacji na początku i końcu.', 'Enter at least 10 characters, excluding leading and trailing spaces.'),
    }
    if (invalid) fields[invalid.field].setCustomValidity(validationMessages[invalid.error])
    if (!form.reportValidity() || fields.botcheck.checked) return

    const data = {
      access_key: '1824ff46-aa33-4a85-b1d5-191e0d14e452',
      name: fields.senderName.value.trim(),
      subject: `${text("Moja gra", "My game")} - ${category === 'other' ? fields.customSubject.value.trim() : categories[category]}`,
      category: categories[category],
      message: fields.message.value.trim(),
    }
    if (fields.email.value.trim()) data.email = fields.email.value.trim()

    const controller = new AbortController()
    requestRef.current = controller
    setIsSending(true)
    setStatus('sending')
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
        signal: AbortSignal.any([controller.signal, AbortSignal.timeout(20000)]),
      })
      const result = await response.json()
      if (controller.signal.aborted) return
      if (!response.ok || !result.success) throw new Error('Send failed')
      form.reset()
      setCategory('')
      setStatus('success')
    } catch {
      if (!controller.signal.aborted) setStatus('error')
    } finally {
      if (requestRef.current === controller) {
        requestRef.current = null
        setIsSending(false)
      }
    }
  }

  return (
    <form onInput={event => event.target.setCustomValidity?.('')} onInvalid={event => {
      const field = event.target
      if (field.validity.valueMissing) field.setCustomValidity(text('Uzupełnij to pole.', 'Please fill in this field.'))
      else if (field.validity.typeMismatch) field.setCustomValidity(text('Wpisz poprawny adres e-mail.', 'Enter a valid email address.'))
      else if (field.validity.tooShort) field.setCustomValidity(text('Wpisany tekst jest za krótki.', 'The entered text is too short.'))
    }} ref={formRef} className="contact-form" onSubmit={sendMessage} onReset={event => {
      setCategory('')
      setMessageLength(0)
      setStatus('')
      for (const field of event.currentTarget.elements) {
        if (typeof field.setCustomValidity === 'function') field.setCustomValidity('')
      }
    }} aria-busy={isSending}>
      <input type="checkbox" name="botcheck" hidden tabIndex={-1} />
      <fieldset disabled={isSending}>
        <legend>{text("Napisz do mnie", "Send me a message")}</legend>
        <label htmlFor="contact-name">{text("Imię lub nick (opcjonalnie)", "Name or nickname (optional)")}</label>
        <input id="contact-name" name="senderName" maxLength={60} autoComplete="nickname" />

        <label htmlFor="contact-email">{text("Twój e-mail (opcjonalnie)", "Your email (optional)")}</label>
        <input id="contact-email" name="email" type="email" maxLength={254} autoComplete="email" aria-describedby="email-help" />
        <small id="email-help">{text("Podaj e-mail, jeśli oczekujesz odpowiedzi.", "Include your email if you would like a reply.")}</small>

        <label htmlFor="contact-category">{text("Czego dotyczy wiadomość?", "What is your message about?")}</label>
        <select id="contact-category" name="category" value={category} onChange={event => { event.target.setCustomValidity(''); setCategory(event.target.value) }} required>
          <option value="">{text("Wybierz kategorię", "Choose a category")}</option>
          {Object.entries(categories).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </select>

        {category === 'other' && <>
          <label htmlFor="contact-subject">{text("Własny temat", "Custom subject")}</label>
          <input id="contact-subject" name="customSubject" minLength={3} maxLength={120} required onChange={event => event.target.setCustomValidity('')} />
        </>}

        <label htmlFor="contact-message">{text("Treść wiadomości", "Message")}</label>
        <div className="message-field">
        <textarea id="contact-message" name="message" rows={6} minLength={10} maxLength={5000} required aria-describedby="message-help message-count" onChange={event => { event.target.setCustomValidity(''); setMessageLength(event.target.value.length) }} />
        <div className="message-field-hints">
        <small id="message-help">{text("Min. 10 znaków", "Min. 10 characters")}</small>
        <small id="message-count" className="message-count">{messageLength.toLocaleString(language === 'pl' ? 'pl-PL' : 'en-US')} / {Number(5000).toLocaleString(language === 'pl' ? 'pl-PL' : 'en-US')}</small>
        </div>
        </div>
        <div className="contact-form-actions">
          <button className="button" type="reset">{text("Wyczyść formularz", "Clear form")}</button>
          <button className="button" type="submit">{isSending ? text('Wysyłanie…', 'Sending…') : text('Wyślij wiadomość', 'Send message')}</button>
        </div>
      </fieldset>
      <p className="form-status" role="status">{statusMessages[status] || ''}</p>
    </form>
  )
}
