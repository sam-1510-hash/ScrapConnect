import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import LayerHero from '../components/three-layer/LayerHero';
import LayerCard from '../components/three-layer/LayerCard';
import Connector from '../components/three-layer/Connector';
import SummaryGrid from '../components/three-layer/SummaryGrid';
import TraceCallout from '../components/three-layer/TraceCallout';
import FinalCTA from '../components/three-layer/FinalCTA';

const layers = [
  {
    layerNumber: 1,
    icon: 'fas fa-mobile-screen-button',
    title: 'User uploads e-waste',
    tag: 'Household / Bulk',
    description:
      'Residents, offices, and institutions list their e-waste — old phones, laptops, batteries, cables, appliances — with photos, weight, and pickup location. AI identifies the material instantly.',
    features: [
      { icon: 'fas fa-camera', text: 'Photo upload' },
      { icon: 'fas fa-robot', text: 'AI material ID' },
      { icon: 'fas fa-location-dot', text: 'Pickup location' },
      { icon: 'fas fa-scale-balanced', text: 'Estimated weight' },
      { icon: 'fas fa-tag', text: 'Fair price range' },
    ],
  },
  {
    layerNumber: 2,
    icon: 'fas fa-truck-pickup',
    title: 'Informal ScrapCollecter collects',
    tag: 'Collection',
    description:
      'Verified local scrapcollectors accept pickup requests, visit the location, weigh the e-waste, and confirm the handover through the app. Every collection becomes a digital Scrap Lot.',
    features: [
      { icon: 'fas fa-map-pin', text: 'Nearby pickups' },
      { icon: 'fas fa-weight-scale', text: 'On-spot weighing' },
      { icon: 'fas fa-handshake', text: 'Price agreement' },
      { icon: 'fas fa-qrcode', text: 'Scrap Lot created' },
      { icon: 'fas fa-wallet', text: 'Instant payment' },
    ],
  },
  {
    layerNumber: 3,
    icon: 'fas fa-industry',
    title: 'ScrapCollector connects to authorized recycler',
    tag: 'Formal recycling',
    description:
      'The collected e-waste is matched with authorized recycling centres. The ScrapCollector delivers the Scrap Lot, the recycler confirms weight and quality, and the entire chain is recorded on the platform.',
    features: [
      { icon: 'fas fa-building', text: 'Verified recyclers' },
      { icon: 'fas fa-cubes', text: 'Material matching' },
      { icon: 'fas fa-file-contract', text: 'Digital handover' },
      { icon: 'fas fa-check-double', text: 'Final weight & price' },
      { icon: 'fas fa-link', text: 'Full traceability' },
    ],
  },
];

export default function ThreeLayerPage() {
  return (
    <>
      <Navbar />
      <LayerHero />

      <section className="flow-section">
        <div className="container">
          <div className="flow-diagram">
            {layers.map((layer, index) => (
              <div key={index}>
                <LayerCard {...layer} delay={index * 0.15} />
                {index < layers.length - 1 && <Connector />}
              </div>
            ))}
          </div>
        </div>
      </section>

      <SummaryGrid />
      <TraceCallout />
      <FinalCTA />
      <Footer />
    </>
  );
}