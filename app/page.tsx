"use client"

import Header from "@/components/header"
import Hero from "@/components/hero"
import Products from "@/components/products"
import Story from "@/components/story"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Products />
      <Story />
      <Footer />
    </main>
  )
}
