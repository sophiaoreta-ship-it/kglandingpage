import React, { useRef, useState, useEffect } from 'react'

// Hero matches Figma: Kings-gambit-landing-page → node 54-4420
// Prefer local assets so the page works without Figma MCP; optional MCP URLs below.
const ASSETS = {
  // Hero (local from public/assets/hero/)
  heroLogo: '/assets/hero/logo.png',
  heroCtaShapeSvg: '/assets/hero/play-now-shape.svg',
  heroCastlePng: 'http://localhost:3845/assets/49b9190ffd76b6466227d4cbf229533dd8e9e4f5.png',
  heroKingPng: '/assets/hero/king.png',
  googlePlayBadge: '/assets/hero/google-play.svg',
  googlePlayBadgeHero: '/assets/hero/google%20play.svg',
  appStoreBadge: '/assets/hero/app-store.svg',
  appStoreBadgeHero: '/assets/hero/appstore.svg',
  // Power Ups gameplay image (phone mock with power-up UI)
  powerUpsMockPng: '/assets/hero/power-up.png',
  queenTimeMockPng: '/assets/hero/queen-time.png', // Phone mock showing Queen Time gameplay
  royalFrenzyMockPng: '/assets/hero/royal-frenzy.png', // Phone mock showing Royal Frenzy gameplay
  royalFrenzyVideo: '/assets/hero/Frenzy.webm', // Royal Frenzy gameplay video
  combosMockPng: '/assets/hero/combos.png', // Phone mock showing Combos gameplay
  // Community
  communityKingPng: '/assets/community/character.png',
  socialX: '/assets/hero/Xlogo.svg',
  socialYoutube: '/assets/hero/youtube.svg',
  socialTikTok: '/assets/hero/tiktok%20logo.svg',
  socialInstagram: '/assets/hero/instagram%20logo.svg',
  socialDiscord: '/assets/hero/discordlogo.svg',
  // Footer (local so page works without Figma MCP)
  footerIconPng: '/assets/hero/appbutton.png',
  footerGooglePlay: '/assets/hero/google%20play.svg',
  footerAppStore: '/assets/hero/appstorebutton.svg',
  footerWhatsApp: '/assets/hero/whatsapp.svg',
  footerTelegram: '/assets/hero/tgbutton.svg',
  footerLink: '/assets/hero/chain.svg',
}

const ABOUT_VIDEO = {
  // Local video file (recommended) — put it in `public/assets/hero/`
  // Filename has spaces, so we URL-encode them.
  src: '/assets/hero/KG%20v0.2.0.mp4',
}

const FEATURE_SLIDES = [
  {
    id: 'powerups',
    bg: '#5DFFEC',
    title: 'POWER UPS',
    titleClass: 'kg-powerups-title',
    description:
      'Use power ups to escape danger, clear enemy waves, and turn losing moments into powerful comebacks',
    image: ASSETS.powerUpsMockPng,
    alt: 'Power ups gameplay',
    dotIndex: 0,
    light: true,
  },
  {
    id: 'royal-frenzy',
    bg: '#2a2a2a',
    title: 'ROYAL FRENZY',
    titleClass: 'kg-powerups-title',
    description:
      'Trigger it to empower your King and clear waves of enemy pieces in rapid succession.',
    image: ASSETS.royalFrenzyMockPng,
    video: ASSETS.royalFrenzyVideo,
    alt: 'Royal Frenzy gameplay',
    dotIndex: 1,
    light: false,
  },
  {
    id: 'queen-time',
    bg: '#1C002E',
    title: 'QUEEN TIME',
    titleClass: 'kg-powerups-title',
    description:
      'Capture a Queen to move freely like one across rows, columns, and diagonals for a short time.',
    image: ASSETS.queenTimeMockPng,
    alt: 'Queen Time gameplay',
    dotIndex: 2,
    light: false,
  },
  {
    id: 'combos',
    bg: '#1a1a1a',
    title: 'COMBOS',
    titleClass: 'kg-powerups-title',
    description:
      'Combos are triggered when the King captures three of the same piece — 3 Knights, 3 Bishops, or 3 Rooks.',
    image: ASSETS.combosMockPng,
    alt: 'Combos gameplay',
    dotIndex: 3,
    light: false,
  },
]

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <div className="overflow-x-hidden w-full max-w-[100vw] app-content-wrapper">
        <TopNav />
        <Hero />
        <About />
        <FeatureReel />
        <Community />
        <Footer />
        <BottomBar />
      </div>
    </div>
  )
}

