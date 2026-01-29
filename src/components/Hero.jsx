import Badge from "./Badge";
import EmailForm from "./EmailForm";
import Logo from "./Logo";
import Socials from "./Socials";
import CountdownTimer from "./CountdownTimer";

const Hero = () => {
  return (
    <>
      <div className="min-h-screen w-[95%] border-none rounded-lg shadow-lg mx-auto relative overflow-hidden flex flex-col items-center justify-center text-center">

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-royal-brown via-[#1e100a] to-[#150a05] opacity-100 z-0"></div>

        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-royal-gold to-transparent opacity-50"></div>

        <div className="relative z-10 flex flex-col items-center max-w-5xl mx-auto w-full px-4 py-12 md:py-16">

          {/* Brand Identity */}
          <div className="flex flex-col items-center gap-6 mb-8 md:mb-10">
            <Logo />
            <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl text-royal-cream font-light italic opacity-90 leading-tight tracking-wide">
              Brew the <span className="text-royal-gold/90">Royal Tradition</span>
            </h2>
          </div>

          {/* Value Proposition */}
          <p className="font-sans text-royal-cream/70 max-w-3xl text-lg md:text-xl leading-relaxed mb-12">
            Experience the authentic taste of premium chai, crafted for royalty.
            <br />
            Our curated blend of spices and finest tea leaves is coming to your
            cup soon.
          </p>

          {/* Launch Timer Section */}
          <div className="flex flex-col items-center gap-4 mb-5 w-full">
            <Badge />
            <div className="scale-90 md:scale-100 transform origin-center">
              <CountdownTimer />
            </div>
          </div>

          {/* Call to Action */}
          <div className="w-full max-w-md mb-8 relative z-20">
            <EmailForm />
          </div>

          {/* Social Proof */}
          <div className="mt-4">
            <Socials />
          </div>

        </div>
        <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-royal-gold to-transparent opacity-50"></div>
      </div>
      <footer className="text-center my-3 text-xs font-sans">
        &copy; {new Date().getFullYear()} Chai Culture. All rights reserved.
      </footer>
    </>
  );
};

export default Hero;
