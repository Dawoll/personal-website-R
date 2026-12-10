import Header from './components/Header.jsx'
import Profile from './components/Profile.jsx'
import AboutMe from './components/AboutMe.jsx'
import Interests from './components/Interests.jsx'
import Projects from './components/Projects.jsx'
import './styles.css'

export default function App() {
  return (
    <>
      <Header nickname="D4WOL" />
      <main className="page" id="home">
        <Profile nickname="D4WOL" />
        <AboutMe />
        <Interests />
        <Projects />
      </main>
    </>
  )
}