function TopNav() {
  return (
    <header className="bg-[#ffbb00]">
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
        <div className="flex items-center justify-between py-4 font-digitalt text-[18px] sm:text-[24px] font-medium leading-6 text-[#392005]">
          <nav className="flex items-center gap-6 sm:gap-8">
            <a href="#about" className="transition-colors hover:text-black">
              ABOUT
            </a>
            <a href="#community" className="transition-colors hover:text-black">
              COMMUNITY
            </a>
            <a href="#download" className="transition-colors hover:text-black">
              DOWNLOAD
            </a>
          </nav>
          <a href="https://www.kingsgambit.fun/" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-black">
            PLAY NOW
          </a>
        </div>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section
      id="play"
      className="relative overflow-hidden min-h-screen"
      style={{
        backgroundImage:
          'linear-gradient(178.741deg, rgb(63, 217, 207) 3.4351%, rgb(74, 228, 194) 38.681%, rgb(218, 234, 128) 93.753%)',
      }}
    >
      {/* Castle + hills: full image visible, no cropping (contain + bottom) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          backgroundImage: 'url(/assets/hero/hero-background.png)',
          backgroundSize: 'contain',
          backgroundPosition: 'bottom center',
          backgroundRepeat: 'no-repeat',
        }}
      />

      {/* Cloud layer: looping drift left to right, staggered for continuous stream */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[1] overflow-hidden"
      >
        {/* Negative animation-delay = start partway through cycle so clouds are spread on load */}
        <div className="hero-cloud absolute left-0 w-[200px] sm:w-[260px] top-[10%] opacity-60" style={{ animationDelay: '0s' }}>
          <svg viewBox="0 0 120 50" className="h-full w-full" fill="white"><ellipse cx="30" cy="28" rx="26" ry="16" /><ellipse cx="62" cy="22" rx="32" ry="18" /><ellipse cx="92" cy="28" rx="24" ry="14" /></svg>
        </div>
        <div className="hero-cloud absolute left-0 w-[160px] sm:w-[200px] top-[28%] opacity-50" style={{ animationDelay: '-6.5s' }}>
          <svg viewBox="0 0 120 50" className="h-full w-full" fill="white"><ellipse cx="30" cy="28" rx="26" ry="16" /><ellipse cx="62" cy="22" rx="32" ry="18" /><ellipse cx="92" cy="28" rx="24" ry="14" /></svg>
        </div>
        <div className="hero-cloud absolute left-0 w-[180px] sm:w-[220px] top-[6%] opacity-55" style={{ animationDelay: '-13s' }}>
          <svg viewBox="0 0 120 50" className="h-full w-full" fill="white"><ellipse cx="30" cy="28" rx="26" ry="16" /><ellipse cx="62" cy="22" rx="32" ry="18" /><ellipse cx="92" cy="28" rx="24" ry="14" /></svg>
        </div>
        <div className="hero-cloud absolute left-0 w-[140px] sm:w-[180px] top-[32%] opacity-45" style={{ animationDelay: '-19s' }}>
          <svg viewBox="0 0 120 50" className="h-full w-full" fill="white"><ellipse cx="30" cy="28" rx="26" ry="16" /><ellipse cx="62" cy="22" rx="32" ry="18" /><ellipse cx="92" cy="28" rx="24" ry="14" /></svg>
        </div>
        <div className="hero-cloud absolute left-0 w-[220px] sm:w-[280px] top-[18%] opacity-50" style={{ animationDelay: '-26s' }}>
          <svg viewBox="0 0 120 50" className="h-full w-full" fill="white"><ellipse cx="30" cy="28" rx="26" ry="16" /><ellipse cx="62" cy="22" rx="32" ry="18" /><ellipse cx="92" cy="28" rx="24" ry="14" /></svg>
        </div>
        <div className="hero-cloud absolute left-0 w-[170px] sm:w-[210px] top-[4%] opacity-55" style={{ animationDelay: '-32s' }}>
          <svg viewBox="0 0 120 50" className="h-full w-full" fill="white"><ellipse cx="30" cy="28" rx="26" ry="16" /><ellipse cx="62" cy="22" rx="32" ry="18" /><ellipse cx="92" cy="28" rx="24" ry="14" /></svg>
        </div>
        <div className="hero-cloud absolute left-0 w-[150px] sm:w-[190px] top-[24%] opacity-48" style={{ animationDelay: '-39s' }}>
          <svg viewBox="0 0 120 50" className="h-full w-full" fill="white"><ellipse cx="30" cy="28" rx="26" ry="16" /><ellipse cx="62" cy="22" rx="32" ry="18" /><ellipse cx="92" cy="28" rx="24" ry="14" /></svg>
        </div>
        <div className="hero-cloud absolute left-0 w-[180px] sm:w-[230px] top-[8%] opacity-55" style={{ animationDelay: '-3s' }}>
          <svg viewBox="0 0 120 50" className="h-full w-full" fill="white"><ellipse cx="30" cy="28" rx="26" ry="16" /><ellipse cx="62" cy="22" rx="32" ry="18" /><ellipse cx="92" cy="28" rx="24" ry="14" /></svg>
        </div>
        <div className="hero-cloud absolute left-0 w-[140px] sm:w-[180px] top-[26%] opacity-50" style={{ animationDelay: '-11s' }}>
          <svg viewBox="0 0 120 50" className="h-full w-full" fill="white"><ellipse cx="30" cy="28" rx="26" ry="16" /><ellipse cx="62" cy="22" rx="32" ry="18" /><ellipse cx="92" cy="28" rx="24" ry="14" /></svg>
        </div>
        <div className="hero-cloud absolute left-0 w-[200px] sm:w-[250px] top-[16%] opacity-48" style={{ animationDelay: '-22s' }}>
          <svg viewBox="0 0 120 50" className="h-full w-full" fill="white"><ellipse cx="30" cy="28" rx="26" ry="16" /><ellipse cx="62" cy="22" rx="32" ry="18" /><ellipse cx="92" cy="28" rx="24" ry="14" /></svg>
        </div>
        <div className="hero-cloud absolute left-0 w-[160px] sm:w-[200px] top-[32%] opacity-52" style={{ animationDelay: '-33s' }}>
          <svg viewBox="0 0 120 50" className="h-full w-full" fill="white"><ellipse cx="30" cy="28" rx="26" ry="16" /><ellipse cx="62" cy="22" rx="32" ry="18" /><ellipse cx="92" cy="28" rx="24" ry="14" /></svg>
        </div>
      </div>

      <div className="relative z-10 mx-auto grid max-w-[1120px] grid-cols-1 items-center gap-8 px-4 py-10 sm:px-6 lg:grid-cols-2 lg:py-16">
        {/* Left: Figma 54-4420 – title, CTA, store badges */}
        <div className="mx-auto flex w-full max-w-[360px] flex-col items-center justify-center gap-6 lg:mx-0 lg:h-[390px]">
          <img
            src={ASSETS.heroLogo}
            alt="King's Gambit"
            className="h-auto w-full max-w-[360px] object-contain"
            style={{ maxHeight: 210 }}
            draggable="false"
          />

          <div className="shrink-0">
            <PlayNowButton />
          </div>

          <div className="flex w-full max-w-[360px] items-center justify-center gap-6">
            <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer" className="flex items-center" aria-label="Get it on Google Play">
              <img
                src={ASSETS.googlePlayBadgeHero}
                alt=""
                className="h-[46px] w-auto object-contain"
                draggable="false"
              />
            </a>
            <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer" className="flex items-center" aria-label="Download on the App Store">
              <img
                src={ASSETS.appStoreBadgeHero}
                alt=""
                className="h-[48px] w-auto object-contain"
                draggable="false"
              />
            </a>
          </div>
        </div>

        {/* Right: character with looping glow behind */}
        <div className="relative flex items-center justify-center">
          <div
            aria-hidden
            className="hero-character-glow absolute inset-0 m-auto w-[70%] max-w-[900px] aspect-square rounded-full pointer-events-none"
          />
          <img
            src="/assets/hero/character.png"
            alt="King's Gambit character"
            className="relative z-10 h-auto w-full max-w-[min(95vw,1400px)] object-contain object-center"
            draggable="false"
          />
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section
      id="about"
      className="py-16"
      style={{
        backgroundImage: 'linear-gradient(180deg, #c7ff7a 0%, #9dff6a 100%)',
      }}
    >
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
        <div className="mx-auto w-fit px-2 text-center">
          <h2 className="kg-outline-text text-[40px] sm:text-[64px] leading-none text-white w-fit px-2" data-text="ABOUT THE GAME">
            ABOUT THE GAME
          </h2>
          <p className="mx-auto mt-4 max-w-[884px] font-dm-sans text-[18px] sm:text-[24px] leading-6 text-black">
            Defend your King, chain powerful combos, and survive endless waves in this chess-inspired
            game.
          </p>
        </div>

        <div className="mt-10">
          <div className="mx-auto w-full max-w-[920px] overflow-hidden rounded-md border-[10px] border-[#152449] bg-[#262626]">
            <AutoPlayOnViewVideo src={ABOUT_VIDEO.src} />
          </div>
        </div>

        {/* Removed: Play Now button under About section */}
      </div>
    </section>
  )
}

function AutoPlayOnViewVideo({ src }) {
  const videoRef = React.useRef(null)
  const [failed, setFailed] = React.useState(false)
  const [isPaused, setIsPaused] = React.useState(false)

  React.useEffect(() => {
    const el = videoRef.current
    if (!el) return

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (!entry) return
        if (entry.isIntersecting && !isPaused) {
          el.play().catch(() => {})
        } else {
          el.pause()
        }
      },
      { threshold: 0.5 },
    )

    io.observe(el)
    return () => io.disconnect()
  }, [isPaused])

  const togglePlayPause = () => {
    const el = videoRef.current
    if (!el) return
    if (el.paused) {
      el.play()
      setIsPaused(false)
    } else {
      el.pause()
      setIsPaused(true)
    }
  }

  React.useEffect(() => {
    const el = videoRef.current
    if (!el) return
    const onPlay = () => setIsPaused(false)
    const onPause = () => setIsPaused(true)
    el.addEventListener('play', onPlay)
    el.addEventListener('pause', onPause)
    return () => {
      el.removeEventListener('play', onPlay)
      el.removeEventListener('pause', onPause)
    }
  }, [])

  if (failed) {
    return (
      <div className="aspect-video w-full grid place-items-center bg-[#262626] text-white">
        <div className="text-center px-6">
          <p className="font-dm-sans">Video file not found.</p>
          <p className="mt-2 font-dm-sans text-sm text-white/80">
            Add <span className="font-mono">KG v0.2.0.mp4</span> to <span className="font-mono">public/assets/hero/</span>.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="group relative aspect-video w-full">
      <video
        ref={videoRef}
        className="aspect-video w-full"
        src={src}
        muted
        playsInline
        loop
        autoPlay
        preload="metadata"
        onError={() => setFailed(true)}
      />
      <button
        type="button"
        onClick={togglePlayPause}
        aria-label={isPaused ? 'Play video' : 'Pause video'}
        className="absolute inset-0 m-auto flex h-14 w-14 items-center justify-center rounded-full bg-black/60 text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100 hover:bg-black/80 focus:opacity-100 focus:outline-none focus-visible:ring-4 focus-visible:ring-white/50"
      >
        {isPaused ? (
          <svg className="h-8 w-8 ml-1" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
            <path d="M8 5v14l11-7z" />
          </svg>
        ) : (
          <svg className="h-8 w-8" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
            <rect x="6" y="4" width="4" height="16" />
            <rect x="14" y="4" width="4" height="16" />
          </svg>
        )}
      </button>
    </div>
  )
}

