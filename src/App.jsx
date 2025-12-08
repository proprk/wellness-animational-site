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
const [isMobile, setIsMobile] = useState(false);

useEffect (() => {
  const checkScreen = () => {
    setIsMobile(window.innerWidth < 768)
  }
  checkScreen();
  window.addEventListener("resize", checkScreen);
  return () => window.removeEventListener("resize", checkScreen);
})

useEffect(() => {
    const hideAfter = 1800 + 400; // 1800ms animation + 400ms fade
    const t = setTimeout(() => setShowLoader(false), hideAfter);
    return () => clearTimeout(t);
  }, []);

  if (isMobile) {
    return (
      <div
        style={{
          height: "100vh",
          background: "#ced1bf",
          color: "#2b3530",
          fontSize: "22px",
          fontWeight: "100",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          padding: "20px",
        }}
      >
        Explore the Site on PC Please
      </div>
    );
  }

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
