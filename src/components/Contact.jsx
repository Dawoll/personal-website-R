import { useLanguage } from '../context/LanguageContext.jsx'
import useAnimatedIcon from '../hooks/useAnimatedIcon.js'
import githubAnimation from '../assets/icons/github_white_icon.gif'
import gmailAnimation from '../assets/icons/gmail_white_icon.gif'
import './CopyFeedback.css'
import { useEffect, useState } from 'react'
import gmailIcon from '../assets/icons/gmail_white_icon.svg'
import githubIcon from '../assets/icons/github_white_icon.svg'

export default function Contact({ email }) {
  const { text } = useLanguage()
  const [message, setMessage] = useState('')
  const github = useAnimatedIcon(githubIcon, githubAnimation)
  const gmail = useAnimatedIcon(gmailIcon, gmailAnimation)

  const [position, setPosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    if (!message) return
    const timer = setTimeout(() => setMessage(''), 2500)
    return () => clearTimeout(timer)
  }, [message, position])

  async function copyEmail(event) {
    const bounds = event.currentTarget.getBoundingClientRect()
    setPosition({
      x: Math.max(12, Math.min(event.detail === 0 ? bounds.left : event.clientX, window.innerWidth - 260)),
      y: Math.max(12, Math.min(event.detail === 0 ? bounds.bottom : event.clientY, window.innerHeight - 130)),
    })
    try {
      await navigator.clipboard.writeText(email)
      setMessage('copied')
    } catch {
      setMessage('error')
    }
  }

  return (
    <section id="contact">
      <h2 className="section-title">{text('Kontakt', 'Contact')}</h2>
      <div className="information">
        <p {...gmail.handlers} className="contact-row">
          <img src={gmail.src} alt="" width="50" height="50" />
          <span className="white-text">Email:</span>
          <button className="email-copy" type="button" onClick={copyEmail} aria-label={`${text('Kopiuj adres e-mail', 'Copy email address')}: ${email}`}>
            {email}
          </button>
        </p>
        <p>
          <a {...github.handlers} className="contact-row" href="https://github.com/Dawoll" target="_blank" rel="noopener noreferrer">
            <img src={github.src} alt="" width="50" height="50" />
            <span>GitHub: dawoll</span>
          </a>
        </p>
        <span className={message ? 'copy-feedback' : 'copy-feedback-empty'} style={{ left: position.x, top: position.y }} role="status">{message === 'copied' ? text('Skopiowano!', 'Copied!') : message === 'error' ? text('Nie udało się skopiować adresu. Zaznacz go i skopiuj ręcznie.', 'Could not copy the address. Select it and copy it manually.') : ''}</span>
      </div>
    </section>
  )
}
