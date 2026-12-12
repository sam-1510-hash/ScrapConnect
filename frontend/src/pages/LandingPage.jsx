import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import Hero from '../components/landing/Hero';
import Metrics from '../components/landing/Metrics';
import FlowFramework from '../components/landing/FlowFramework';
import ValueProps from '../components/landing/ValueProps';
import Traceability from '../components/landing/Traceability';
import CTA from '../components/landing/CTA';

export default function LandingPage() {
  return (
    <div className="landing-page">
      <Navbar />
      <Hero />
      <FlowFramework />
      <Metrics />
      <ValueProps />
      <Traceability />
      <CTA />
      <Footer />
    </div>
  );
}