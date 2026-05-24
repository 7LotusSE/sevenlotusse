import { createFileRoute } from '@tanstack/react-router'
import {
  ArrowRight,
  Compass,
  Hotel,
  MapPinned,
  Palmtree,
  Ship,
  Sparkles,
  Waves,
} from 'lucide-react'

export const Route = createFileRoute('/')({
  component: SevenLotusWebsite,
})

const destinations = [
  {
    name: 'Thailand',
    image:
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1400&auto=format&fit=crop',
    description:
      'Luxury beach escapes, wellness sanctuaries, culinary journeys, and curated cultural experiences throughout Thailand.',
  },
  {
    name: 'Japan',
    image:
      'https://images.unsplash.com/photo-1528164344705-47542687000d?q=80&w=1400&auto=format&fit=crop',
    description:
      'Refined journeys blending tradition and modern elegance, from Kyoto ryokans to contemporary luxury in Tokyo.',
  },
  {
    name: 'Vietnam',
    image:
      'https://images.unsplash.com/photo-1528127269322-539801943592?q=80&w=1400&auto=format&fit=crop',
    description:
      'Immersive cultural adventures, boutique river cruises, and sophisticated city-to-coast itineraries.',
  },
  {
    name: 'Greece & Croatia',
    image:
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1400&auto=format&fit=crop',
    description:
      'Iconic island-hopping itineraries featuring private yacht experiences, charming villages, and coastal elegance.',
  },
]

const travelCategories = [
  {
    title: 'Luxury Island Escapes',
    icon: Waves,
    text: 'Tailored journeys to private villas, hidden beaches, boutique island resorts, and luxury cruises throughout Asia and the Mediterranean.',
  },
  {
    title: 'Cultural Journeys',
    icon: MapPinned,
    text: 'Meaningful experiences connecting travelers with local traditions, cuisine, history, and authentic cultural encounters.',
  },
  {
    title: 'Wellness Retreats',
    icon: Sparkles,
    text: 'Curated wellness escapes featuring spa retreats, mindfulness experiences, holistic healing, and luxury wellness resorts.',
  },
]

const hiddenGems = [
  'Koh Yao Noi, Thailand',
  'Naoshima Island, Japan',
  'Lan Ha Bay, Vietnam',
  'Paros, Greece',
  'Korcula, Croatia',
  'Chiang Rai, Thailand',
]

const popularAttractions = [
  'Phi Phi Islands',
  'Kyoto Temples',
  'Ha Long Bay',
  'Santorini Sunset Cruises',
  'Dubrovnik Old Town',
  'Bangkok Riverside Dining',
]

const planningItems = [
  { label: 'Custom Itinerary Design', icon: Compass },
  { label: 'Luxury Hotels & Villas', icon: Hotel },
  { label: 'Private Transfers & Concierge', icon: Ship },
  { label: 'Cultural Experiences & Wellness', icon: Palmtree },
]

