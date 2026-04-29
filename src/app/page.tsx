const phone = "501-762-3714";

const services = [
  "Windshield Replacement",
  "Rock Chip Repair",
  "Back Glass Replacement",
  "Door Glass Replacement",
  "Hail Damage Glass Repair",
  "Mobile Auto Glass Service",
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#080b10] text-white">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#080b10]/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div>
            <p className="text-xl font-black">Spa City Auto Glass</p>
            <p className="text-xs text-slate-400">Hot Springs, Arkansas</p>
          </div>
          <a
            href={`tel:${phone}`}
            className="rounded-full bg-[#1e9bff] px-5 py-3 text-sm font-bold text-white shadow-lg"
          >
            Call {phone}
          </a>
        </div>
      </header>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#1e9bff33,transparent_35%),linear-gradient(120deg,#080b10,#101827)]" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-6 py-24 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="mb-4 inline-flex rounded-full border border-[#1e9bff]/40 bg-[#1e9bff]/10 px-4 py-2 text-sm font-bold text-[#69bdff]">
              Mobile Auto Glass Service • Hot Springs AR
            </p>
            <h1 className="text-5xl font-black leading-tight md:text-7xl">
              Windshield repair that comes to you.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
              Family-owned auto glass repair and replacement serving Hot Springs
              and surrounding Central Arkansas areas with fair pricing, quality
              work, and mobile service when you need it.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a
                href={`tel:${phone}`}
                className="rounded-xl bg-[#1e9bff] px-7 py-4 text-center font-black text-white"
              >
                Call for a Free Quote
              </a>
              <a
                href="#quote"
                className="rounded-xl border border-white/20 px-7 py-4 text-center font-black text-white"
              >
                Request Service
              </a>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-3 text-center">
              <div className="rounded-2xl bg-white/10 p-4">
                <p className="text-2xl font-black">100%</p>
                <p className="text-xs text-slate-400">Recommended</p>
              </div>
              <div className="rounded-2xl bg-white/10 p-4">
                <p className="text-2xl font-black">14+</p>
                <p className="text-xs text-slate-400">Reviews</p>
              </div>
              <div className="rounded-2xl bg-white/10 p-4">
                <p className="text-2xl font-black">Local</p>
                <p className="text-xs text-slate-400">Family Owned</p>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-4 shadow-2xl">
            <div className="aspect-[4/3] rounded-[1.5rem] bg-gradient-to-br from-slate-700 to-slate-950 p-8">
              <div className="flex h-full items-end rounded-2xl border border-white/10 bg-black/30 p-6">
                <p className="text-3xl font-black">
                  Cracked windshield? <br /> We’ll get you taken care of.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-[#111827]">
        <div className="mx-auto grid max-w-7xl gap-4 px-6 py-6 text-sm font-bold text-slate-200 md:grid-cols-4">
          <p>✓ We come to you</p>
          <p>✓ Fair local pricing</p>
          <p>✓ Windshield + chip repair</p>
          <p>✓ Hot Springs & nearby areas</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="max-w-2xl">
          <p className="font-bold text-[#69bdff]">Auto Glass Services</p>
          <h2 className="mt-3 text-4xl font-black">
            Simple, fast glass repair without the runaround.
          </h2>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {services.map((service) => (
            <div
              key={service}
              className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 transition hover:-translate-y-1 hover:bg-white/[0.07]"
            >
              <div className="mb-5 h-12 w-12 rounded-2xl bg-[#1e9bff]/20" />
              <h3 className="text-xl font-black">{service}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-400">
                Quality auto glass help for daily drivers, work trucks, family
                vehicles, and storm damage repairs.
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white text-[#080b10]">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-20 lg:grid-cols-2">
          <div>
            <p className="font-bold text-[#1e9bff]">Why Spa City</p>
            <h2 className="mt-3 text-4xl font-black">
              Local help beats waiting on a chain.
            </h2>
            <p className="mt-5 text-lg leading-8 text-slate-700">
              When your windshield is cracked, busted, or damaged by hail, you
              need somebody who answers, explains the price, and gets the job
              handled. Spa City Auto Glass is built around straight service,
              fair prices, and coming to you when possible.
            </p>
          </div>

          <div className="rounded-[2rem] bg-[#f1f5f9] p-8">
            <h3 className="text-2xl font-black">Service Areas</h3>
            <p className="mt-4 leading-7 text-slate-700">
              Hot Springs, Lake Hamilton, Hot Springs Village, Malvern, Benton,
              Garland County, and surrounding Central Arkansas areas.
            </p>
            <a
              href={`tel:${phone}`}
              className="mt-6 inline-flex rounded-xl bg-[#080b10] px-6 py-4 font-black text-white"
            >
              Call {phone}
            </a>
          </div>
        </div>
      </section>

      <section id="quote" className="mx-auto max-w-7xl px-6 py-20">
        <div className="rounded-[2rem] border border-white/10 bg-[#111827] p-8 md:p-12">
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <p className="font-bold text-[#69bdff]">Free Quote</p>
              <h2 className="mt-3 text-4xl font-black">
                Tell us what happened and we’ll get you a price.
              </h2>
              <p className="mt-5 text-slate-400">
                Add a simple form here for vehicle year/make/model, damage type,
                location, and insurance info.
              </p>
            </div>

            <form className="grid gap-4">
              <input className="rounded-xl bg-white p-4 text-black" placeholder="Name" />
              <input className="rounded-xl bg-white p-4 text-black" placeholder="Phone number" />
              <input className="rounded-xl bg-white p-4 text-black" placeholder="Vehicle year / make / model" />
              <textarea className="min-h-32 rounded-xl bg-white p-4 text-black" placeholder="What glass is damaged?" />
              <button className="rounded-xl bg-[#1e9bff] px-6 py-4 font-black">
                Request Quote
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}