/**
 * Sticky feature reel (exactly the behavior you asked for):
 * - When you scroll to this section, the section sticks and the content stays in place (does not scroll away).
 * - Scrolling only changes what’s shown inside the block (4 slides: Power Ups → Royal Frenzy → Queen Time → Combos); the block itself does not move off screen.
 * - When you scroll back up, the section releases and scrolls away.
 */
function FeatureReel() {
  const wrapperRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [isStuck, setIsStuck] = useState(false)
  const [inStickZone, setInStickZone] = useState(false)
  const [showSpacer, setShowSpacer] = useState(false)

  useEffect(() => {
    const wrapper = wrapperRef.current
    if (!wrapper) return

    const onScroll = () => {
      const rect = wrapper.getBoundingClientRect()
      const vh = window.innerHeight
      const stickyHeight = rect.height - vh
      const progress = stickyHeight <= 0 ? 1 : (rect.top <= 0 ? Math.min(1, -rect.top / stickyHeight) : 0)
      const zone = rect.top <= 0 && rect.bottom > vh
      setInStickZone(zone)
      setIsStuck(zone && progress < 1)
      // Keep spacer until wrapper has fully left viewport so section can scroll off visibly
      setShowSpacer(rect.top <= 0 && rect.bottom > 0)

      if (stickyHeight <= 0) {
        setActiveIndex(FEATURE_SLIDES.length - 1)
        return
      }
      const index = Math.min(
        FEATURE_SLIDES.length - 1,
        Math.floor(progress * FEATURE_SLIDES.length)
      )
      setActiveIndex(index)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const slide = FEATURE_SLIDES[activeIndex]
  const isLight = slide.light

  const sectionContent = (
    <div className="mx-auto flex w-full max-w-[1120px] flex-col items-center justify-between gap-10 px-4 sm:px-6 sm:gap-12 lg:flex-row lg:gap-[164px]">
      <div className="mx-auto flex w-full max-w-[636px] flex-col items-center gap-4 sm:gap-10 lg:mx-0 xl:items-start">
        <div className="flex flex-col items-center gap-3 sm:gap-4 xl:items-start text-center xl:text-left">
          <h2
            className={`${slide.titleClass} font-digitalt text-[40px] font-medium leading-tight sm:text-[40px] lg:text-[64px]`}
          >
            {slide.title}
          </h2>
          <p
            className="max-w-[636px] font-dm-sans text-[14px] font-bold leading-5 sm:text-[18px] sm:leading-6 lg:text-[24px] lg:leading-[24px] text-black"
          >
            {slide.description}
          </p>
        </div>

        <div className="flex w-full flex-col items-center gap-3 sm:gap-6 xl:items-start">
          <div className="flex flex-row items-center justify-center gap-1.5 sm:gap-2">
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                className={`box-border h-[8px] w-[52px] rounded-full border-2 border-black transition-colors duration-300 sm:h-[10px] sm:w-[71px] ${
                  i === slide.dotIndex ? 'bg-black' : 'bg-transparent'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      <div
        className="mx-auto w-full max-w-[200px] shrink-0 sm:max-w-[260px] lg:max-w-[302px] transition-opacity duration-500 h-fit"
        key={slide.id}
        style={{ height: 'fit-content' }}
      >
        {slide.video ? (
          <video
            src={slide.video}
            className="h-auto w-full"
            autoPlay
            loop
            muted
            playsInline
            aria-label={slide.alt}
            style={{ height: 'fit-content' }}
          />
        ) : (
          <img
            src={slide.image}
            alt={slide.alt}
            className="h-auto w-full"
            loading="lazy"
            decoding="async"
            draggable="false"
            style={{ height: 'fit-content' }}
          />
        )}
      </div>
    </div>
  )

  return (
    <div ref={wrapperRef} className="min-h-[200vh] isolate" data-sticky-parent style={{ background: 'linear-gradient(180deg, #26B7FF 0%, #5DFFEC 100%)' }}>
      {showSpacer && <div className="h-screen w-full shrink-0" aria-hidden />}
      <section
        className={`h-fit w-full flex flex-col justify-center overflow-hidden py-8 sm:py-16 ${isStuck ? 'fixed left-0 right-0 top-0 z-10' : 'sticky top-0'}`}
        style={{ background: 'linear-gradient(180deg, #26B7FF 0%, #5DFFEC 100%)', ...(isStuck ? { top: 0, left: 0, right: 0, height: '100vh' } : { top: 0, height: 'fit-content' }) }}
        id="powerups"
      >
        {sectionContent}
      </section>
    </div>
  )
}

function Community() {
  return (
    <section id="community" className="py-[60px] bg-no-repeat" style={{ backgroundImage: 'url(/assets/hero/bgnocastle.png), linear-gradient(180deg, #53FFF1 0%, #FBFF8B 100%)', backgroundSize: 'cover, 100% 100%', backgroundPosition: 'center 108%, 0 0', height: 'fit-content' }}>
      <div className="mx-auto grid max-w-[1120px] grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-2">
        <div className="mx-auto max-w-[400px]">
          <img
            src={ASSETS.communityKingPng}
            alt=""
            className="h-auto w-full max-w-full"
            loading="lazy"
            decoding="async"
            draggable="false"
          />
        </div>

        <div className="text-center lg:text-left">
          <p className="kg-description mx-auto lg:mx-0" data-text="JOIN THE COMMUNITY">JOIN THE COMMUNITY</p>
          <p className="mx-auto mt-4 max-w-[636px] font-dm-sans text-[18px] sm:text-[24px] leading-6 text-black lg:mx-0">
            Join the King's Gambit community and survive the board together.
          </p>

          <div className="mt-10 flex justify-center gap-6 lg:justify-start">
            <SocialIcon src={ASSETS.socialX} label="X" href={SOCIAL_X_URL} />
            <SocialIcon src={ASSETS.socialYoutube} label="YouTube" href={SOCIAL_YOUTUBE_URL} />
            <SocialIcon src={ASSETS.socialTikTok} label="TikTok" href={SOCIAL_TIKTOK_URL} />
            <SocialIcon src={ASSETS.socialInstagram} label="Instagram" href={SOCIAL_INSTAGRAM_URL} />
          </div>
        </div>
      </div>
    </section>
  )
}

const SHARE_LINK = 'https://www.kingsgambit.fun/'
const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=fun.kingsgambit.check'
const APP_STORE_URL = 'https://apps.apple.com/in/app/kings-gambit-chess-survival/id6755015504'
const SOCIAL_X_URL = 'https://x.com/KingsGambitGame'
const SOCIAL_YOUTUBE_URL = 'https://www.youtube.com/@KingsGambitGame'
const SOCIAL_TIKTOK_URL = 'https://www.tiktok.com/@kingsgambitgame'
const SOCIAL_INSTAGRAM_URL = 'https://www.instagram.com/kings.gambit.game/'

function Footer() {
  const [copied, setCopied] = useState(false)

  const handleCopyLink = () => {
    navigator.clipboard.writeText(SHARE_LINK).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }).catch(() => {})
  }

  return (
    <section id="download" className="bg-[#e3ffcd] py-16">
      <div className="mx-auto flex max-w-[1120px] flex-col items-center justify-between gap-10 px-4 sm:px-6 lg:flex-row">
        <div className="flex items-center gap-6">
          <div className="h-[110px] w-[110px] overflow-hidden rounded-2xl bg-[#40dace] shadow">
            <img
              src={ASSETS.footerIconPng}
              alt=""
              className="h-full w-full object-cover"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div>
            <p className="font-dm-sans text-[18px] sm:text-[24px] text-black">
              Download the Game Now!
            </p>
            <div className="mt-4 flex items-center gap-6">
              <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer" aria-label="Get it on Google Play">
                <img
                  src={ASSETS.footerGooglePlay}
                  alt=""
                  className="h-12 w-auto"
                  loading="lazy"
                  decoding="async"
                />
              </a>
              <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer" aria-label="Download on the App Store">
                <img
                  src={ASSETS.footerAppStore}
                  alt=""
                  className="h-12 w-auto"
                  loading="lazy"
                  decoding="async"
                />
              </a>
            </div>
          </div>
        </div>

        <div className="rounded-lg border-2 border-black bg-transparent p-3">
          <p className="text-center font-dm-sans text-[16px] sm:text-[18px] text-black">
            Want to Share This Game?
          </p>
          <div className="mt-3 flex items-center justify-center gap-4">
            <div className="flex items-center gap-2">
              <a
                href={`https://wa.me/?text=${encodeURIComponent('Check out King\'s Gambit! ' + SHARE_LINK)}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Share on WhatsApp"
                className="inline-flex transition-opacity hover:opacity-80"
              >
                <img
                  src={ASSETS.footerWhatsApp}
                  alt=""
                  className="h-9 w-9"
                  loading="lazy"
                  decoding="async"
                />
              </a>
              <a
                href={`https://t.me/share/url?url=${encodeURIComponent(SHARE_LINK)}&text=${encodeURIComponent('King\'s Gambit - Chess Survival Game')}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Share on Telegram"
                className="inline-flex transition-opacity hover:opacity-80"
              >
                <img
                  src={ASSETS.footerTelegram}
                  alt=""
                  className="h-9 w-9"
                  loading="lazy"
                  decoding="async"
                />
              </a>
            </div>
            <button
              type="button"
              onClick={handleCopyLink}
              className="group flex items-center gap-1.5 rounded-lg border-2 border-[#333] bg-transparent px-3 py-2 font-dm-sans text-[14px] sm:text-[16px] text-black transition-colors hover:bg-black hover:border-black hover:text-white"
            >
              {copied ? 'Copied!' : 'Copy Link'}
              <img src={ASSETS.footerLink} alt="" className="h-4 w-4 transition-[filter] group-hover:invert" loading="lazy" decoding="async" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

function BottomBar() {
  const socialIcons = [
    { src: ASSETS.socialX, label: 'X', url: SOCIAL_X_URL },
    { src: ASSETS.socialYoutube, label: 'YouTube', url: SOCIAL_YOUTUBE_URL },
    { src: ASSETS.socialTikTok, label: 'TikTok', url: SOCIAL_TIKTOK_URL },
    { src: ASSETS.socialInstagram, label: 'Instagram', url: SOCIAL_INSTAGRAM_URL },
  ]
  return (
    <div className="bg-[#e3ffcd] py-4">
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
        <div className="flex items-center gap-4">
          {socialIcons.map(({ src, label, url }) => (
            <a key={label} href={url || '#'} aria-label={label} {...(url ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="text-black opacity-80 hover:opacity-100 transition-opacity flex items-center">
              <img
                src={src}
                alt=""
                className={`object-contain object-center ${label === 'YouTube' ? 'h-5 w-5' : 'h-4 w-4'}`}
                loading="lazy"
                decoding="async"
                draggable="false"
              />
            </a>
          ))}
        </div>
        <p className="font-dm-sans text-[14px] sm:text-[16px] text-black text-center">
          | © {new Date().getFullYear()} KingsGambit. Terms of Use and License Agreement
        </p>
      </div>
    </div>
  )
}

function PlayNowButton() {
  return (
    <a
      href="https://www.kingsgambit.fun/"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Play now"
      className="inline-block h-[70px] w-[250px] bg-transparent p-0 transition-opacity hover:opacity-95 focus:outline-none focus-visible:ring-4 focus-visible:ring-black/20"
    >
      <img
        src="/assets/hero/playnow2.svg"
        alt=""
        aria-hidden
        className="h-full w-full object-contain"
        draggable="false"
      />
    </a>
  )
}

function SocialIcon({ src, label, href }) {
  return (
    <a
      href={href || '#'}
      {...(href ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      aria-label={label}
      className="grid h-[66px] w-[66px] place-items-center rounded-[14px] bg-[#152449] p-[3px] shadow"
    >
      <span className="grid h-full w-full place-items-center rounded-[11px] bg-[#ffbb00]">
        <span className="grid h-full w-full place-items-center rounded-[8px] bg-gradient-to-r from-[#f9ff3f] to-[#ffbb00]">
          <img src={src} alt="" className="h-9 w-9" loading="lazy" decoding="async" draggable="false" />
        </span>
      </span>
    </a>
  )
}

function SmallSocialIcon({ src, label }) {
  return (
    <a
      href="#"
      aria-label={label}
      className="grid h-9 w-9 place-items-center rounded-lg bg-[#152449] p-[2px] shadow"
    >
      <span className="grid h-full w-full place-items-center rounded-md bg-[#ffbb00]">
        <span className="grid h-full w-full place-items-center rounded-[4px] bg-gradient-to-r from-[#f9ff3f] to-[#ffbb00]">
          <img src={src} alt="" className="h-5 w-5" loading="lazy" decoding="async" draggable="false" />
        </span>
      </span>
    </a>
  )
}
