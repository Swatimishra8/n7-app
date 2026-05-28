import Nav from './components/Nav'
import Hero from './components/Hero'
import TrustedBy from './components/TrustedBy'
import Solutions from './components/Solutions'
import ProductCB7 from './components/ProductCB7'
import CtaBand from './components/CtaBand'
import Marquee from './components/Marquee'
import N7Section from './components/N7Section'
import Insights from './components/Insights'
import CaseStudies from './components/CaseStudies'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Nav />
      <Hero />
      <TrustedBy />
      <Solutions />
      <ProductCB7 />
      <CtaBand
        watermark="CB7"
        headline="Take the full advantage of going paper-less now."
        body="CB7 helps your financial institution improve the client experience, automate and optimize procedures, simplify banking operations"
      />
      <Marquee />
      <N7Section />
      <Insights />
      <CaseStudies />
      <CtaBand
        className="final"
        headline="Take the full advantage of going paper-less now."
        body="CB7 helps your financial institution improve the client experience, automate and optimize procedures, simplify banking operations"
      />
      <Footer />
    </>
  )
}
