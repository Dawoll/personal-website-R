import { useLanguage } from '../context/LanguageContext.jsx'
import './MusicSearch.css'
import { useState } from 'react'

import SongList from '../components/SongList.jsx'
import { songGroups, concerts } from '../data/music.js'
import musicIcon from '../assets/icons/music_white_icon.svg'

export default function MusicPage() {
  const { text } = useLanguage()
  const [query, setQuery] = useState('')
  const [artist, setArtist] = useState('')
  const [expandAll, setExpandAll] = useState(false)
  const normalizedQuery = query.trim().toLocaleLowerCase('pl')
  const visibleGroups = songGroups.filter(group => !artist || group.id === artist).map(group => ({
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
        <h1>{text('Muzyka', 'Music')}</h1>
      </div>
      <section>
        <h2 className="section-title">{text('Muzyka rockowa', 'Rock music')}</h2>
        <div className="information">
          <p>{text('Praktycznie codziennie słucham muzyki rockowej, a moimi ulubionymi zespołami są ', 'I listen to rock music almost every day, and my favourite bands are ')}<span className="white-text">Nirvana</span>, <span className="white-text">Foo Fighters</span>{text(' i ', ' and ')}<span className="white-text">Linkin Park</span>{text('. Dodatkowo z polskiej muzyki bardzo lubię słuchać ', '. I also really enjoy the Polish band ')}<span className="white-text">{text('Dżemu', 'Dżem')}</span>{text(', a w szczególności utworu ', ', especially the song ')}<span className="white-text">Wehikuł czasu</span>.</p>
          <p>{text('Po słuchaniu piosenek Nirvany stwierdziłem, że sam chcę spróbować gry na gitarze, więc kupiłem swój pierwszy model. Jest to ', 'Listening to Nirvana inspired me to try playing the guitar, so I bought my first one: a ')}<span className="white-text">Harley Benton MS-60 VW Vintage Series</span>{text(' i na nim uczę się swoich pierwszych riffów gitarowych.', ', which I am using to learn my first guitar riffs.')}</p>
        </div>
      </section>
      <section>
        <h2 className="section-title">{text('Ulubione utwory', 'Favourite songs')}</h2>
        <div className="information">
          <p>{text('Moja lista ulubionych utworów regularnie się zmienia, więc bardzo trudno ułożyć zdecydowany ranking. Dlatego przedstawiam po prostu listę ulubionych utworów, do których zawsze wracam:', 'My favourite songs change regularly, so it is hard to put them in a definite ranking. Here are some favourites I always return to:')}</p>
          <div className="song-search music-search-panel">
            <div className="music-search-fields">
              <div className="music-query-field">
                <label htmlFor="song-query">{text('Szukaj utworu', 'Search songs')}</label>
                <input id="song-query" type="search" placeholder={text('Tytuł lub wykonawca…', 'Title or artist…')} value={query} onChange={event => setQuery(event.target.value)} />
              </div>
              <div className="artist-filter">
                <label htmlFor="song-artist">{text('Wykonawca', 'Artist')}</label>
                <select id="song-artist" value={artist} onChange={event => setArtist(event.target.value)}>
                  <option value="">{text('Wszyscy wykonawcy', 'All artists')}</option>
                  {songGroups.map(group => <option key={group.id} value={group.id}>{group.artist}</option>)}
                </select>
              </div>
            </div>
            <div className="music-search-footer">
              <span className="music-result-count" role="status">{text('Utwory', 'Songs')}: {songCount.toLocaleString(text('pl-PL', 'en-US'))}</span>
              <div className="music-search-actions">
                <button className="button" type="button" disabled={!query && !artist} onClick={() => { setQuery(''); setArtist('') }}>{text('Wyczyść filtry', 'Clear filters')}</button>
                <button className="button" type="button" aria-pressed={expandAll} onClick={() => setExpandAll(current => !current)} disabled={normalizedQuery.length > 0 || Boolean(artist)}>
                  {expandAll ? text('Zwiń listy', 'Collapse lists') : text('Rozwiń listy', 'Expand lists')}
                </button>
              </div>
            </div>
          </div>
          <SongList groups={visibleGroups} expandAll={expandAll || normalizedQuery.length > 0 || Boolean(artist)} />
        </div>
      </section>
      <section aria-labelledby="concerts-title">
        <h2 className="section-title" id="concerts-title">{text('Ulubione koncerty', 'Favourite concerts')}</h2>
        <div className="information">
          <p>{text('Bardzo często zamiast studyjnych wersji piosenek słucham nagrań koncertowych. Szczególnie polecam te występy:', 'I often listen to live recordings instead of studio versions. I especially recommend these performances:')}</p>
          <ul className="concert-list">
            {concerts.map(concert => (
              <li key={concert.id}><a href={concert.url} target="_blank" rel="noopener noreferrer">{concert.artist} — „{concert.title}” ↗</a> — {concert.year}</li>
            ))}
          </ul>
          <p>{text('Bardzo lubię również fan-made album ', 'I also really like the fan-made album ')}<a href="https://www.youtube.com/watch?v=ew23e-hwMvo" target="_blank" rel="noopener noreferrer">Dire ↗</a>{text(', inspirowany twórczością ', ', inspired by ')}<span className="white-text">{text('Nirvany', 'Nirvana')}</span>{text(' oraz solowymi nagraniami ', ' and the solo recordings of ')}<span className="white-text">{text('Kurta Cobaina', 'Kurt Cobain')}</span>.</p>
        </div>
      </section>
    </>
  )
}
