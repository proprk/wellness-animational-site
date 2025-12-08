import { useState, useEffect } from 'react'
import './App.css'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Loader from "./components/Loader.jsx";
import Introduction from './components/Introduction.jsx'
import SectionTwo from './components/Wellness.jsx'
import Footer from './components/Footer.jsx'


function App() {
const [showLoader, setShowLoader] = useState(true);

useEffect(() => {
    const hideAfter = 1800 + 400; // 1800ms animation + 400ms fade
    const t = setTimeout(() => setShowLoader(false), hideAfter);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <Loader show={showLoader} duration={1800} onFinish={() => {"Loader finished"}} />
      <div style={{ visibility: showLoader ? "hidden" : "visible" }}>
        <Nav/>
        <Hero />
        <Introduction />
        <SectionTwo />
        <Footer/>
      </div>
    </>
  )
}

export default App
