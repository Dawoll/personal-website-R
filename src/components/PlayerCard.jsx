import { useLanguage } from '../context/LanguageContext.jsx'
import hltvIcon from '../assets/icons/htlv_white_icon.svg'

export default function PlayerCard({ player }) {
  const { text, language } = useLanguage()
  const winnings = new Intl.NumberFormat(language === 'pl' ? 'pl-PL' : 'en-US', {
    style: 'currency',
    currency: language === 'pl' ? 'PLN' : 'USD',
    maximumFractionDigits: 0,
  }).format(language === 'pl' ? player.winningsPln : player.winningsUsd)
  const ageUnit = new Intl.PluralRules('pl').select(player.age) === 'few' ? 'lata' : 'lat'
  const age = language === 'pl' ? `${player.age} ${ageUnit}` : `${player.age} years old`
  return (
    <article className="player-card">
      <img className="player-flag" src={player.flag} alt={text(player.country, player.country === "Polska" ? "Poland" : "Russia")} />
      <h3>{player.nickname}</h3>
      <p className="white-text">{player.name}</p>
      <p>{text("Wiek: ", "Age: ")}<span className="white-text">{age}</span></p>
      <p>{text("Team: ", "Team: ")}<span className="white-text">{player.team}</span></p>
      <p>{text("Suma nagród: ", "Prize money: ")}<span className="white-text">{winnings}</span></p>
      <a className="button" href={player.profile} target="_blank" rel="noopener noreferrer" aria-label={`${player.nickname} - ${text("profil na HLTV", "HLTV profile")}`}>
        <img src={hltvIcon} alt="" width="24" height="24" />{text(" Profil HLTV ↗\n      ", " HLTV profile ↗ ")}</a>
    </article>
  )
}
