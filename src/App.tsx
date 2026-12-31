import { useEffect, useRef, useState } from 'react'

const tours = [
  { id: 'badrinath', title: 'Badrinath', place: 'Uttarakhand, India', region: 'Himalayas', duration: '6 days', detail: 'Follow the Alaknanda valley to the brightly painted shrine of Lord Vishnu, with time to explore the village of Mana and the river confluence at Devprayag.', stops: ['Haridwar and Devprayag', 'Badrinath Darshan', 'Mana village'] },
  { id: 'muktinath', title: 'Muktinath', place: 'Mustang, Nepal', region: 'Nepal', duration: '7 days', detail: 'Journey through Nepal to the sacred Muktinath shrine in the Mustang region, a place of worship for both Hindu and Buddhist pilgrims.', stops: ['Kathmandu', 'Pokhara and Jomsom', 'Muktinath Darshan'] },
  { id: 'panch-dwaraka', title: 'Panch Dwaraka', place: 'Gujarat & Rajasthan, India', region: 'Western India', duration: '8 days', detail: 'Trace Krishna’s story through five sacred shrines across Gujarat and Rajasthan, from coastal Dwarka to the hill town of Nathdwara.', stops: ['Dwarkadhish and Bet Dwarka', 'Ranchhodraiji at Dakor', 'Shrinathji and Kankroli'] },
  { id: 'kedarnath', title: 'Kedarnath', place: 'Uttarakhand, India', region: 'Himalayas', duration: '6 days', detail: 'Travel into the Garhwal Himalayas to one of Lord Shiva’s twelve Jyotirlingas. The mountain trek is strenuous and plans depend on weather and temple access.', stops: ['Haridwar and Guptkashi', 'Gaurikund and the Kedarnath trek', 'Kedarnath Darshan'] },
  { id: 'south-india', title: 'South India Pilgrimage', place: 'Tamil Nadu, India', region: 'South India', duration: '7 days', detail: 'Discover richly carved gopurams and living temple traditions across Tamil Nadu, from Madurai’s Meenakshi temple to the shores of Rameswaram.', stops: ['Madurai Meenakshi Temple', 'Ramanathaswamy Temple, Rameswaram', 'Sri Ranganathaswamy Temple, Srirangam'] },
]
type Tour = (typeof tours)[number]
const departures = [
  { code: '1A', photo: 'ayodhya', location: 'Uttar Pradesh & Bihar', title: 'Sri Ayodhya & Gaya Yatra', start: '06 Mar 2027', end: '12 Mar 2027', price: '₹27,500', stops: ['Naimisharanyam', 'Ayodhya', 'Sraddham at Gaya', 'Kasi (Varanasi)', 'Allahabad', 'Chitrakoot', 'Drop at Lucknow'], note: '' },
  { code: '2B', photo: 'mustang', location: 'India & Nepal', title: 'Sri Mukthinath Yatra', start: '18 Mar 2027', end: '27 Mar 2027', price: '₹48,500', stops: ['Naimisharanyam', 'Ayodhya', 'Nandigram', 'Kandahi River Saligram (Mukthinath)', 'Kathmandu Jalnarayan', 'Return to Delhi'], note: 'Cost includes aeroplane charges' },
  { code: '3C', photo: 'kathmandu', location: 'From Kathmandu, Nepal', title: 'Sri Mukthinath Yatra', start: '22 Mar 2027', end: '26 Mar 2027', price: '₹46,500', stops: ['Kathmandu to Sri Mukthinath', 'Sri Mukthinath to Kathmandu'], note: '' },
  { code: '4D', photo: 'annapurna', location: 'India & Nepal', title: 'Sri Mukthinath Yatra', start: '04 Apr 2027', end: '13 Apr 2027', price: '₹48,500', stops: ['Naimisharanyam', 'Ayodhya', 'Nandigram', 'Kandahi River Saligram (Mukthinath)', 'Kathmandu Jalnarayan', 'Return to Delhi'], note: 'Cost includes aeroplane charges' },
  { code: '5E', photo: 'bhaktapur', location: 'From Kathmandu, Nepal', title: 'Sri Mukthinath Yatra', start: '08 Apr 2027', end: '12 Apr 2027', price: '₹46,500', stops: ['Kathmandu to Sri Mukthinath', 'Sri Mukthinath to Kathmandu'], note: '' },
  { code: '6F', photo: 'vrindavan', location: 'Uttar Pradesh', title: 'Sri Krishna Kshetram Yatra', start: '17 Apr 2027', end: '20 Apr 2027', price: '₹14,500', stops: ['Mathura', 'Govardhan', 'Gokulam', 'Vrindavanam', 'Nandi Gaon'], note: '' },
  { code: '7G', photo: 'panch-dwaraka', location: 'Rajasthan & Gujarat', title: 'Sri Panch Dwarka Yatra', start: '21 Apr 2027', end: '28 Apr 2027', price: '₹26,000', stops: ['Delhi', 'Pushkar', 'Kankroli', 'Nath-Dwarka', 'Dakor', 'Dwarka', 'Dwarkadish Temple', 'Bet Dwarka', 'Somnath / Prabhas Tirth', 'Drop at Ahmedabad'], note: 'Deluxe 2x2 A/C bus and accommodation' },
]
const links = [['Home', 'home'], ['Search', 'search'], ['Tour', 'tour'], ['About', 'about']]
const regions = ['All destinations', 'Himalayas', 'Nepal', 'Western India', 'South India']

