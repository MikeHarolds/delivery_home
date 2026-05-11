import Navbar from "../components/Navbar"
import Hero from "../components/Hero"
import Features from "../components/Features"
import AboutSection from "../components/AboutSection"
import Footer from "../components/Footer"
import TrackDelivery from "../components/TrackDelivery"
import ServicesComponent from "../components/ServicesComponent"
function Home() {
  return (
    <>
    <Navbar/>
    <Hero />
    <TrackDelivery />
    <AboutSection/>
    <ServicesComponent />
    <Features />
    <Footer/>
    </>
  )
}

export default Home