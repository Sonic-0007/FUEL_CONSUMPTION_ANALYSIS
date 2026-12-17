import React from 'react'
import Header from '../components/Header'
import Hero from '../components/Hero'
import FuelConsumptionForm from '../components/FuelConsumptionForm'
import Reviews from '../components/Reviews'
import Footer from '../components/Footer'

function HomePage() {
  return (
    <div className="relative min-h-screen flex flex-col dark bg-background text-foreground">
      <div className="relative z-10">
        <Header />
        <main className="flex-1">
          <Hero />
          <FuelConsumptionForm />
          <Reviews />
        </main>
        <Footer />
      </div>
    </div>
  )
}

export default HomePage

