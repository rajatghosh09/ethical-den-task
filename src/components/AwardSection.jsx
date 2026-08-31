const MassArtBadge = () => (
  <div className="flex flex-col items-center group cursor-pointer">
    <div className="relative w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 rounded-full bg-red flex items-center justify-center p-3 shadow-[0_4px_20px_rgba(255,0,0,0.35)] transition-transform duration-300 group-hover:scale-110 group-hover:shadow-[0_8px_30px_rgba(255,0,0,0.5)]">
      <svg
        viewBox="0 0 100 100"
        className="w-full h-full text-white fill-none stroke-white"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* 'm' logo silhouette */}
        <line x1="20" y1="28" x2="20" y2="72" strokeWidth="5" />
        <path d="M 20 45 C 20 28, 48 28, 48 45 L 48 72" fill="none" strokeWidth="4" />
        <path d="M 48 45 C 48 28, 76 28, 76 45 L 76 72" fill="none" strokeWidth="4" />
        <line x1="16" y1="62" x2="82" y2="62" strokeWidth="3" />
      </svg>
    </div>
    <span className="mt-4 text-base sm:text-lg font-normal text-red tracking-wider transition-colors duration-200 group-hover:text-white drop-shadow-[0_2px_8px_rgba(255,0,0,0.2)]">
      massArt
    </span>
  </div>
);

const AwardSection = ({
  title = "Award",
  subtitle = "Learning provides the environment and inspiration to create and exhibit that brings people together to build connections to community.",
  awards = [
    { id: 1, name: "massArt", imgUrl: null },
    { id: 2, name: "massArt", imgUrl: null },
    { id: 3, name: "massArt", imgUrl: null },
    { id: 4, name: "massArt", imgUrl: null },
    { id: 5, name: "massArt", imgUrl: null },
  ]
}) => {
  return (
    <section id="awards" className="w-full bg-black font-josefin py-16 md:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-12 sm:space-y-16">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-wide text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
            {title}
          </h2>
          <p className="text-xs sm:text-sm text-off-white/75 font-light tracking-wide leading-relaxed drop-shadow-[0_1px_4px_rgba(0,0,0,0.85)]">
            {subtitle}
          </p>
        </div>

        {/* 5-Column Award Badges Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8 sm:gap-10 items-center justify-items-center">
          {awards.map((award, index) => (
            <div key={award.id || index} className="w-full flex justify-center">
              {award.imgUrl ? (
                <div className="flex flex-col items-center group cursor-pointer">
                  <div className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 rounded-full overflow-hidden bg-neutral-950 p-2 border border-neutral-800 transition-transform duration-300 group-hover:scale-110 shadow-[0_4px_20px_rgba(0,0,0,0.8)]">
                    <img
                      src={award.imgUrl}
                      alt={award.name}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <span className="mt-4 text-base sm:text-lg font-normal text-red tracking-wider group-hover:text-white transition-colors duration-200">
                    {award.name}
                  </span>
                </div>
              ) : (
                <MassArtBadge />
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default AwardSection;