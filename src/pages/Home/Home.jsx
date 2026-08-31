import AboutSection from "../../components/AboutSection";
import HeroBanner from "../../components/HeroBanner";
import Navbar from "../../components/Navbar";
import discover from "../../assets/discoverimg.png";
import ft1 from "../../assets/feature1.png";
import ft2 from "../../assets/feature2.png";
import ft3 from "../../assets/feature3.png";
import ft4 from "../../assets/feature4.png";
import ftvid from "../../assets/featurevid.png";
import AwardSection from "../../components/AwardSection";
import AdvertiseSection from "../../components/AdvertiseSection";
import gallery1 from "../../assets/gallery1.png";
import gallery2 from "../../assets/gallery2.png";
import gallery3 from "../../assets/gallery3.png";
import gallery4 from "../../assets/gallery4.png";
import gallery5 from "../../assets/gallery5.png";
import gallery6 from "../../assets/gallery6.png";
import gallery7 from "../../assets/gallery7.png";
import gallery8 from "../../assets/gallery8.png";
import TalaInNews from "../../components/TalaInNews";
import Footer from "../../components/Footer";

const dummyYoutubeUrl = "https://youtu.be/VkNBPmgUCxc?si=OLyB_3-xZfDGh3RC";

// counter data
const statsData = [
  { value: "500K+", label: "Existing Partnerships" },
  { value: "5M", label: "Existing Partnerships" },
  { value: "100K+", label: "Existing Partnerships" },
  { value: "5M", label: "Award Winning" },
];

// feature section data
const featuresData = [
  {
    image: ft1,
    title: "Durga Puja Art 2024",
    description:
      "Tala Prattoy, endeavouring towards global art forever, projects this year's Durga Puja Art as celebrating the journey of a Durga Puja Artist. It thus highlights Kahan - a narration by Susanta Paul, the Artist of high repute.",
  },
  {
    image: ft2,
    title: "Watch Art with Artist",
    description:
      "2024 introduces a never-seen-before guided walkthrough in Tala Prattoy Durga Puja Art venue where visitors may, in groups, see the artworks through a smooth walk with a guide. Here the guide is the Artist himself. This programme is chargeable and the visitors have to buy tickets for booking the slots at different times.",
  },
  {
    image: ft3,
    title: "Encouraging Craftsmanship",
    description:
      "Learning provides the environment and inspiration to create and exhibit that brings people together to build connections to community.",
  },
  {
    image: ft4,
    title: "Promotion of Installation Art",
    description:
      "Installation Art is an artistic genre of multi-dimensional works which are generally site-specific. It's aim - to see a generation of exquisite artists to emerge.",
  },
];

// gallery images placeholder data
const galleryImages = {
  row1Left: gallery1,
  row1Right: gallery2,
  row2Left: gallery3,
  row2Right: gallery4,
  row3Left: gallery5,
  row3Right: gallery6,
  row4Left: gallery7,
  row4Right: gallery8,
};

