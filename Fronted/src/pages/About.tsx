import { Diamond, Gem, Sparkles } from 'lucide-react';

const About = () => {
  return (
    <div className="bg-[#0F0F0F] text-white">
      <section className="relative min-h-[54vh] flex items-center border-b border-[#2A2A2A] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1579548122080-c35fd6820ecb?auto=format&fit=crop&w=1950&q=80"
          alt="Luxury gradient background"
          className="absolute inset-0 w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-black/70" />
        <div className="relative max-w-7xl mx-auto px-6 w-full">
          <p className="luxury-subtitle mb-4">The Maison</p>
          <h1 className="luxury-title mb-5">About Shiv Gems</h1>
          <p className="luxury-text text-lg max-w-2xl">A legacy of brilliance, ethics, and modern luxury since 2002.</p>
        </div>
      </section>

      <section className="luxury-section bg-[#1A1A1A] border-b border-[#2A2A2A]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="font-serif text-4xl md:text-5xl font-semibold tracking-[0.08em] mb-6">
              A Legacy Of Brilliance
            </h2>
            <p className="luxury-text mb-6">
              Founded in 2002 and carried forward by generations of artisans, Shiv Gems has
              evolved from a family atelier into a trusted diamond house. Our expertise spans
              natural, lab-grown, and certified diamonds, combining timeless craftsmanship with
              modern precision.
            </p>
            <div className="grid grid-cols-3 gap-4 mt-8">
              {[
                { value: '20+', label: 'Years' },
                { value: '100K+', label: 'Clients' },
                { value: '100%', label: 'Ethical' },
              ].map((item) => (
                <div key={item.label} className="luxury-card p-4 text-center">
                  <div className="text-3xl font-serif text-[#D4AF37] font-semibold">{item.value}</div>
                  <div className="text-[#B0B0B0] text-sm uppercase tracking-[0.1em]">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img
              src="https://images.unsplash.com/photo-1600267185393-e158a98703de?auto=format&fit=crop&w=800&q=80"
              alt="Diamond crafting"
              className="rounded-xl border border-[#2A2A2A]"
              loading="lazy"
            />
            <img
              src="https://images.unsplash.com/photo-1615655406736-b37c4fabf923?auto=format&fit=crop&w=800&q=80"
              alt="Diamond selection"
              className="rounded-xl border border-[#2A2A2A] mt-8"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <section className="luxury-section bg-[#0F0F0F] border-b border-[#2A2A2A]">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="font-serif text-4xl md:text-5xl font-semibold tracking-[0.08em] text-center mb-12">
            Expertise And Offerings
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Diamond,
                title: 'Natural Diamonds',
                text: 'Expertly polished diamonds from classic to investment-grade carats.',
              },
              {
                icon: Sparkles,
                title: 'Lab-Grown Diamonds',
                text: 'Sustainable alternatives engineered for exceptional brilliance.',
              },
              {
                icon: Gem,
                title: 'Certified Diamonds',
                text: 'Independently verified quality for confidence and transparency.',
              },
            ].map((item) => (
              <article key={item.title} className="luxury-card p-8 text-center hover:border-[#D4AF37]">
                <item.icon className="h-12 w-12 text-[#D4AF37] mx-auto mb-4" />
                <h3 className="font-serif text-2xl mb-3 tracking-[0.04em]">{item.title}</h3>
                <p className="luxury-text">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="luxury-section bg-[#1A1A1A] border-b border-[#2A2A2A]">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="font-serif text-4xl md:text-5xl font-semibold tracking-[0.08em] text-center mb-12">
            Diamond Collection
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[
              'Round Brilliant',
              'Princess Cut',
              'Cushion Cut',
              'Emerald Cut',
              'Asscher Cut',
              'Oval Cut',
              'Marquise Cut',
              'Pear Cut',
              'Heart Shape',
              'Radiant Cut',
              'Baguette & Trillion Cuts',
            ].map((cut) => (
              <div key={cut} className="luxury-card p-4 text-center hover:border-[#D4AF37]">
                <h3 className="text-lg font-semibold tracking-[0.05em] text-[#D4AF37]">{cut}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="luxury-section bg-[#0F0F0F]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="font-serif text-4xl md:text-5xl font-semibold tracking-[0.08em] mb-6">Our Vision</h2>
          <p className="luxury-text text-lg">
            Diamonds for everyone, crafted with uncompromising standards. Shiv Gems creates
            timeless luxury that remains ethical, aspirational, and genuinely accessible.
          </p>
        </div>
      </section>
    </div>
  );
};

export default About;