const paths = {
  arrow: 'M5 12h14m-6-6 6 6-6 6',
  diagonal: 'M6 18 18 6M8 6h10v10',
  down: 'M12 4v15m-6-6 6 6 6-6',
  pin: 'M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0ZM14.5 10a2.5 2.5 0 1 0-5 0 2.5 2.5 0 0 0 5 0Z',
  search: 'm21 21-4.5-4.5M19 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z',
  close: 'm6 6 12 12M18 6 6 18',
  calendar: 'M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm-2 5h18M8 3v4m8-4v4',
  sun: 'M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42m0-14.14-1.42 1.42M6.35 17.65l-1.42 1.42M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
  moon: 'M20.9 13.3A9 9 0 0 1 10.7 3.1 9 9 0 1 0 20.9 13.3Z',
}

function Icon({ name, size = 20 }: { name: keyof typeof paths; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]} /></svg>
}

function Temple({ size = 25 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 27h24M7 23h18v4H7zm3 0v-5h12v5m-10-5v-5h8v5m-6-5V9h4v4m-2-4V4l5 2-5 2m-1 19v-4h2v4" /></svg>
}

function Image({ name, className = '', eager = false }: { name: string; className?: string; eager?: boolean }) {
  const [failed, setFailed] = useState(false)
  return failed
    ? <div className={`grid place-items-center bg-[radial-gradient(ellipse_at_top_right,#454250,#1c1d23_65%)] ${className}`} role="img" aria-label="Destination image unavailable"><span className="text-peach"><Temple size={42} /></span></div>
    : <img className={className} src={`/yatra/${name}.webp`} alt="" loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : 'auto'} onError={() => setFailed(true)} />
}

const shell = 'mx-auto w-full max-w-[1440px] px-5 sm:px-10 lg:px-[6.1%]'
const eyebrow = 'flex items-center gap-3 text-sm font-bold tracking-[0.19em] uppercase text-peach'

function Wordmark() {
  return <span className="hidden text-[14px] leading-[1.05] font-extrabold tracking-[0.13em] sm:block">SRINIVASA<br />YATRA</span>
}