function SevenLotusWebsite() {
  return (
    <main className="min-h-screen bg-[#f8f4ef] text-[#2d2a26] font-serif">
      <section className="relative min-h-[92vh] overflow-hidden bg-[#efe5d8]">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1528181304800-259b08848526?q=80&w=2200&auto=format&fit=crop"
            alt="Longtail boats on a calm Thai coastline"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#211d19]/85 via-[#211d19]/48 to-[#211d19]/10" />
          <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#f8f4ef] to-transparent" />
        </div>

        <div className="relative mx-auto flex min-h-[92vh] max-w-7xl flex-col px-6 py-8">
          <nav className="flex items-center justify-between text-white">
            <span className="text-xl tracking-[0.18em]">Seven Lotus</span>
            <a
              href="#contact"
              className="rounded-full border border-white/50 px-5 py-3 text-sm tracking-wide transition hover:bg-white hover:text-[#2d2a26] focus:outline-none focus:ring-2 focus:ring-white"
            >
              Consultation
            </a>
          </nav>

          <div className="grid flex-1 items-center gap-10 py-20 lg:grid-cols-[1.06fr_0.94fr]">
            <div className="max-w-3xl text-white">
              <p className="mb-5 text-xs uppercase tracking-[0.38em] text-[#e3c59e]">
                Canadian Boutique Travel Company
              </p>
              <h1 className="max-w-4xl text-5xl font-light leading-[1.02] md:text-7xl lg:text-8xl">
                Seven Lotus
                <span className="block italic text-[#e3c59e]">
                  Signature Escapes
                </span>
              </h1>
              <p className="mt-8 max-w-2xl text-lg leading-8 text-[#f7efe6] md:text-xl">
                Curated luxury journeys throughout Thailand, Japan, Vietnam,
                Greece, and Croatia, designed for travelers seeking cultural
                depth, refined comfort, and calm planning.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <a
                  href="#destinations"
                  className="inline-flex items-center gap-3 rounded-full bg-[#d2b48c] px-7 py-4 text-sm tracking-wide text-[#211d19] transition hover:-translate-y-0.5 hover:bg-[#f0d6ad] focus:outline-none focus:ring-2 focus:ring-[#f0d6ad]"
                >
                  Explore Destinations <ArrowRight size={18} />
                </a>
                <a
                  href="#contact"
                  className="rounded-full border border-white/45 px-7 py-4 text-sm tracking-wide text-white transition hover:bg-white hover:text-[#211d19] focus:outline-none focus:ring-2 focus:ring-white"
                >
                  Begin Your Journey
                </a>
              </div>
            </div>

            <div className="hidden grid-cols-2 gap-5 lg:grid">
              {destinations.map((destination, index) => (
                <div
                  key={destination.name}
                  className={`group overflow-hidden rounded-[1.5rem] bg-white/10 shadow-2xl ${
                    index === 1 ? 'mt-12' : index === 2 ? '-mt-12' : ''
                  }`}
                >
                  <img
                    src={destination.image}
                    alt={`${destination.name} travel scene`}
                    className="h-72 w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-16 px-6 py-24 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div className="overflow-hidden rounded-[1.5rem] shadow-2xl">
          <img
            src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1400&auto=format&fit=crop"
            alt="Portrait of a travel professional"
            className="h-[520px] w-full object-cover"
          />
        </div>
        <div>
          <p className="mb-4 text-xs uppercase tracking-[0.35em] text-[#8a6d4b]">
            Founder Biography
          </p>
          <h2 className="mb-8 text-4xl font-light leading-tight lg:text-5xl">
            Crafted by a Travel Professional with a Passion for Asia
          </h2>
          <div className="space-y-6 text-lg leading-8 text-[#4f4b45]">
            <p>
              Founded by Rose McCourt, Seven Lotus Signature Escapes blends
              refined travel design with authentic cultural connection.
            </p>
            <p>
              Originally from Thailand and now based in Canada, Rose brings
              over 17 years of hospitality and luxury travel experience,
              including work with renowned wellness resorts, luxury hotels,
              destination weddings, and international travel events.
            </p>
            <p>
              Her background in both Southeast Asia and North America allows
              her to curate journeys that combine comfort, cultural depth, and
              peace of mind for discerning travelers.
            </p>
          </div>
        </div>
      </section>

      <section id="destinations" className="bg-white px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 max-w-3xl">
            <p className="mb-4 text-xs uppercase tracking-[0.35em] text-[#8a6d4b]">
              Signature Destinations
            </p>
            <h2 className="text-4xl font-light leading-tight lg:text-5xl">
              Curated Luxury Across Asia & Coastal Europe
            </h2>
          </div>
          <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-4">
            {destinations.map((destination) => (
              <article
                key={destination.name}
                className="group overflow-hidden rounded-[1.5rem] bg-[#f8f4ef] shadow-lg transition hover:-translate-y-1 hover:shadow-2xl"
              >
                <img
                  src={destination.image}
                  alt={`${destination.name} destination`}
                  className="h-56 w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="p-7">
                  <h3 className="mb-4 text-2xl text-[#8a6d4b]">
                    {destination.name}
                  </h3>
                  <p className="leading-7 text-[#4f4b45]">
                    {destination.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="mb-16 max-w-3xl">
          <p className="mb-4 text-xs uppercase tracking-[0.35em] text-[#8a6d4b]">
            Travel Collections
          </p>
          <h2 className="text-4xl font-light leading-tight lg:text-5xl">
            Tailored Experiences for Every Style of Traveler
          </h2>
        </div>
        <div className="grid gap-8 lg:grid-cols-3">
          {travelCategories.map((category) => {
            const Icon = category.icon
            return (
              <article
                key={category.title}
                className="rounded-[1.5rem] border border-[#e4d5c3] bg-gradient-to-b from-[#efe5d8] to-[#fdfaf6] p-9 shadow-xl"
              >
                <Icon className="mb-8 text-[#8a6d4b]" size={34} />
                <h3 className="mb-5 text-3xl font-light text-[#8a6d4b]">
                  {category.title}
                </h3>
                <p className="mb-8 leading-8 text-[#4f4b45]">
                  {category.text}
                </p>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 border-b border-[#8a6d4b] pb-1 text-sm uppercase tracking-widest text-[#8a6d4b]"
                >
                  Discover More <ArrowRight size={16} />
                </a>
              </article>
            )
          })}
        </div>
      </section>

      <section className="bg-[#2d2a26] px-6 py-24 text-white">
        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="mb-4 text-xs uppercase tracking-[0.35em] text-[#d2b48c]">
              Popular Places in Asia
            </p>
            <h2 className="mb-8 text-4xl font-light leading-tight lg:text-5xl">
              Explore Timeless Destinations Filled with Beauty & Culture
            </h2>
            <p className="text-lg leading-8 text-[#e5ddd4]">
              From the tropical islands of Thailand and ancient temples in
              Japan to coastal landscapes and culinary treasures in Vietnam, each
              destination is selected for travelers seeking memorable and
              meaningful journeys.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-5">
            {[
              'https://images.unsplash.com/photo-1492571350019-22de08371fd3?q=80&w=1200&auto=format&fit=crop',
              'https://images.unsplash.com/photo-1549693578-d683be217e58?q=80&w=1200&auto=format&fit=crop',
              'https://images.unsplash.com/photo-1528127269322-539801943592?q=80&w=1200&auto=format&fit=crop',
              'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1200&auto=format&fit=crop',
            ].map((image, index) => (
              <img
                key={image}
                src={image}
                alt="Curated travel destination"
                className={`h-64 w-full rounded-[1.5rem] object-cover ${
                  index === 1 ? 'mt-8' : index === 2 ? '-mt-8' : ''
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-24 lg:grid-cols-2">
        <ExperienceList
          eyebrow="Hidden Gems"
          title="Places Beyond the Ordinary"
          items={hiddenGems}
        />
        <ExperienceList
          eyebrow="Popular Attractions"
          title="Signature Experiences Travelers Love"
          items={popularAttractions}
          tinted
        />
      </section>

      <section className="bg-white px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-16 max-w-4xl text-center">
            <p className="mb-4 text-xs uppercase tracking-[0.35em] text-[#8a6d4b]">
              Essential Planning
            </p>
            <h2 className="text-4xl font-light leading-tight lg:text-5xl">
              Refined Travel Planning with Personalized Guidance
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {planningItems.map((item) => {
              const Icon = item.icon
              return (
                <article
                  key={item.label}
                  className="rounded-[1.5rem] border border-[#efe5d8] p-8 text-center transition hover:shadow-xl"
                >
                  <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#efe5d8] text-[#8a6d4b]">
                    <Icon size={28} />
                  </div>
                  <h3 className="text-xl font-light leading-8">
                    {item.label}
                  </h3>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#2d2a26] px-6 py-24 text-white">
        <div className="mx-auto max-w-5xl text-center">
          <p className="mb-4 text-xs uppercase tracking-[0.35em] text-[#d2b48c]">
            Client Experience
          </p>
          <h2 className="mb-12 text-4xl font-light leading-tight lg:text-5xl">
            Journeys Designed with Meaning, Elegance & Care
          </h2>
          <figure className="rounded-[1.5rem] bg-white/10 p-10 backdrop-blur lg:p-14">
            <blockquote className="mb-8 text-2xl italic leading-10 text-[#f6efe7]">
              Every detail felt intentional and calm. The itinerary was
              beautifully balanced between luxury, culture, and personal
              discovery.
            </blockquote>
            <figcaption className="text-sm uppercase tracking-[0.3em] text-[#d2b48c]">
              Signature Escape Traveler
            </figcaption>
          </figure>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-5xl px-6 py-24 text-center">
        <p className="mb-4 text-xs uppercase tracking-[0.35em] text-[#8a6d4b]">
          Begin Your Journey
        </p>
        <h2 className="mb-8 text-4xl font-light leading-tight lg:text-6xl">
          Tailored Travel Designed Around You
        </h2>
        <p className="mx-auto mb-10 max-w-3xl text-lg leading-8 text-[#4f4b45]">
          Whether you dream of a luxury island escape, a meaningful cultural
          journey, or a restorative wellness retreat, Seven Lotus Signature
          Escapes creates elegant experiences tailored to your travel style.
        </p>
        <a
          href="mailto:hello@sevenlotus.example"
          className="inline-flex items-center gap-3 rounded-full bg-[#8a6d4b] px-10 py-5 tracking-wide text-white transition hover:-translate-y-0.5 hover:bg-[#755b3e] focus:outline-none focus:ring-2 focus:ring-[#8a6d4b] focus:ring-offset-2"
        >
          Schedule a Consultation <ArrowRight size={18} />
        </a>
      </section>
    </main>
  )
}

function ExperienceList({
  eyebrow,
  title,
  items,
  tinted = false,
}: {
  eyebrow: string
  title: string
  items: Array<string>
  tinted?: boolean
}) {
  return (
    <article
      className={`rounded-[1.5rem] p-10 shadow-xl ${
        tinted ? 'bg-[#efe5d8]' : 'bg-white'
      }`}
    >
      <p className="mb-4 text-xs uppercase tracking-[0.35em] text-[#8a6d4b]">
        {eyebrow}
      </p>
      <h3 className="mb-8 text-3xl font-light">{title}</h3>
      <div className="space-y-5">
        {items.map((item) => (
          <div
            key={item}
            className={`border-b pb-4 text-lg text-[#4f4b45] ${
              tinted ? 'border-[#d8c9b8]' : 'border-[#eee5dc]'
            }`}
          >
            {item}
          </div>
        ))}
      </div>
    </article>
  )
}
