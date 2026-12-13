import { useState } from 'react'
import './ContactForm.css'

const categories = {
  feature: 'Propozycja funkcjonalności',
  bug: 'Zgłoszenie błędu',
  question: 'Pytanie o projekt',
  other: 'Inny temat',
}

export default function ContactForm() {
  const [category, setCategory] = useState('')
  const [messageLength, setMessageLength] = useState(0)
  const [status, setStatus] = useState('')
  const [isSending, setIsSending] = useState(false)

  async function sendMessage(event) {
    event.preventDefault()
    if (isSending) return
    const form = event.currentTarget
    const fields = form.elements
    fields.message.setCustomValidity(fields.message.value.trim().length < 10
      ? 'Wpisz co najmniej 10 znaków, nie licząc spacji na początku i końcu.' : '')
    if (category === 'other') {
      fields.customSubject.setCustomValidity(fields.customSubject.value.trim().length < 3
        ? 'Wpisz temat zawierający co najmniej 3 znaki.' : '')
    }
    if (!form.reportValidity() || fields.botcheck.checked) return

    const data = {
      access_key: '1824ff46-aa33-4a85-b1d5-191e0d14e452',
      name: fields.senderName.value.trim(),
      subject: `Moja gra - ${category === 'other' ? fields.customSubject.value.trim() : categories[category]}`,
      category: categories[category],
      message: fields.message.value.trim(),
    }
    if (fields.email.value.trim()) data.email = fields.email.value.trim()

    setIsSending(true)
    setStatus('Wysyłanie wiadomości…')
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
        signal: AbortSignal.timeout(20000),
      })
      const result = await response.json()
      if (!response.ok || !result.success) throw new Error('Send failed')
      form.reset()
      setCategory('')
      setStatus('Wiadomość została wysłana. Dziękuję!')
    } catch {
      setStatus('Nie udało się wysłać wiadomości. Treść została zachowana. Spróbuj ponownie lub napisz do mnie e-mail przez sekcję Kontakt na stronie głównej.')
    } finally {
      setIsSending(false)
    }
  }

  return (
    <form className="contact-form" onSubmit={sendMessage} onReset={event => {
      setCategory('')
      setMessageLength(0)
      setStatus('')
      for (const field of event.currentTarget.elements) {
        if (typeof field.setCustomValidity === 'function') field.setCustomValidity('')
      }
    }} aria-busy={isSending}>
      <input type="checkbox" name="botcheck" hidden tabIndex={-1} />
      <fieldset disabled={isSending}>
        <legend>Napisz do mnie</legend>
        <label htmlFor="contact-name">Imię lub nick (opcjonalnie)</label>
        <input id="contact-name" name="senderName" maxLength={60} autoComplete="nickname" />

        <label htmlFor="contact-email">Twój e-mail (opcjonalnie)</label>
        <input id="contact-email" name="email" type="email" maxLength={254} autoComplete="email" aria-describedby="email-help" />
        <small id="email-help">Podaj e-mail, jeśli oczekujesz odpowiedzi.</small>

        <label htmlFor="contact-category">Czego dotyczy wiadomość?</label>
        <select id="contact-category" name="category" value={category} onChange={event => setCategory(event.target.value)} required>
          <option value="">Wybierz kategorię</option>
          {Object.entries(categories).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </select>

        {category === 'other' && <>
          <label htmlFor="contact-subject">Własny temat</label>
          <input id="contact-subject" name="customSubject" minLength={3} maxLength={120} required onChange={event => event.target.setCustomValidity('')} />
        </>}

        <label htmlFor="contact-message">Treść wiadomości</label>
        <div className="message-field">
        <textarea id="contact-message" name="message" rows={6} minLength={10} maxLength={5000} required aria-describedby="message-help message-count" onChange={event => { event.target.setCustomValidity(''); setMessageLength(event.target.value.length) }} />
        <div className="message-field-hints">
        <small id="message-help">Min. 10 znaków</small>
        <small id="message-count" className="message-count">{messageLength} / 5000</small>
        </div>
        </div>
        <div className="contact-form-actions">
          <button className="button" type="reset">Wyczyść formularz</button>
          <button className="button" type="submit">{isSending ? 'Wysyłanie…' : 'Wyślij wiadomość'}</button>
        </div>
      </fieldset>
      <p className="form-status" role="status">{status}</p>
    </form>
  )
}
