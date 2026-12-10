import profilePicture from '../assets/photos/profile_black_picture.png'

export default function Profile({ nickname }) {
  return (
    <section className="profile" aria-label="Profil">
      <img className="profile-picture" src={profilePicture} alt="Zdjęcie profilowe" width="250" height="250" />
      <h1>{nickname}</h1>
    </section>
  )
}
