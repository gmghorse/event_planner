const moments = [
  { type: "video", src: "/images/snapgram.io_f057du3ov3fz.mp4", title: "A celebration in bloom" },
  { type: "image", src: "/images/snapgram.io_400587076469.jpg", title: "The finishing touches" },
  { type: "video", src: "/images/snapgram.io_8jcxgdx1gr5v.mp4", title: "A night to remember" },
  { type: "image", src: "/images/snapgram.io_400587078132.jpg", title: "Beautifully gathered" },
  { type: "image", src: "/images/snapgram.io_6wvysfjaigqp.jpg", title: "Details with meaning" },
  { type: "image", src: "/images/snapgram.io_400587080831.jpg", title: "Made for the moment" },
  { type: "image", src: "/images/snapgram.io_zhxyqx4dwppy.jpg", title: "An evening in Abuja" },
  { type: "image", src: "/images/snapgram.io_ck0gktiqeuzd.jpg", title: "A day to remember" },
  { type: "image", src: "/images/snapgram.io_400587081327.jpg", title: "The little details" },
  { type: "image", src: "/images/snapgram.io_400587081864.jpg", title: "Together in celebration" },
  { type: "image", src: "/images/snapgram.io_400587083903.jpg", title: "A beautiful beginning" },
];
const columns = [moments.slice(0, 4), moments.slice(4, 8), moments.slice(7, 11)];

function Tile({ item }: { item: (typeof moments)[number] }) {
  return <article className="event-tile group relative overflow-hidden rounded-[18px] bg-[#e8e2da] shadow-[0_10px_34px_rgba(44,37,29,.08)]">
    {item.type === "video" ? <video className="h-full w-full object-cover" src={item.src} muted loop autoPlay playsInline preload="metadata" aria-label={item.title} /> : <img className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" src={item.src} alt={item.title} loading="lazy" />}
    <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/55 to-transparent px-4 pb-4 pt-14 text-white"><span className="text-[9px] uppercase tracking-[.15em]">{item.title}</span></div>
  </article>;
}

export default function EventCarousel() {
  return <section id="moments" className="overflow-hidden border-y border-[#eeece9] bg-[#fbfaf8] py-16 md:py-20">
    <div className="mx-auto mb-8 max-w-7xl px-6 md:mb-10 md:px-10"><p className="text-[10px] uppercase tracking-[.24em] text-[#a9896b]">A look inside</p><h2 className="mt-3 font-serif text-4xl tracking-tight">Moments worth keeping.</h2><p className="mt-3 max-w-md text-sm leading-6 text-[#74716d]">A few scenes from celebrations we’ve had the joy of bringing to life.</p></div>
    <div className="event-wall" aria-label="A continuously moving gallery of event photos and videos">{columns.map((column, index) => <div className={`event-column ${index === 1 ? "event-column-reverse" : ""}`} key={index}><div className="event-column-track">{[...column, ...column].map((item, i) => <Tile item={item} key={`${item.src}-${i}`} />)}</div></div>)}</div>
    <div className="mx-auto mt-7 flex max-w-7xl items-center justify-between px-6 md:px-10"><span className="text-[10px] uppercase tracking-[.18em] text-[#89847d]">A moving picture of our work</span><a href="https://www.instagram.com/" target="_blank" rel="noreferrer" className="text-xs text-[#625e58] underline decoration-[#c9b7a5] underline-offset-4">Follow along on Instagram ↗</a></div>
  </section>;
}
