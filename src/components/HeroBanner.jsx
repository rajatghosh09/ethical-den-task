import BannerButton from './BannerButton';
import bannerImage from '../assets/Banner.png';

const HeroBanner = ({
  title = "Tala Prattoy",
  primaryCta = { label: "Art Walkthrough", href: "#walkthrough" },
  secondaryCta = { label: "Privileged Entry", href: "#entry" },
  backgroundImage = bannerImage,
}) => {
  return (
    <section className="relative w-full min-h-[580px] md:min-h-[680px] bg-black font-josefin overflow-hidden flex items-center justify-center py-12 px-4 sm:px-6">
      
      {/* Banner artwork */}
      <img
        src={backgroundImage}
        alt="Tala Prattoy festival artwork"
        className="absolute inset-0 h-full w-full object-cover object-center opacity-90"
      />

      {/* 2. Dark Vignette Center Blur Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent pointer-events-none" />
      <div className="absolute inset-0 bg-radial-vignette from-transparent via-black/15 to-black/40 pointer-events-none" />

      {/* 3. Floating Center Content */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-4 max-w-4xl mx-auto">
        
        {/* Main Title with heavy black drop shadow / shade effect */}
        <h1 
          className="relative top-5 text-5xl sm:text-7xl md:text-8xl lg:text-8xl font-bold tracking-wider text-white select-none drop-shadow-[0_10px_20px_rgba(0,0,0,1)] [text-shadow:_0_4px_25px_rgb(0_0_0_/_90%),_0_8px_40px_rgb(0_0_0_/_95%)] mb-8"
        >
          {title}
        </h1>

        {/* Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 mt-2">
          <BannerButton 
            label={primaryCta.label} 
            href={primaryCta.href} 
            variant="primary" 
          />
          <BannerButton 
            label={secondaryCta.label} 
            href={secondaryCta.href} 
            variant="outline" 
          />
        </div>
      </div>

      {/* Bottom Fade to black transition */}
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black to-transparent pointer-events-none" />
    </section>
  );
};

export default HeroBanner;
