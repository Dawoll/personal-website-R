import { useLanguage } from '../context/LanguageContext.jsx'
import profilePicture from '../assets/photos/profile_black_picture.png'

export default function Profile({ nickname }) {
  const { text } = useLanguage()
  return (
    <section className="profile" aria-label={text('Profil', 'Profile')}>
      <img className="profile-picture" src={profilePicture} alt={text('Zdjęcie profilowe', 'Profile picture')} width="250" height="250" />
      <h1>{nickname}</h1>
    </section>
  )
}
