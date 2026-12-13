export default function SongList({ groups, expandAll }) {
  if (groups.length === 0) return <p role="status">Brak pasujących utworów.</p>

  return (
    <ul className="song-groups">
      {groups.map(group => (
        <li key={group.id}>
          {group.songs.length === 1 ? (
            <><strong>{group.artist}</strong>{' \u002D '}{group.songs[0]}</>
          ) : (
            <details key={`${group.id}-${expandAll}`} open={expandAll}>
              <summary>{group.artist}</summary>
              <ul>{group.songs.map(song => <li key={song}>{song}</li>)}</ul>
            </details>
          )}
        </li>
      ))}
    </ul>
  )
}