const Home = () => {
  return (
    <>
      <Navbar />
      <HeroBanner />
      <AboutSection />

      {/* discover section */}
      <section
        id="discover"
        className="w-full bg-black font-josefin py-16 md:py-24 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Side: Video Thumbnail with Play Button */}
          <div className="lg:col-span-7 relative w-full h-[180px] sm:h-[360px] md:h-[320px] rounded-sm overflow-hidden flex items-center justify-center group">
            <img
              src={discover}
              alt="Discover Tala Art Installation Video"
              className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
            />

            {/* YouTube Play Button Link */}
            <a
              href={dummyYoutubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Play video on YouTube"
              className="absolute z-10 flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-full border-[3px] border-white bg-black/30 backdrop-blur-xs text-white transition-all duration-300 hover:scale-110 hover:bg-black/50 hover:border-off-white active:scale-95 shadow-[0_4px_20px_rgba(0,0,0,0.8)]"
            >
              <svg
                className="w-6 h-6 sm:w-8 sm:h-8 fill-current translate-x-0.5"
                viewBox="0 0 24 24"
              >
                <polygon points="5 3 19 12 5 21 5 3" />
              </svg>
            </a>
          </div>

          {/* Right Side: Heading & Text */}
          <div className="lg:col-span-5 flex flex-col space-y-6">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-normal tracking-wide text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
              Discover <span className="font-bold">Tala</span>
            </h2>

            <div className="space-y-4 text-xs sm:text-sm leading-relaxed text-off-white/80 font-light drop-shadow-[0_1px_4px_rgba(0,0,0,0.85)]">
              <p>
                Tala Prattoy upholds the art aspects of Durga Puja. Essence of
                creativity combining the tools and methods of art and art
                installations interpreting the formative stages of the festival.
                Tala Prattoy’s work emphasis has always been on Durga Puja as a
                specific art genre where the public space is being transformed
                into an art venue. We are committed to make that art global.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* stats / counter section */}
      <section className="w-full bg-black font-josefin py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto bg-[#141414] rounded-xs px-8 sm:px-12 lg:px-16 py-12 md:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">
            {/* Left Column: Heading & Description */}
            <div className="lg:col-span-5 flex flex-col space-y-4">
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-normal tracking-wide text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
                Lorem <span className="font-bold">Ipsum</span>
              </h2>
              <p className="text-xs sm:text-sm leading-relaxed text-off-white/70 font-light drop-shadow-[0_1px_4px_rgba(0,0,0,0.85)]">
                Tala Prattoy upholds the art aspects of Durga Puja. Essence of
                creativity combining the tools and methods of art and art
                installations interpreting the formative stages of the festival.
              </p>
            </div>

            {/* Right Column: 2x2 Stats Grid */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-10 sm:gap-y-12">
              {statsData.map((stat, index) => (
                <div key={index} className="flex items-baseline space-x-3">
                  <span className="text-3xl sm:text-4xl lg:text-5xl font-bold text-red tracking-tight drop-shadow-[0_2px_8px_rgba(255,0,0,0.3)]">
                    {stat.value}
                  </span>
                  <span className="text-xs sm:text-sm text-off-white/80 font-normal tracking-wide drop-shadow-[0_1px_4px_rgba(0,0,0,0.85)]">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* objective & features section */}
      <section
        id="features"
        className="w-full bg-black font-josefin py-16 md:py-24 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-7xl mx-auto space-y-16 sm:space-y-20">
          {/* Section Heading */}
          <div className="text-center space-y-4 max-w-2xl mx-auto">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-normal tracking-wide text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
              Objective <span className="font-normal">&</span>{" "}
              <span className="font-bold">features</span>
            </h2>
            <p className="text-[11px] sm:text-xs text-off-white/70 font-light tracking-wide leading-relaxed drop-shadow-[0_1px_4px_rgba(0,0,0,0.85)]">
              Learning provides the environment and inspiration to create and
              exhibit that brings people together to build connections to
              community.
            </p>
          </div>

          {/* 2x2 Feature Grid with Overlay Text & Hover Popup */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {featuresData.map((item, index) => (
              <div
                key={index}
                className="relative w-full h-[280px] sm:h-[340px] md:h-[380px] overflow-hidden rounded-sm bg-neutral-950 group cursor-pointer"
              >
                {/* Background Image */}
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover object-center transition-all duration-700 group-hover:scale-110 group-hover:brightness-75"
                />

                {/* Dark Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent transition-opacity duration-300 pointer-events-none" />

                {/* Text Container Positioned Over the Image */}
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 flex flex-col justify-end z-10">
                  {/* Title (Always visible, moves up on hover) */}
                  <h3 className="text-lg sm:text-xl font-bold text-red tracking-wide drop-shadow-[0_2px_8px_rgba(0,0,0,1)] transition-transform duration-300 group-hover:-translate-y-1">
                    {item.title}
                  </h3>

                  {/* Description (Hidden by default, pops up on hover) */}
                  <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-all duration-300 ease-in-out">
                    <div className="overflow-hidden">
                      <p className="pt-3 text-xs sm:text-sm leading-relaxed text-off-white/90 font-light drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)] opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Full-Width Feature Video Spotlight */}
          <div className="relative w-full h-[320px] sm:h-[460px] md:h-[540px] rounded-sm overflow-hidden flex items-center justify-center group bg-neutral-950">
            <img
              src={ftvid}
              alt="Feature Spotlight Installation Video"
              className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
            />

            {/* Center YouTube Play Button */}
            <a
              href={dummyYoutubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Play feature video on YouTube"
              className="absolute z-10 flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-full border-[3px] border-white bg-black/30 backdrop-blur-xs text-white transition-all duration-300 hover:scale-110 hover:bg-black/50 hover:border-off-white active:scale-95 shadow-[0_4px_20px_rgba(0,0,0,0.8)]"
            >
              <svg
                className="w-6 h-6 sm:w-8 sm:h-8 fill-current translate-x-0.5"
                viewBox="0 0 24 24"
              >
                <polygon points="5 3 19 12 5 21 5 3" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* award sections */}
      <AwardSection />

      {/* AdvertiseSection */}
      <AdvertiseSection />

      {/* gallery section */}
      <section
        id="gallery"
        className="w-full bg-black font-josefin py-16 md:py-24 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-7xl mx-auto space-y-12 sm:space-y-16">
          {/* Section Heading */}
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-wide text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
              Gallery
            </h2>
            <p className="text-xs sm:text-sm text-off-white/75 font-light tracking-wide leading-relaxed drop-shadow-[0_1px_4px_rgba(0,0,0,0.85)]">
              Learning provides the environment and inspiration to create and
              exhibit that brings people together to build connections to
              community.
            </p>
          </div>

          {/* Gallery Rows Layout */}
          <div className="space-y-4 sm:space-y-6">
            {/* Row 1: Left wide (60%), Right narrow (40%) */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6">
              <div className="md:col-span-7 h-[260px] sm:h-[340px] md:h-[400px] overflow-hidden rounded-xs bg-neutral-950">
                <img
                  src={galleryImages.row1Left}
                  alt="Gallery artwork 1"
                  className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-105"
                />
              </div>
              <div className="md:col-span-5 h-[260px] sm:h-[340px] md:h-[400px] overflow-hidden rounded-xs bg-neutral-950">
                <img
                  src={galleryImages.row1Right}
                  alt="Gallery artwork 2"
                  className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-105"
                />
              </div>
            </div>

            {/* Row 2: Left 50%, Right 50% */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              <div className="h-[260px] sm:h-[320px] md:h-[360px] overflow-hidden rounded-xs bg-neutral-950">
                <img
                  src={galleryImages.row2Left}
                  alt="Gallery artwork 3"
                  className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-105"
                />
              </div>
              <div className="h-[260px] sm:h-[320px] md:h-[360px] overflow-hidden rounded-xs bg-neutral-950">
                <img
                  src={galleryImages.row2Right}
                  alt="Gallery artwork 4"
                  className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-105"
                />
              </div>
            </div>

            {/* Row 3: Left wide (65%), Right narrow (35%) */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6">
              <div className="md:col-span-8 h-[260px] sm:h-[340px] md:h-[380px] overflow-hidden rounded-xs bg-neutral-950">
                <img
                  src={galleryImages.row3Left}
                  alt="Gallery artwork 5"
                  className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-105"
                />
              </div>
              <div className="md:col-span-4 h-[260px] sm:h-[340px] md:h-[380px] overflow-hidden rounded-xs bg-neutral-950">
                <img
                  src={galleryImages.row3Right}
                  alt="Gallery artwork 6"
                  className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-105"
                />
              </div>
            </div>

            {/* Row 4: Left narrow (40%), Right wide (60%) */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6">
              <div className="md:col-span-5 h-[260px] sm:h-[340px] md:h-[400px] overflow-hidden rounded-xs bg-neutral-950">
                <img
                  src={galleryImages.row4Left}
                  alt="Gallery artwork 7"
                  className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-105"
                />
              </div>
              <div className="md:col-span-7 h-[260px] sm:h-[340px] md:h-[400px] overflow-hidden rounded-xs bg-neutral-950">
                <img
                  src={gallery8}
                  alt="Gallery artwork 8"
                  className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-105"
                />
              </div>
            </div>
          </div>
        </div>
          </section>
          
          {/* News Section */}
          <TalaInNews/>

          {/* footer */}
          <Footer/>
    </>
  );
};

export default Home;
