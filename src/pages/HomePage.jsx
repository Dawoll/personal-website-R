import Profile from '../components/Profile.jsx'
import AboutMe from '../components/AboutMe.jsx'
import Interests from '../components/Interests.jsx'
import Projects from '../components/Projects.jsx'
import Contact from '../components/Contact.jsx'

export default function HomePage() {
  return (
    <>
      <Profile nickname="D4WOL" />
      <AboutMe />
      <Interests />
      <Projects />
      <Contact email="dawid.glowacki1337@gmail.com" />
    </>
  )
}
