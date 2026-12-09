import Navbar from "@/components/Navbar";
import EventCarousel from "@/components/EventCarousel";

const services = ["Weddings", "Corporate Events", "Socials", "Florals", "Birthdays", "Production Consultancy", "And so much more"];

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-[#20201e]">
      <Navbar />
      <section className="mx-auto grid max-w-7xl gap-12 px-6 pb-24 pt-16 md:grid-cols-[1.05fr_.95fr] md:items-center md:px-10 md:pt-24">
        <div className="relative z-10">
          <p className="mb-7 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[.24em] text-[#8d735e]"><span className="h-px w-9 bg-[#b99a7b]"/> Abuja · Nigeria</p>
          <h1 className="max-w-2xl font-serif text-6xl leading-[.98] tracking-[-.055em] sm:text-7xl lg:text-[88px]">A little magic<br/><em className="font-normal text-[#a9896b]">in every moment.</em></h1>
          <p className="mt-8 max-w-md text-[15px] leading-7 text-[#74716d]">Thoughtful celebrations, beautifully brought to life. We create gatherings that feel as good as they look.</p>
          <div className="mt-10 flex flex-wrap items-center gap-6"><a href="#contact" className="rounded-full bg-[#272623] px-7 py-3.5 text-xs font-medium tracking-wide text-white transition hover:bg-[#a9896b]">Plan your event <span className="ml-3">↗</span></a><a href="#work" className="text-xs font-medium text-[#514e49] underline decoration-[#c9b7a5] underline-offset-8">Explore our work</a></div>
          <div className="mt-16 flex items-center gap-4 border-t border-[#eeece9] pt-6"><span className="font-serif text-3xl">01</span><span className="text-[10px] uppercase tracking-[.2em] text-[#89847d]">Designed with intention<br/>Made to be remembered</span></div>
        </div>
        <div className="relative mx-auto w-full max-w-[560px]" id="work">
          <div className="absolute -right-3 -top-5 z-10 flex h-24 w-24 items-center justify-center rounded-full border border-white/60 bg-[#eee6dc] text-center font-serif text-sm leading-4 text-[#685848] shadow-sm md:-right-8 md:top-5">Made with<br/>meaning</div>
          <div className="hero-image relative aspect-[.89] overflow-hidden rounded-[48%_48%_4px_4px] bg-[#e8e2da]">
            <video className="absolute inset-0 h-full w-full object-cover" src="/images/snapgram.io_f057du3ov3fz.mp4" autoPlay muted loop playsInline aria-label="A celebration brought to life" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 flex h-1/2 items-end bg-gradient-to-t from-black/35 to-transparent p-8 text-white"><span className="text-[10px] uppercase tracking-[.24em]">Your moments, beautifully told</span></div>
          </div>
        </div>
      </section>
      <EventCarousel />
      <section className="border-y border-[#eeece9] bg-[#fbfaf8] px-6 py-16 md:px-10" id="services"><div className="mx-auto max-w-7xl"><div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end"><div><p className="text-[10px] uppercase tracking-[.24em] text-[#a9896b]">What we do</p><h2 className="mt-3 font-serif text-4xl tracking-tight">Gather beautifully.</h2></div><p className="max-w-sm text-sm leading-6 text-[#74716d]">From weddings and corporate events to florals and production consultancy, we make every celebration feel like yours.</p></div><div className="grid gap-x-10 md:grid-cols-2">{services.map((service,i)=><a key={service} href="#contact" className="group flex items-center justify-between border-t border-[#ddd7d0] py-5 text-sm"><span className="mr-5 font-serif text-lg text-[#b49a7f]">{String(i+1).padStart(2,"0")}</span><span className="flex-1">{service}</span><span className="transition group-hover:translate-x-1">↗</span></a>)}</div></div></section>
      <section className="px-6 py-20 md:px-10 md:py-24"><div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[.8fr_1.2fr]"><div><p className="text-[10px] uppercase tracking-[.24em] text-[#a9896b]">The experience</p><h2 className="mt-3 max-w-sm font-serif text-4xl leading-tight tracking-tight">Good planning makes room for joy.</h2><p className="mt-5 max-w-sm text-sm leading-7 text-[#74716d]">We take care of the moving pieces, so you can be present for the moments that matter. Every event is shaped around your people, your priorities and the feeling you want to leave with.</p></div><div className="grid gap-x-10 sm:grid-cols-2">{[{n:"01",t:"We listen",d:"A conversation about your occasion, ideas, guest list and budget."},{n:"02",t:"We shape the plan",d:"A considered direction, clear priorities and a practical event plan."},{n:"03",t:"We bring it together",d:"Trusted vendors, thoughtful details and coordination from start to finish."},{n:"04",t:"You enjoy the day",d:"We manage the details on site while you celebrate with your guests."}].map((step)=><div key={step.n} className="border-t border-[#ddd7d0] py-5"><span className="font-serif text-lg text-[#b49a7f]">{step.n}</span><h3 className="mt-3 font-serif text-2xl">{step.t}</h3><p className="mt-2 max-w-xs text-sm leading-6 text-[#74716d]">{step.d}</p></div>)}</div></div></section>
      <section id="contact" className="bg-[#272623] px-6 py-16 text-white md:px-10 md:py-20"><div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row md:items-end"><div><p className="text-[10px] uppercase tracking-[.24em] text-[#c9aa8c]">Your story starts here</p><h2 className="mt-3 max-w-xl font-serif text-4xl leading-tight md:text-5xl">Tell us what you’re celebrating.</h2><p className="mt-4 max-w-md text-sm leading-6 text-white/65">Share your date, venue and the kind of gathering you have in mind. We’ll take it from there.</p></div><div className="flex flex-col items-start gap-4"><a href="https://wa.me/2348027799444" target="_blank" rel="noreferrer" className="rounded-full bg-white px-7 py-3.5 text-xs font-medium text-[#272623] transition hover:bg-[#e8dfd4]">Start a WhatsApp conversation ↗</a><span className="text-[10px] uppercase tracking-[.16em] text-white/55">Based in Abuja · Available for events across Nigeria</span></div></div></section>
      <footer className="flex flex-col justify-between gap-2 border-t border-[#eeece9] px-6 py-5 text-[10px] uppercase tracking-[.15em] text-[#89847d] sm:flex-row md:px-10"><span>Events Worth · Abuja, Nigeria</span><span>Weddings · Corporate · Socials · Florals</span><span>Made for moments that matter</span></footer>
    </main>
  );
}
