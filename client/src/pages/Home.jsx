import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <nav className="sticky top-0 z-50 flex justify-between items-center w-full px-8 py-6 glass-nav">
        <div className="flex items-center gap-2">
          <span className="text-2xl font-extrabold tracking-tighter text-primary font-headline">The Living Ledger</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-on-surface-variant font-medium uppercase tracking-widest text-xs font-body">
          <a className="hover:text-primary transition-colors" href="#">Platform</a>
          <a className="hover:text-primary transition-colors" href="#">Sustainability</a>
          <a className="hover:text-primary transition-colors" href="#">Methodology</a>
        </div>
        <div className="flex items-center gap-4">
          <Link to="/login" className="material-symbols-outlined p-2 text-on-surface-variant hover:text-primary transition-colors" title="Login">login</Link>
          <Link to="/register" className="bg-primary text-on-primary px-6 py-2.5 rounded-full font-semibold text-sm hover:scale-105 transition-transform active:scale-95">
            Join Now
          </Link>
        </div>
      </nav>

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative pt-20 pb-32 px-8 overflow-hidden">
          <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2 space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-secondary-container text-on-secondary-container rounded-full text-xs font-bold uppercase tracking-widest font-label">
                <span className="material-symbols-outlined text-sm">eco</span>
                Pioneering Modern Stewardship
              </div>
              <h1 className="text-6xl lg:text-7xl font-extrabold text-primary leading-[1.1] tracking-tight font-headline">
                Track your daily footprint. <span className="text-on-surface-variant">Build greener habits.</span>
              </h1>
              <p className="text-xl text-on-surface-variant leading-relaxed max-w-xl font-body">
                The definitive editorial carbon tracker designed for those who demand clarity, precision, and a more conscious way of living. 
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <Link to="/register" className="bg-litho-gradient text-on-primary px-8 py-4 rounded-full font-bold text-lg hover:scale-105 transition-transform shadow-ambient">
                  Start Logging for Free
                </Link>
                <button className="bg-surface-container text-primary px-8 py-4 rounded-full font-bold text-lg hover:bg-surface-container-high transition-colors border border-outline-variant/15">
                  How it works
                </button>
              </div>
            </div>

            <div className="lg:w-1/2 relative">
              <div className="bg-surface-container-low rounded-xl p-4 relative z-10 shadow-ambient">
                <div className="bg-surface-container-lowest rounded-lg overflow-hidden aspect-[4/3] flex flex-col">
                  <div className="p-6 border-b border-outline-variant/10 flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary-fixed flex items-center justify-center">
                        <span className="material-symbols-outlined text-primary">dashboard</span>
                      </div>
                      <div>
                        <div className="text-xs font-black uppercase tracking-tighter text-on-surface-variant">Daily Dashboard</div>
                        <div className="text-sm font-bold text-primary">Overview • June 12</div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                       <div className="w-2 h-2 rounded-full bg-red-400"></div>
                       <div className="w-2 h-2 rounded-full bg-yellow-400"></div>
                       <div className="w-2 h-2 rounded-full bg-green-400"></div>
                    </div>
                  </div>
                  <div className="flex-grow grid grid-cols-12 gap-4 p-6">
                    <div className="col-span-8 bg-surface-container-low rounded-lg p-6 flex flex-col justify-between">
                      <div className="text-xs font-bold uppercase tracking-widest text-on-surface-variant font-label">Net Emissions</div>
                      <div className="text-5xl font-extrabold text-primary">-12.4%</div>
                      <div className="h-24 w-full bg-surface-container-high rounded-md relative mt-4 overflow-hidden">
                        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-primary/20"></div>
                        <div className="absolute bottom-0 left-0 w-1/2 h-3/4 bg-primary rounded-tr-lg"></div>
                      </div>
                    </div>
                    <div className="col-span-4 space-y-4">
                      <div className="bg-primary text-on-primary p-4 rounded-lg flex flex-col items-center justify-center text-center">
                        <span className="material-symbols-outlined">forest</span>
                        <div className="text-[10px] uppercase font-bold mt-2 font-label">Trees Offset</div>
                        <div className="text-2xl font-black">42</div>
                      </div>
                      <div className="bg-tertiary text-on-tertiary p-4 rounded-lg flex flex-col items-center justify-center text-center">
                        <span className="material-symbols-outlined">bolt</span>
                        <div className="text-[10px] uppercase font-bold mt-2 font-label">Energy Sav.</div>
                        <div className="text-2xl font-black">18kw</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl -z-0"></div>
              <div className="absolute -top-10 -left-10 w-48 h-48 bg-secondary-fixed/30 rounded-full blur-3xl -z-0"></div>
            </div>
          </div>
        </section>

        {/* Impact Section */}
        <section className="px-8 pb-32">
          <div className="max-w-5xl mx-auto bg-litho-gradient rounded-xl p-16 text-center text-on-primary shadow-ambient">
            <h2 className="text-4xl md:text-5xl font-extrabold mb-8 tracking-tight font-headline">
              Your legacy is living. <br />Start measuring it today.
            </h2>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link to="/register" className="bg-surface text-primary px-10 py-4 rounded-full font-bold text-lg hover:bg-surface-bright transition-colors w-full sm:w-auto">
                Get Started for Free
              </Link>
            </div>
            <p className="mt-8 text-on-primary/60 text-sm font-label uppercase tracking-widest">No credit card required. Carbon-neutral hosting.</p>
          </div>
        </section>
      </main>

      <footer className="bg-stone-100 w-full rounded-t-xl mt-auto">
        <div className="max-w-7xl mx-auto flex flex-col items-center gap-12 py-20 px-8">
          <div className="w-full flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
            <div>
              <div className="text-2xl font-black text-primary tracking-tighter mb-2 font-headline">Living Ledger</div>
              <p className="text-on-surface-variant max-w-xs font-body">High-end sustainability tracking for the next generation of global stewards.</p>
            </div>
            <div className="flex flex-wrap gap-8 text-on-surface-variant font-label text-sm tracking-wide uppercase">
              <a className="hover:text-primary transition-colors" href="#">Privacy Policy</a>
              <a className="hover:text-primary transition-colors" href="#">Terms of Service</a>
              <a className="hover:text-primary transition-colors" href="#">Contact</a>
            </div>
          </div>
          <div className="w-full border-t border-outline-variant/10 pt-12 text-center text-outline text-xs uppercase tracking-widest font-label">
            © 2024 The Living Ledger. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
