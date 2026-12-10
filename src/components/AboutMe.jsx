import universityIcon from '../assets/icons/pollub_white_icon.svg'

export default function AboutMe() {
  return (
    <section id="about-me">
      <h2 className="section-title">O mnie</h2>
      <div className="information">
        <p>
          Nazywam się <span className="white-text">Dawid Głowacki</span> i jestem studentem{' '}
          <span className="white-text">III</span> roku informatyki na{' '}
          <a className="icon-text" href="https://pollub.pl/" target="_blank" rel="noopener noreferrer">
            <img src={universityIcon} alt="" width="30" height="30" />
            Politechnice Lubelskiej ↗
          </a>.
        </p>
        <p>W wolnym czasie gram w gry komputerowe, słucham muzyki rockowej i uczę się grać na gitarze.</p>
        <p>Stawiam również pierwsze kroki w tworzeniu własnej gry komputerowej.</p>
      </div>
    </section>
  )
}
