import { LanguageProvider } from './context/LanguageContext.jsx'
import PageNavigation from './components/PageNavigation.jsx'
import BackToTop from './components/BackToTop.jsx'
import { HashRouter, Routes, Route, Link } from 'react-router'
import HomePage from './pages/HomePage.jsx'
import CounterStrikePage from './pages/CounterStrikePage.jsx'
import MusicPage from './pages/MusicPage.jsx'
import GamePage from './pages/GamePage.jsx'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import './styles.css'

export default function App() {
  return (
    <LanguageProvider><HashRouter>
      <PageNavigation />
      <Header nickname="D4WOL" />
      <main className="page" id="main-content" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/counter-strike" element={<CounterStrikePage />} />
          <Route path="/music" element={<MusicPage />} />
          <Route path="/my-game" element={<GamePage />} />
          <Route path="*" element={<section><h1>Nie znaleziono strony</h1><Link to="/">Powrót na stronę główną</Link></section>} />
        </Routes>
        <BackToTop />
      </main>
      <Footer name="Dawid Głowacki" />
    </HashRouter></LanguageProvider>
  )
}