function Hero() {
  return (
    <section id="home" className="landscape relative isolate overflow-hidden bg-[#061730] text-white">
      <div className="mountains absolute inset-0 -z-10">
        <Image name="sunrise" eager className="size-full object-cover object-[65%_center] sm:object-center" />
      </div>
      <h1 className="hero-title absolute left-1/2 -translate-x-1/2 -translate-y-1/2 text-center font-hero font-normal" aria-label="Srinivasa Yatra">
        <svg viewBox="0 0 1000 420" className="w-full overflow-visible" textAnchor="middle" aria-hidden="true">
          <text className="poster-print" x="500" y="278" fontSize="273" letterSpacing="-5" textLength="920" lengthAdjust="spacingAndGlyphs" fill="currentColor">SRINIVASA</text>
          <g transform="rotate(-8 500 300)" className="poster-script">
            <text x="485" y="350" fontSize="198" textLength="412" lengthAdjust="spacingAndGlyphs" fill="currentColor">Yatra</text>
            <path d="M342 387 Q525 356 767 380 Q793 384 774 388 Q574 373 347 397 Q326 398 342 387Z" fill="currentColor" />
          </g>
        </svg>
      </h1>
      <a href="#tour" className="hero-link absolute left-1/2 inline-flex -translate-x-1/2 items-center gap-3 rounded-full border border-white/45 bg-black/30 px-6 py-3.5 text-sm font-bold whitespace-nowrap text-white backdrop-blur-md transition-colors hover:bg-white hover:text-black">2027 Yatra schedule <Icon name="down" size={17} /></a>
      <div className={`${shell} absolute inset-x-0 bottom-[4svh] flex items-center justify-between text-white`}>
        <span className="flex items-center gap-2 text-sm font-medium drop-shadow-md"><Icon name="pin" size={17} /> Kedarnath, Uttarakhand</span>
      </div>
    </section>
  )
}

function TourGallery({ open }: { open: (tour: Tour) => void }) {
  const [active, setActive] = useState(0)
  const touch = useRef(0)
  const step = (direction: number) => setActive(i => (i + direction + tours.length) % tours.length)
  return (
    <div className="mt-10" role="region" aria-label="Featured pilgrimages" aria-roledescription="carousel" onKeyDown={event => {
      if (event.key === 'ArrowLeft') step(-1)
      if (event.key === 'ArrowRight') step(1)
    }}>
      <div className="fan relative touch-pan-y" onTouchStart={event => { touch.current = event.touches[0].clientX }} onTouchEnd={event => {
        const dx = event.changedTouches[0].clientX - touch.current
        if (Math.abs(dx) > 45) step(dx > 0 ? -1 : 1)
      }}>
        {tours.map((tour, i) => {
          const slot = (i - active + 7) % 5 - 2
          return <button key={tour.id} data-slot={slot} tabIndex={slot ? -1 : 0} aria-label={slot ? `Show ${tour.title}` : `View ${tour.title} itinerary`} onClick={() => slot ? setActive(i) : open(tour)} className="fan-card absolute top-0 left-1/2 cursor-pointer overflow-hidden rounded-3xl border border-white/30 bg-black text-left text-white shadow-xl">
            <Image name={tour.id} className="absolute inset-0 size-full object-cover" />
            <span className="absolute inset-0 bg-linear-to-t from-black/95 via-black/5 to-transparent" />
            <span className="absolute inset-x-0 bottom-0 grid gap-2 p-5 sm:p-7">
              <span className="text-2xl leading-tight font-bold tracking-tight sm:text-3xl">{tour.title}</span>
              <span className="flex items-center gap-2 text-sm"><Icon name="pin" size={16} />{tour.place}</span>
              <span className="mt-2 flex items-center gap-2 text-sm font-bold text-apricot">View itinerary <Icon name="diagonal" size={16} /></span>
            </span>
          </button>
        })}
      </div>
      <div className="mt-6 flex items-center justify-center gap-5">
        <button onClick={() => step(-1)} aria-label="Previous pilgrimage" className="grid size-11 rotate-180 cursor-pointer place-items-center rounded-full border border-ivory/30 hover:text-peach"><Icon name="arrow" /></button>
        <span aria-live="polite" className="text-sm font-bold tabular-nums"><span className="sr-only">{tours[active].title}, </span>0{active + 1} <span className="text-mist">/ 05</span></span>
        <button onClick={() => step(1)} aria-label="Next pilgrimage" className="grid size-11 cursor-pointer place-items-center rounded-full border border-ivory/30 hover:text-peach"><Icon name="arrow" /></button>
      </div>
    </div>
  )
}

