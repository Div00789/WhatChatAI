import { useState } from 'react'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import SmallBusinessSection from './components/SmallBusinessSection'
import WabaFeaturesSection from './components/WabaFeaturesSection'
import SocialProofBanner from './components/SocialProofBanner'
import WhyChooseSection from './components/WhyChooseSection'
import ReviewsSection from './components/ReviewsSection'
import HowToUseSection from './components/HowToUseSection'
import OtherFeaturesSection from './components/OtherFeaturesSection'
import WhoCanUseSection from './components/WhoCanUseSection'
import RatingsBanner from './components/RatingsBanner'
import BusinessIdentitySection from './components/BusinessIdentitySection'
import FaqSection from './components/FaqSection'
import Footer from './components/Footer'
import { VideoModal, TrialModal } from './components/Modals'

export default function App() {
  const [activeVideo, setActiveVideo] = useState(null)
  const [trialOpen, setTrialOpen] = useState(false)

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar onOpenTrial={() => setTrialOpen(true)} />

      <main className="flex-1">
        <HeroSection onOpenTrial={() => setTrialOpen(true)} />
        <SmallBusinessSection />
        <WabaFeaturesSection />
        <SocialProofBanner onOpenTrial={() => setTrialOpen(true)} />
        <WhyChooseSection />
        <ReviewsSection onPlayVideo={setActiveVideo} />
        <HowToUseSection onPlayVideo={setActiveVideo} />
        <OtherFeaturesSection />
        <WhoCanUseSection />
        <RatingsBanner />
        <BusinessIdentitySection
          onPlayVideo={setActiveVideo}
          onOpenTrial={() => setTrialOpen(true)}
        />
        <FaqSection />
      </main>

      <Footer onOpenTrial={() => setTrialOpen(true)} />

      <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />
      <TrialModal open={trialOpen} onClose={() => setTrialOpen(false)} />
    </div>
  )
}
