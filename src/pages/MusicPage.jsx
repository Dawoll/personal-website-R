import { useState } from 'react'
import { Link } from 'react-router'
import SongList from '../components/SongList.jsx'
import { songGroups, concerts } from '../data/music.js'
import musicIcon from '../assets/icons/music_white_icon.svg'

export default function MusicPage() {
  const [query, setQuery] = useState('')
  const normalizedQuery = query.trim().toLocaleLowerCase('pl')
  const visibleGroups = songGroups.map(group => ({
    ...group,
    songs: group.songs.filter(song =>
      `${group.artist} ${song}`.toLocaleLowerCase('pl').includes(normalizedQuery),
    ),
  })).filter(group => group.songs.length > 0)
  const songCount = visibleGroups.reduce((total, group) => total + group.songs.length, 0)

  return (
    <>
      <div className="subpage-header">
        <img src={musicIcon} alt="" width="64" height="64" />
        <h1>Muzyka</h1>
      </div>
      <section>
        <h2 className="section-title">Muzyka rockowa</h2>
        <div className="information">
          <p>Praktycznie codziennie słucham muzyki rockowej, a moimi ulubionymi zespołami są <span className="white-text">Nirvana</span>, <span className="white-text">Foo Fighters</span> i <span className="white-text">Linkin Park</span>. Dodatkowo z polskiej muzyki bardzo lubię słuchać <span className="white-text">Dżemu</span>, a w szczególności utworu <span className="white-text">Wehikuł czasu</span>.</p>
          <p>Po słuchaniu piosenek Nirvany stwierdziłem, że sam chcę spróbować gry na gitarze, więc kupiłem swój pierwszy model. Jest to <span className="white-text">Harley Benton MS-60 VW Vintage Series</span> i na nim uczę się swoich pierwszych riffów gitarowych.</p>
        </div>
      </section>
      <section>
        <h2 className="section-title">Ulubione utwory</h2>
        <div className="information">
          <p>Moja lista ulubionych utworów regularnie się zmienia, więc bardzo trudno ułożyć zdecydowany ranking. Dlatego przedstawiam po prostu listę ulubionych utworów, do których zawsze wracam:</p>
          <div className="song-search">
            <label htmlFor="song-query">Szukaj utworu lub zespołu</label>
            <div className="song-search-controls">
              <input id="song-query" type="search" value={query} onChange={event => setQuery(event.target.value)} />
              {query && <button className="button" type="button" onClick={() => setQuery('')}>Wyczyść</button>}
            </div>
            <p role="status">Liczba utworów: {songCount}</p>
          </div>
          <SongList groups={visibleGroups} expandAll={normalizedQuery.length > 0} />
          <p>Bardzo często zamiast studyjnych wersji piosenek słucham nagrań koncertowych. Szczególnie polecam te występy:</p>
          <ul className="concert-list">
            {concerts.map(concert => (
              <li key={concert.id}><a href={concert.url} target="_blank" rel="noopener noreferrer">{concert.artist} — „{concert.title}” ↗</a> — {concert.year}</li>
            ))}
          </ul>
          <p>Bardzo lubię również fan-made album <a href="https://www.youtube.com/watch?v=ew23e-hwMvo" target="_blank" rel="noopener noreferrer">Dire ↗</a>, inspirowany twórczością <span className="white-text">Nirvany</span> oraz solowymi nagraniami <span className="white-text">Kurta Cobaina</span>.</p>
        </div>
      </section>
      <p className="more-info"><Link to="/">← Powrót na stronę główną</Link></p>
    </>
  )
}
