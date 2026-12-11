import { useState } from 'react'
import gmailIcon from '../assets/icons/gmail_white_icon.svg'
import githubIcon from '../assets/icons/github_white_icon.svg'

export default function Contact({ email }) {
  const [message, setMessage] = useState('')

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email)
      setMessage('Skopiowano adres e-mail!')
    } catch {
      setMessage('Nie udało się skopiować adresu. Zaznacz go i skopiuj ręcznie.')
    }
  }

  return (
    <section id="contact">
      <h2 className="section-title">Kontakt</h2>
      <div className="information">
        <p className="contact-row">
          <img src={gmailIcon} alt="" width="50" height="50" />
          <span className="white-text">Email:</span>
          <button className="email-copy" type="button" onClick={copyEmail} aria-label={`Kopiuj adres e-mail: ${email}`}>
            {email}
          </button>
        </p>
        <p>
          <a className="contact-row" href="https://github.com/Dawoll" target="_blank" rel="noopener noreferrer">
            <img src={githubIcon} alt="" width="50" height="50" />
            <span>GitHub: dawoll</span>
          </a>
        </p>
        <p className="copy-message" role="status">{message}</p>
      </div>
    </section>
  )
}