function TourCard({ tour, open }: { tour: Tour; open: () => void }) {
  return (
    <article className="group overflow-hidden rounded-[1.35rem] border border-ivory/12 bg-card">
      <div className="relative aspect-[1.65] overflow-hidden bg-[#24232a]">
        <Image name={tour.id} className="size-full object-cover transition-transform duration-700 group-hover:scale-105" />
        <span className="absolute top-4 left-4 rounded-full border border-ivory/20 bg-[#141317] px-3 py-1.5 text-xs font-bold tracking-wider text-white uppercase">{tour.region}</span>
      </div>
      <div className="p-5 sm:p-6">
        <p className="flex items-center gap-2 text-sm text-mist"><Icon name="pin" size={16} />{tour.place}</p>
        <h3 className="mt-2 text-2xl font-extrabold tracking-tight">{tour.title}</h3>
        <div className="mt-4 flex items-center justify-between gap-2 border-t border-ivory/12 pt-3">
          <span className="text-sm text-mist">{tour.duration} · Sample</span>
          <button onClick={open} aria-label={`View ${tour.title} itinerary`} className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full px-2 text-sm font-bold text-peach hover:text-ivory">View itinerary <Icon name="diagonal" size={16} /></button>
        </div>
      </div>
    </article>
  )
}

