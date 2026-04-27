import type { Metadata } from 'next'
import Navbar from '@/components/Navbar'
import HeroSection from '@/components/HeroSection'
import FeaturesSection from '@/components/FeaturesSection'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'ShipNova — Global Shipping & Package Tracking',
  description:
    'Track your shipments in real-time. Enter your ShipNova tracking number to see current status, location history, and estimated delivery.',
}

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <FeaturesSection />
      </main>
      <Footer />
    </>
  )
}
