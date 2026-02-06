import React from 'react'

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
  powerUpsMockPng: 'http://localhost:3845/assets/c1cd753cae0b806c67421f3e1e2b4983d5245740.png',
  // Community
  communityKingPng: '/assets/community/character.png',
  socialX: '/assets/hero/Xlogo.svg',
  socialTikTok: '/assets/hero/tiktok%20logo.svg',
  socialInstagram: '/assets/hero/instagram%20logo.svg',
  socialDiscord: '/assets/hero/discordlogo.svg',
  // Footer (local so page works without Figma MCP)
  footerIconPng: '/assets/hero/appbutton.png',
  footerGooglePlay: '/assets/hero/google%20play.svg',
  footerAppStore: '/assets/hero/appstorebutton.svg',
  footerWhatsApp: '/assets/hero/whatsapp.svg',
  footerTelegram: '/assets/hero/telegram.svg',
  footerLink: '/assets/hero/copy-link.svg',
}

const ABOUT_VIDEO = {
  // Local video file (recommended) — put it in `public/assets/hero/`
  // Filename has spaces, so we URL-encode them.
  src: '/assets/hero/KG%20v0.2.0.mp4',
}

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <TopNav />
      <Hero />
      <About />
      <PowerUps />
      <Community />
      <Footer />
      <BottomBar />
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
          <a href="#play" className="transition-colors hover:text-black">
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
            <img
              src={ASSETS.googlePlayBadgeHero}
              alt="Get it on Google Play"
              className="h-[46px] w-auto object-contain"
              draggable="false"
            />
            <a href="#" className="flex items-center" aria-label="Download on the App Store">
              <img
                src={ASSETS.appStoreBadgeHero}
                alt=""
                className="h-[48px] w-auto object-contain"
                draggable="false"
              />
            </a>
          </div>
        </div>

        {/* Right: character */}
        <div className="relative flex items-center justify-center">
          <img
            src="/assets/hero/character.png"
            alt="King's Gambit character"
            className="h-auto w-full max-w-[min(95vw,1400px)] object-contain object-center"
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
        <div className="text-center">
          <h2 className="kg-outline-text text-[40px] sm:text-[64px] leading-none text-white" data-text="ABOUT THE GAME">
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

  React.useEffect(() => {
    const el = videoRef.current
    if (!el) return

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (!entry) return
        if (entry.isIntersecting) {
          // Autoplay policies require muted + playsInline.
          el.play().catch(() => {})
        } else {
          el.pause()
        }
      },
      { threshold: 0.5 },
    )

    io.observe(el)
    return () => io.disconnect()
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
    <video
      ref={videoRef}
      className="aspect-video w-full"
      src={src}
      muted
      playsInline
      loop
      preload="metadata"
      onError={() => setFailed(true)}
    />
  )
}

function PowerUps() {
  return (
    <section
      className="relative overflow-hidden py-16"
      style={{
        backgroundImage:
          'linear-gradient(178.741deg, rgb(63, 217, 207) 3.4351%, rgb(74, 228, 194) 38.681%, rgb(218, 234, 128) 93.753%)',
      }}
    >
      <div className="mx-auto grid max-w-[1120px] grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-2">
        <div>
          <h2 className="kg-outline-text text-[40px] sm:text-[64px] leading-none text-white" data-text="POWER UPS">
            POWER UPS
          </h2>
          <p className="mt-4 max-w-[636px] font-dm-sans text-[18px] sm:text-[24px] leading-6 text-black">
            Use power ups to escape danger, clear enemy waves, and turn losing moments into powerful
            comebacks
          </p>

          <div className="mt-6 flex items-center gap-3">
            <button
              type="button"
              className="h-9 w-9 rounded-full border-2 border-black bg-white/40"
              aria-label="Previous"
            />
            <button
              type="button"
              className="h-9 w-9 rounded-full border-2 border-black bg-white/40"
              aria-label="Next"
            />
          </div>

          <div className="mt-6 flex gap-2">
            <div className="h-[10px] w-[71px] rounded-full border-2 border-black bg-black" />
            <div className="h-[10px] w-[71px] rounded-full border-2 border-black bg-white" />
            <div className="h-[10px] w-[71px] rounded-full border-2 border-black bg-white" />
            <div className="h-[10px] w-[71px] rounded-full border-2 border-black bg-white" />
          </div>
        </div>

        {/* Phone mock: using the Figma-exported PNG (served locally by Figma MCP) */}
        <div className="mx-auto w-full max-w-[520px]">
          <img
            src={ASSETS.powerUpsMockPng}
            alt="Power ups gameplay"
            className="h-auto w-full"
            loading="lazy"
            decoding="async"
            draggable="false"
          />
        </div>
      </div>
    </section>
  )
}