function App() {
  const [section, setSection] = useState(() => window.location.hash.slice(1) || 'home')
  const [lightMode, setLightMode] = useState(false)
  const [region, setRegion] = useState(regions[0])
  const [query, setQuery] = useState('')
  const [selectedTour, setSelectedTour] = useState<Tour | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const dialogTitle = useRef<HTMLHeadingElement>(null)
  const opener = useRef<HTMLElement | null>(null)
  const visibleTours = tours.filter((tour) => (region === regions[0] || tour.region === region)
    && `${tour.title} ${tour.place} ${tour.region} ${tour.id === 'muktinath' ? 'mukthinath' : ''}`.toLowerCase().includes(query.trim().toLowerCase()))

  useEffect(() => {
    const sections = links.map(([, id]) => document.getElementById(id)!)
    const update = () => {
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
      const marker = Math.max(104, window.innerHeight * 0.35)
      let active = 'home'
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= marker) active = section.id
      }
      setSection(atEnd ? 'about' : active)
    }
    const observer = new ResizeObserver(update)
    sections.forEach(section => observer.observe(section))
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  useEffect(() => {
    if (!selectedTour) return
    if (!dialog.current?.open) dialog.current?.showModal()
    dialogTitle.current?.focus()
  }, [selectedTour])

  function showDetails(tour: Tour) {
    opener.current = document.activeElement as HTMLElement
    setSelectedTour(tour)
  }

  return (
    <div data-theme={lightMode ? 'light' : 'dark'} className="overflow-x-clip bg-ink text-ivory">
      <a href="#main-content" className="sr-only z-60 rounded-full bg-white px-5 py-3 text-black focus:not-sr-only focus:fixed focus:top-2 focus:left-2">Skip to content</a>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-40 mx-auto grid max-w-[1440px] grid-cols-[1fr_auto] items-center gap-2 px-3 py-4 sm:grid-cols-[1fr_auto_1fr] sm:px-5 sm:py-6 lg:px-[6.1%]">
        <nav aria-label="Main navigation" className="sm:col-start-2 pointer-events-auto flex items-center gap-0.5 rounded-full border border-white/70 bg-[#f8f5ef] p-1 text-[#211d1a] shadow-[0_8px_36px_#0003] sm:gap-1">
          {links.map(([label, id]) => <a key={id} href={`#${id}`} aria-current={section === id ? 'location' : undefined} className={`grid min-h-11 flex-1 place-items-center rounded-full px-1 text-sm font-bold transition-colors sm:px-4 md:px-5 ${section === id ? 'bg-[#211d1a] text-white' : 'hover:bg-[#e9dfd4]'}`}>{label}</a>)}
        </nav>
        <div className="flex items-center justify-self-end gap-2">
          <a href="#tour" className="pointer-events-auto hidden min-h-11 items-center gap-2 rounded-full border border-ivory/35 bg-card/90 px-4 text-sm font-bold text-ivory backdrop-blur-md hover:border-peach md:inline-flex">Plan a Yatra <Icon name="diagonal" size={16} /></a>
          <button type="button" onClick={() => setLightMode((value) => !value)} aria-label="Light mode" aria-pressed={lightMode} className="pointer-events-auto grid size-11 cursor-pointer place-items-center rounded-full border border-ivory/25 bg-card/90 text-ivory backdrop-blur-md hover:border-peach"><Icon name={lightMode ? 'moon' : 'sun'} size={20} /></button>
        </div>
      </header>

      <main id="main-content">
        <Hero />

        <section id="search" className={`${shell} scroll-mt-21 py-16 sm:scroll-mt-24 sm:py-22`}>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className={eyebrow}><span className="h-px w-7 bg-peach" /> Explore our yatras</p>
              <h2 className="mt-4 font-display text-[clamp(2.65rem,6vw,5.2rem)] leading-none font-extrabold tracking-[-0.075em]">Sacred <em className="font-serif font-normal tracking-[-0.06em] text-peach">journeys.</em></h2>
            </div>
            <p className="max-w-[320px] text-sm leading-relaxed text-mist sm:text-base">From Himalayan shrines to the temple towns of the south, explore the routes we organise.</p>
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2" aria-label="Filter by region">
              {regions.map((value) => <button key={value} type="button" aria-pressed={region === value} onClick={() => setRegion(value)} className={`min-h-11 cursor-pointer rounded-full border px-4 text-sm font-semibold transition-colors ${region === value ? 'border-apricot bg-apricot text-[#21140f]' : 'border-ivory/20 text-mist hover:border-peach hover:text-ivory'}`}>{value}</button>)}
            </div>
            <label className="flex min-h-11 w-full items-center gap-2 rounded-full border border-ivory/20 px-4 text-mist focus-within:border-peach sm:w-auto"><Icon name="search" size={18} /><span className="sr-only">Search destinations</span><input type="search" placeholder="Search destinations" value={query} onChange={(e) => setQuery(e.target.value)} className="min-h-11 w-full bg-transparent text-sm text-ivory placeholder:text-mist sm:w-40" /></label>
          </div>
          <p aria-live="polite" className="sr-only">{visibleTours.length} {visibleTours.length === 1 ? 'journey' : 'journeys'} found</p>
          {visibleTours.length === tours.length ? <TourGallery open={showDetails} /> : visibleTours.length > 0 ? <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visibleTours.map((tour) => <TourCard key={tour.id} tour={tour} open={() => showDetails(tour)} />)}
          </div> : <div className="mt-6 rounded-2xl border border-ivory/17 p-8"><p>No journeys match your search.</p><button onClick={() => { setQuery(''); setRegion(regions[0]) }} className="mt-2 min-h-11 cursor-pointer font-semibold text-peach underline">Clear filters</button></div>}
        </section>

        <section id="tour" className="scroll-mt-21 border-y border-ivory/12 bg-band py-16 sm:scroll-mt-24 sm:py-22">
          <div className={shell}>
            <p className={eyebrow}><span className="h-px w-7 bg-peach" /> March & April 2027</p>
            <h2 className="mt-4 font-display text-4xl font-extrabold tracking-[-0.065em] sm:text-6xl">Live <em className="font-serif font-normal text-peach">tours.</em></h2>
            <p className="mt-4 text-mist">Prices are per person. All returns are in the morning.</p>
            <div className="mt-8 grid items-start gap-6 md:grid-cols-2 xl:grid-cols-3">
              {departures.map(trip => (
                <details key={trip.code} className="group rounded-[2rem] border border-ivory/10 bg-card p-3 shadow-[0_10px_32px_#00000012] transition-shadow hover:shadow-[0_14px_36px_#0002] sm:p-4">
                  <summary className="cursor-pointer list-none rounded-3xl [&::-webkit-details-marker]:hidden">
                    <span className="relative flex aspect-[1.35] min-h-60 flex-col justify-between overflow-hidden rounded-[1.35rem] bg-black p-4 text-white">
                      <Image name={trip.photo} className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-105" />
                      <span className="absolute inset-0 bg-linear-to-t from-black/90 via-black/20 to-transparent" />
                      <span className="relative self-end rounded-full bg-white/90 px-3 py-1.5 text-xs font-bold text-black shadow-sm backdrop-blur-sm">Tour {trip.code}</span>
                      <span className="relative grid gap-1">
                        <span className="text-xl leading-tight font-bold tracking-tight">{trip.title}</span>
                        <span className="flex items-center gap-1.5 text-sm"><Icon name="pin" size={15} />{trip.location}</span>
                      </span>
                    </span>
                    <span className="flex flex-wrap justify-between gap-2 border-b border-ivory/10 px-2 py-5 text-xs text-mist">
                      {[[trip.start, 'Departure'], [trip.end, 'Return'], [trip.price, 'Per person']].map(([value, label]) => (
                        <span className="grid gap-1" key={label}><strong className="text-sm text-ivory">{value}</strong>{label}</span>
                      ))}
                    </span>
                    <span className="mx-auto mt-3 flex min-h-11 w-fit items-center gap-2 rounded-full bg-ivory/5 px-5 text-sm font-bold transition-colors group-hover:bg-ivory/10">
                      <span className="group-open:hidden">Tour Details</span><span className="hidden group-open:inline">Hide Details</span>
                      <span className="transition-transform group-open:rotate-180"><Icon name="down" size={16} /></span>
                    </span>
                  </summary>
                  <div className="px-3 pt-4 pb-5">
                    <h3 className="font-bold">Itinerary</h3>
                    <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-mist marker:text-peach">
                      {trip.stops.map(stop => <li key={stop} className="pl-1">{stop}</li>)}
                    </ol>
                    {trip.note && <p className="mt-3 text-sm font-semibold text-peach">{trip.note}</p>}
                  </div>
                </details>
              ))}
            </div>
            <div className="mt-8 grid gap-7 text-mist sm:grid-cols-2 sm:gap-12">
              <div>
                <h3 className="mb-2 text-xl font-bold text-ivory">What’s included</h3>
                <p>Accommodation, travel by deluxe 2×2 push-back A/C bus, coffee, tea, milk, and breakfast, lunch and dinner prepared by Sri Vaishnava cooks.</p>
                <p className="mt-2 text-sm">A/C operates between Delhi and Rishikesh in both directions.</p>
              </div>
              <div>
                <h3 className="mb-2 text-xl font-bold text-ivory">Delhi boarding point</h3>
                <p>Sri Venkateswara Temple (Balaji Mandir), Sector 3, R.K. Puram, New Delhi 110022</p>
                <p className="mt-2 text-sm">Tours 3C and 5E start in Kathmandu.</p>
                <a href="#about" className="mt-3 inline-flex items-center gap-2 font-bold text-peach hover:underline">Contact the organiser <Icon name="down" size={16} /></a>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className={`${shell} grid scroll-mt-21 gap-9 py-16 sm:scroll-mt-24 sm:py-22 lg:grid-cols-[1.2fr_1fr] lg:gap-16`}>
          <div>
            <p className={eyebrow}><span className="h-px w-7 bg-peach" /> About us</p>
            <h2 className="mt-4 max-w-xl font-display text-[clamp(2.6rem,5vw,4.7rem)] leading-[1] font-extrabold tracking-[-0.075em]">Pilgrimage, planned with <em className="font-serif font-normal tracking-[-0.06em] text-peach">care.</em></h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-mist">Since 2000, Srinivasa Yatra has organised group pilgrimages across India and Nepal. We arrange accommodation, room bookings and sightseeing, with personalised care and warm hospitality.</p>
            <p className="mt-4 max-w-xl leading-relaxed text-mist">With the blessings of Lord Badrinarayana, we invite you to join us on pilgrimage to Mukthinath in Nepal and Sri Badrikasramam in 2027.</p>
            <p className="mt-6 font-serif text-xl text-peach italic">Om Namo Narayana</p>
          </div>
          <aside className="flex flex-wrap items-start gap-5 rounded-[1.4rem] border border-ivory/12 bg-card p-6 sm:p-8" aria-label="Organiser and contact">
            <img src="/yatra/organiser.webp" alt="Sri M.R.C. Narasimhan, tour organiser" width="400" height="508" loading="lazy" className="h-auto w-28 shrink-0 rounded-2xl sm:w-32" />
            <div className="min-w-0 flex-1 basis-48">
              <p className="text-sm font-bold tracking-wider text-peach uppercase">Your organiser</p>
              <h3 className="mt-2 text-2xl font-bold tracking-tight">Sri M.R.C. Narasimhan</h3>
              <p className="mt-2 text-sm leading-relaxed text-mist">Sunil &amp; Brothers</p>
              <address className="mt-4 grid gap-2 text-sm text-mist not-italic">
                {['+91 98107 86366', '+91 98688 99986', '+91 94860 62073'].map(phone => <a key={phone} className="w-fit font-semibold text-ivory hover:underline" href={`tel:${phone.replaceAll(' ', '')}`}>{phone}</a>)}
                <a className="break-all text-peach hover:underline" href="mailto:asrinivasayatra@gmail.com">asrinivasayatra@gmail.com</a>
                <p className="mt-1 leading-relaxed">SRA-2D, Shipra Riviera, Indirapuram, Ghaziabad, U.P. 201010</p>
              </address>
            </div>
          </aside>
        </section>
      </main>

      <footer className="border-t border-ivory/12">
        <div className={`${shell} flex flex-wrap items-center justify-between gap-5 py-7`}>
          <a href="#home" aria-label="Srinivasa Yatra home" className="inline-flex min-h-11 items-center gap-3"><Wordmark /><span className="text-sm font-bold sm:hidden">SRINIVASA YATRA</span></a>
          <p className="text-sm text-mist">© {new Date().getFullYear()} Srinivasa Yatra</p>
          <a href="#home" className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-peach hover:text-ivory">Back to top <Icon name="diagonal" size={16} /></a>
        </div>
      </footer>

      <dialog ref={dialog} aria-labelledby="dialog-title" className="m-auto max-h-[calc(100dvh-2rem)] w-[min(32rem,calc(100%-2rem))] overflow-auto rounded-[1.4rem] border border-ivory/18 bg-panel p-6 text-ivory backdrop:bg-[#08070bc9] sm:p-8" onClose={() => { setSelectedTour(null); opener.current?.focus() }} onClick={(event) => { if (event.target === event.currentTarget) { const box = event.currentTarget.getBoundingClientRect(); if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) event.currentTarget.close() } }}>
        {selectedTour && <>
          <div className="flex items-start justify-between gap-3">
            <div><p className="text-sm font-bold tracking-wider text-peach uppercase">Sample itinerary</p><h2 ref={dialogTitle} tabIndex={-1} id="dialog-title" className="mt-2 text-3xl font-extrabold tracking-tight">{selectedTour.title}</h2></div>
            <button type="button" aria-label="Close dialog" onClick={() => dialog.current?.close()} className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border border-ivory/25 hover:text-peach"><Icon name="close" /></button>
          </div>
          <p className="mt-5 text-mist">{selectedTour.detail}</p>
          <p className="mt-5 font-bold">{selectedTour.duration} · Suggested highlights</p>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-mist">{selectedTour.stops.map((stop) => <li key={stop}>{stop}</li>)}</ol>
        </>}
      </dialog>
    </div>
  )
}

export default App
