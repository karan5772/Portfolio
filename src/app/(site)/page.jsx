import Navbar from '@/src/components/Navbar'
import Hero from '@/src/components/Hero'
import About from '@/src/components/About'
import Work from '@/src/components/Work'
import Experience from '@/src/components/Experience'
import Teaching from '@/src/components/Teaching'
import Education from '@/src/components/Education'
import Achievements from '@/src/components/Achievements'
import Contact from '@/src/components/Contact'
import Footer from '@/src/components/Footer'
import JsonLd from '@/src/seo/JsonLd'
import { portfolioSchema } from '@/src/seo/structuredData'

const TITLE = 'Karan Kumar | Applied AI & Full-Stack Developer'
const DESCRIPTION =
  'Applied AI and full-stack developer. I build and ship RAG apps, AI voice and agents, plus the web apps around them. Open to full-time, contract and freelance work.'

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: 'Karan Kumar',
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    creator: '@karankumar5772',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/og-image.png'],
  },
}

export default function Home() {
  return (
    <>
      <JsonLd data={portfolioSchema} />
      <Navbar />
      <Hero />
      <About />
      <Work />
      <Experience />
      <Teaching />
      <Education />
      <Achievements />
      <Contact />
      <Footer />
    </>
  )
}
