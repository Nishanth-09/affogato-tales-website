export default function AffogatoTalesWebsite() {
  const menuSections = [
    {
      title: "Coffee & Affogato Creations",
      items: [
        "Classic Affogato",
        "Mocha Affogato",
        "Butter Pecan Affogato",
        "Oreo Affogato",
        "Signature Lattes",
        "Cold Brews & Iced Coffees",
        "Liquor Coffee Cocktails (21+)"
      ]
    },
    {
      title: "Street Tales",
      items: [
        "Punugulu",
        "Cut Mirchi Bajji",
        "Muntha Masala",
        "Egg Bonda",
        "Onion Pakodi",
        "Chicken 65",
        "Paneer 65",
        "Kodi Vepudu",
        "Fish Fry"
      ]
    },
    {
      title: "Royal Tales",
      items: [
        "Hyderabadi Chicken Biryani",
        "Mutton Dum Biryani",
        "Veg Dum Biryani",
        "Bagara Rice with Mutton Dalcha",
        "Bandi Style Chicken Fried Rice",
        "Prawns Pulav",
        "Kodi Kura",
        "Gongura Mutton Curry",
        "Mutton Rogan Josh",
        "Bagara Baingan Nawabi",
        "Gutti Vankaya Curry",
        "Paneer Butter Masala"
      ]
    },
    {
      title: "Sweet Tales",
      items: [
        "Rasmalai",
        "Apricot Delight (Qubani)",
        "Mango Delight",
        "Ice Cream Coffee Delight",
        "Double Ka Meetha",
        "Brownie Fusion Sundae"
      ]
    }
  ];

  const highlights = [
    "4,000 sq ft immersive café concept",
    "Coffee + desserts + Hyderabadi/Telangana food",
    "Live music corner and premium seating",
    "Dedicated smoking section and bar area",
    "Story-driven branding experience"
  ];

  const financials = [
    {
      plan: "Lean Café Model",
      capex: "₹50–80 Lakhs",
      revenue: "₹8–12L / month",
      profit: "₹2–4L / month"
    },
    {
      plan: "Mid-Scale Café + Food",
      capex: "₹1–1.5 Cr",
      revenue: "₹15–20L / month",
      profit: "₹5–7L / month"
    },
    {
      plan: "Full Café + Bar + Music",
      capex: "₹1.5–2.5 Cr",
      revenue: "₹28–32L / month",
      profit: "₹8–12L / month"
    }
  ];

  return (
    <div className="min-h-screen bg-[#120d0b] text-white">
      <section className="relative overflow-hidden border-b border-white/10 bg-[radial-gradient(circle_at_top,#5c3224,transparent_40%),linear-gradient(135deg,#1a120f_0%,#120d0b_45%,#20120b_100%)]">
        <div className="absolute inset-0 opacity-20" />
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <div className="mb-4 inline-flex rounded-full border border-amber-200/20 bg-white/5 px-4 py-1 text-sm text-amber-100 backdrop-blur">
                Where Coffee Meets Dessert & Stories Begin
              </div>
              <h1 className="max-w-2xl text-5xl font-semibold tracking-tight sm:text-6xl lg:text-7xl">
                Affogato Tales
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-white/75">
                A rich café experience blending specialty coffee, indulgent desserts,
                Hyderabadi flavors, curated ambience, and memorable storytelling.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#menu"
                  className="rounded-2xl bg-amber-200 px-6 py-3 font-medium text-[#2b1813] shadow-xl transition hover:scale-[1.02]"
                >
                  Explore Menu
                </a>
                <a
                  href="#concept"
                  className="rounded-2xl border border-white/15 bg-white/5 px-6 py-3 font-medium text-white backdrop-blur transition hover:bg-white/10"
                >
                  View Concept
                </a>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur">
                <div className="text-sm text-white/60">Signature Experience</div>
                <div className="mt-3 text-2xl font-semibold">Affogato + Andhra Soul</div>
                <p className="mt-3 text-sm leading-6 text-white/70">
                  A concept built around coffee, desserts, flavorful food, live music,
                  and a premium lounge-style setting.
                </p>
              </div>
              <div className="rounded-[28px] border border-amber-200/15 bg-amber-100/10 p-6 shadow-2xl backdrop-blur">
                <div className="text-sm text-amber-100/70">Scale</div>
                <div className="mt-3 text-2xl font-semibold">4,000 sq ft</div>
                <p className="mt-3 text-sm leading-6 text-white/70">
                  Designed for dining, private seating, live music, bar service, and a
                  differentiated café identity.
                </p>
              </div>
              <div className="rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur sm:col-span-2">
                <div className="text-sm text-white/60">Brand Mood</div>
                <p className="mt-3 text-base leading-7 text-white/75">
                  Warm, indulgent, story-led, and culture-rich — a place that feels like
                  a destination rather than just a coffee stop.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="concept" className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="rounded-[32px] border border-white/10 bg-white/5 p-8 shadow-2xl">
            <p className="text-sm uppercase tracking-[0.25em] text-amber-200/70">Concept</p>
            <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">An experience-first café brand</h2>
            <p className="mt-5 max-w-3xl text-base leading-8 text-white/75">
              Affogato Tales is positioned as a destination café that combines premium
              coffee, dessert theater, rich Indian comfort food, and a mood-driven
              environment for conversations, gatherings, and nights out.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {highlights.map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-white/10 bg-[#1b1412] p-4 text-sm text-white/80"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[32px] border border-white/10 bg-gradient-to-br from-[#281814] to-[#17110f] p-8 shadow-2xl">
            <p className="text-sm uppercase tracking-[0.25em] text-amber-200/70">Space plan</p>
            <div className="mt-5 space-y-4 text-sm">
              {[
                ["Indoor Dining", "1500 sq ft"],
                ["Kitchen / Service", "800 sq ft"],
                ["Bar Area", "600 sq ft"],
                ["Smoking Area", "200 sq ft"],
                ["Live Music", "200 sq ft"],
                ["Lobby / Waiting", "600 sq ft"],
                ["Private Dining / Extra Seating", "1100 sq ft"]
              ].map(([name, size]) => (
                <div key={name} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                  <span className="text-white/80">{name}</span>
                  <span className="font-medium text-amber-100">{size}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="menu" className="border-y border-white/10 bg-[#171110]">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-sm uppercase tracking-[0.25em] text-amber-200/70">Menu</p>
            <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">Made to feel indulgent, memorable, and shareable</h2>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {menuSections.map((section) => (
              <div key={section.title} className="rounded-[28px] border border-white/10 bg-white/5 p-7 shadow-xl">
                <h3 className="text-xl font-semibold text-amber-100">{section.title}</h3>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {section.items.map((item) => (
                    <div key={item} className="rounded-2xl bg-[#211816] px-4 py-3 text-sm text-white/80">
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="rounded-[32px] border border-white/10 bg-white/5 p-8 shadow-2xl">
            <p className="text-sm uppercase tracking-[0.25em] text-amber-200/70">Investment</p>
            <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">Scalable business model</h2>
            <p className="mt-5 text-base leading-8 text-white/75">
              The concept supports multiple launch paths, from a lean café to a full
              café-bar-music venue.
            </p>
          </div>

          <div className="grid gap-5">
            {financials.map((item) => (
              <div key={item.plan} className="rounded-[28px] border border-white/10 bg-gradient-to-r from-white/5 to-amber-100/5 p-6 shadow-xl">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <div className="text-xl font-semibold">{item.plan}</div>
                    <div className="mt-1 text-sm text-white/65">CapEx: {item.capex}</div>
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-sm sm:min-w-[320px]">
                    <div className="rounded-2xl bg-[#211816] px-4 py-3">
                      <div className="text-white/50">Revenue</div>
                      <div className="mt-1 font-medium text-amber-100">{item.revenue}</div>
                    </div>
                    <div className="rounded-2xl bg-[#211816] px-4 py-3">
                      <div className="text-white/50">Profit</div>
                      <div className="mt-1 font-medium text-amber-100">{item.profit}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 bg-[linear-gradient(135deg,#1c1412_0%,#0f0b0a_100%)]">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
          <div className="rounded-[36px] border border-amber-100/10 bg-white/5 p-8 text-center shadow-2xl backdrop-blur">
            <p className="text-sm uppercase tracking-[0.25em] text-amber-200/70">Launch-ready concept</p>
            <h2 className="mt-3 text-3xl font-semibold sm:text-5xl">Turn a café into a story people return to</h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-white/75">
              From mood-rich interiors to signature affogatos and regional food, this
              brand is built to stand out in a crowded café market.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a href="#menu" className="rounded-2xl bg-amber-200 px-6 py-3 font-medium text-[#2b1813] transition hover:scale-[1.02]">
                See Signature Items
              </a>
              <a href="#concept" className="rounded-2xl border border-white/15 bg-white/5 px-6 py-3 font-medium text-white transition hover:bg-white/10">
                Review Concept
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