function Community() {
  return (
    <section id="community" className="bg-[#9dff6a] py-16">
      <div className="mx-auto grid max-w-[1120px] grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-2">
        <div className="mx-auto max-w-[471px]">
          <img
            src={ASSETS.communityKingPng}
            alt=""
            className="h-auto w-full"
            loading="lazy"
            decoding="async"
            draggable="false"
          />
        </div>

        <div className="text-center lg:text-left">
          <h2 className="kg-outline-text text-[40px] sm:text-[64px] leading-none text-white" data-text="JOIN THE COMMUNITY">
            JOIN THE COMMUNITY
          </h2>
        </div>
      </div>
    </section>
  )
}

function Footer() {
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
              <a href="#" aria-label="Get it on Google Play">
                <img
                  src={ASSETS.footerGooglePlay}
                  alt="Get it on Google Play"
                  className="h-12 w-auto"
                  loading="lazy"
                  decoding="async"
                />
              </a>
              <a href="#" aria-label="Download on the App Store">
                <img
                  src={ASSETS.footerAppStore}
                  alt="Download on the App Store"
                  className="h-12 w-auto"
                  loading="lazy"
                  decoding="async"
                />
              </a>
            </div>
          </div>
        </div>

        <div className="w-full max-w-[399px] rounded-lg border-2 border-black bg-transparent p-4">
          <p className="text-center font-dm-sans text-[18px] sm:text-[24px] text-black">
            Want to Share This Game?
          </p>
          <div className="mt-6 flex items-center justify-center gap-6">
            <div className="flex items-center gap-2">
              <img
                src={ASSETS.footerWhatsApp}
                alt="WhatsApp"
                className="h-12 w-12"
                loading="lazy"
                decoding="async"
              />
              <img
                src={ASSETS.footerTelegram}
                alt="Telegram"
                className="h-12 w-12"
                loading="lazy"
                decoding="async"
              />
            </div>
            <button
              type="button"
              className="flex items-center gap-2 rounded-lg border-2 border-[#333] bg-transparent px-4 py-3 font-dm-sans text-[18px] sm:text-[24px] text-black"
            >
              Copy Link
              <img src={ASSETS.footerLink} alt="" className="h-6 w-6" loading="lazy" decoding="async" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

function BottomBar() {
  return (
    <div className="bg-[#e3ffcd] py-4">
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
        <p className="text-center font-dm-sans text-[14px] sm:text-[16px] text-black">
          | © {new Date().getFullYear()} KingsGambit. Terms of Use and License Agreement
        </p>
      </div>
    </div>
  )
}

function PlayNowButton() {
  return (
    <button
      type="button"
      aria-label="Play now"
      className="h-[70px] w-[250px] bg-transparent p-0 transition-opacity hover:opacity-95 focus:outline-none focus-visible:ring-4 focus-visible:ring-black/20"
    >
      <img
        src="/assets/hero/playnow2.svg"
        alt=""
        aria-hidden
        className="h-full w-full object-contain"
        draggable="false"
      />
    </button>
  )
}

function SocialIcon({ src, label }) {
  return (
    <a
      href="#"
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
