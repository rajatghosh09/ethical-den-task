import BannerButton from './BannerButton';

const AdvertiseSection = ({
  headingLight = "Advertise",
  headingBold = "With Us",
  description = "Tala Prattyoy upholds the art aspects of Durga Puja. Essence of creativity combining the tools and methods of art and art installations interpreting the formative stages of the festival.",
  ctaButton = {
    label: "Apply Now",
    href: "#apply",
    onClick: () => {}
  }
}) => {
  return (
    <section id="advertise" className="w-full bg-black font-josefin py-12 px-4 sm:px-6 lg:px-8">
      {/* Dark Banner Card */}
      <div className="max-w-7xl mx-auto bg-[#181818] rounded-xs px-8 sm:px-12 lg:px-16 py-12 md:py-16">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 md:gap-12">
          
          {/* Left Column: Heading & Description */}
          <div className="max-w-2xl space-y-4">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-normal tracking-wide text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
              {headingLight} <span className="font-bold">{headingBold}</span>
            </h2>
            
            <p className="text-xs sm:text-sm leading-relaxed text-off-white/70 font-light drop-shadow-[0_1px_4px_rgba(0,0,0,0.85)]">
              {description}
            </p>
          </div>

          {/* Right Column: Reusable BannerButton */}
          <div className="flex-shrink-0 self-start md:self-center">
            <BannerButton
              label={ctaButton.label}
              href={ctaButton.href}
              onClick={ctaButton.onClick}
              variant="primary"
            />
          </div>

        </div>
      </div>
    </section>
  );
};

export default AdvertiseSection;