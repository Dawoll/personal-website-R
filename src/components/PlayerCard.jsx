import hltvIcon from '../assets/icons/htlv_white_icon.svg'

export default function PlayerCard({ player }) {
  return (
    <article className="player-card">
      <img className="player-flag" src={player.flag} alt={player.country} />
      <h3>{player.nickname}</h3>
      <p className="white-text">{player.name}</p>
      <p>Wiek: <span className="white-text">{player.age}</span></p>
      <p>Team: <span className="white-text">{player.team}</span></p>
      <p>Suma nagród: <span className="white-text">{player.winnings}</span></p>
      <a className="button" href={player.profile} target="_blank" rel="noopener noreferrer" aria-label={`Profil ${player.nickname} na HLTV`}>
        <img src={hltvIcon} alt="" width="24" height="24" /> Profil HLTV ↗
      </a>
    </article>
  )
}
