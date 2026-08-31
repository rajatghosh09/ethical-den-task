import { useState } from "react";
import AboutSection from "../../components/AboutSection";
import HeroBanner from "../../components/HeroBanner";
import Navbar from "../../components/Navbar";

import yr1 from "../../assets/yr1.png";
import yr2 from "../../assets/yr2.png";
import yr3 from "../../assets/yr3.png";
import yr4 from "../../assets/yr4.png";
import yr5 from "../../assets/yr5.png";
import yr6 from "../../assets/yr6.png";
import yr7 from "../../assets/yr7.png";
import yr8 from "../../assets/yr8.png";
import vision1 from "../../assets/vission1.png";
import vision2 from "../../assets/discoverimg.png";
import AdvertiseSection from "../../components/AdvertiseSection";
import AwardSection from "../../components/AwardSection";
import TalaInNews from "../../components/TalaInNews";
import partner1 from "../../assets/partner1.png";
import partner2 from "../../assets/partner2.png";
import Footer from "../../components/Footer";

// timeline
const timelineData = [
  {
    year: "2024",
    text: "Tala Prattoy upholds the art aspects of Durga Puja. Essence of creativity combining the tools and methods of art and art installations interpreting the formative stages of the festival. Tala Prattoy's work emphasis has always been on Durga Puja as a specific art genre where the public space is being transformed into an art venue. We are committed to make that art global.",
    image: yr1,
  },
  {
    year: "2023",
    text: "Tala Prattoy upholds the art aspects of Durga Puja. Essence of creativity combining the tools and methods of art and art installations interpreting the formative stages of the festival. Tala Prattoy's work emphasis has always been on Durga Puja as a specific art genre where the public space is being transformed into an art venue. We are committed to make that art global.",
    image: yr2,
  },
  {
    year: "2022",
    text: "Tala Prattoy upholds the art aspects of Durga Puja. Essence of creativity combining the tools and methods of art and art installations interpreting the formative stages of the festival. Tala Prattoy's work emphasis has always been on Durga Puja as a specific art genre where the public space is being transformed into an art venue. We are committed to make that art global.",
    image: yr3,
  },
  {
    year: "2021",
    text: "Tala Prattoy upholds the art aspects of Durga Puja. Essence of creativity combining the tools and methods of art and art installations interpreting the formative stages of the festival. Tala Prattoy's work emphasis has always been on Durga Puja as a specific art genre where the public space is being transformed into an art venue. We are committed to make that art global.",
    image: yr4,
  },
  {
    year: "2020",
    text: "Tala Prattoy upholds the art aspects of Durga Puja. Essence of creativity combining the tools and methods of art and art installations interpreting the formative stages of the festival. Tala Prattoy's work emphasis has always been on Durga Puja as a specific art genre where the public space is being transformed into an art venue. We are committed to make that art global.",
    image: yr5,
  },
  {
    year: "2019",
    text: "Tala Prattoy upholds the art aspects of Durga Puja. Essence of creativity combining the tools and methods of art and art installations interpreting the formative stages of the festival. Tala Prattoy's work emphasis has always been on Durga Puja as a specific art genre where the public space is being transformed into an art venue. We are committed to make that art global.",
    image: yr6,
  },
  {
    year: "2018",
    text: "Tala Prattoy upholds the art aspects of Durga Puja. Essence of creativity combining the tools and methods of art and art installations interpreting the formative stages of the festival. Tala Prattoy's work emphasis has always been on Durga Puja as a specific art genre where the public space is being transformed into an art venue. We are committed to make that art global.",
    image: yr7,
  },
  {
    year: "2017",
    text: "Tala Prattoy upholds the art aspects of Durga Puja. Essence of creativity combining the tools and methods of art and art installations interpreting the formative stages of the festival. Tala Prattoy's work emphasis has always been on Durga Puja as a specific art genre where the public space is being transformed into an art venue. We are committed to make that art global.",
    image: yr8,
  },
];

// vision slider data
const visionSlides = [
  {
    id: 1,
    titlePrefix: "Our",
    titleHighlight: "Vision",
    description:
      "Tala Prattoy upholds the art aspects of Durga Puja. Essence of creativity combining the tools and methods of art and art installations interpreting the formative stages of the festival. Tala Prattoy’s work emphasis has always been on Durga Puja as a specific art genre where the public space is being transformed into an art venue. We are committed to make that art global.Tala Prattoy upholds the art aspects of Durga Puja. Essence of creativity combining the tools and methods of art and art installations interpreting the formative stages of the festival. Tala Prattoy’s work emphasis has always been on Durga Puja as a specific art genre where the public space is being transformed into an art venue. We are committed to make that art global.",
    bgImage: vision1,
  },
  {
    id: 2,
    titlePrefix: "Our",
    titleHighlight: "Mission",
    description:
      "Essence of creativity combining the tools and methods of art and art installations interpreting the formative stages of the festival. Tala Prattoy’s work emphasis has always been on Durga Puja as a specific art genre where the public space is being transformed into an art venue. We are committed to make that art global.",
    bgImage: vision2,
  },
];

const About = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const prevSlide = () => {
    setCurrentSlide((prev) =>
      prev === 0 ? visionSlides.length - 1 : prev - 1,
    );
  };

  const nextSlide = () => {
    setCurrentSlide((prev) =>
      prev === visionSlides.length - 1 ? 0 : prev + 1,
    );
  };

  return (
    <div className="bg-black text-white min-h-screen">
      {/* navbar */}
      <Navbar />

      {/* banner */}
      <HeroBanner />

      {/* about tala */}
      <AboutSection />

      {/* tala through the years - timeline section */}
      <section
        id="timeline"
        className="w-full bg-black font-josefin py-16 md:py-24 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-7xl mx-auto space-y-16">
          {/* Section Heading */}
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-normal tracking-wide text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
            Tala Through the <span className="font-bold">Years</span>
          </h2>

          {/* Timeline List */}
          <div className="relative">
            {/* Vertical White Line */}
            <div className="absolute left-[68px] sm:left-[85px] top-4 bottom-4 w-[3px] bg-white" />

            <div className="space-y-12 sm:space-y-16">
              {timelineData.map((item, index) => (
                <div
                  key={index}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative"
                >
                  {/* Left Column: Year + Red Dot Marker + Description */}
                  <div className="lg:col-span-6 flex items-start space-x-6 sm:space-x-8">
                    {/* Year Label */}
                    <span className="w-10 sm:w-12 text-sm sm:text-base font-bold text-white tracking-wider flex-shrink-0 pt-0.5">
                      {item.year}
                    </span>

                    {/* Glowing Red Dot */}
                    <div className="relative flex-shrink-0 z-10 -ml-[4.5px] sm:-ml-[4.5px] mt-1.5">
                      <div className="w-3 h-3 rounded-full bg-red shadow-[0_0_10px_#FF0000]" />
                    </div>

                    {/* Paragraph */}
                    <p className="text-xs sm:text-sm leading-relaxed text-off-white/80 font-light drop-shadow-[0_1px_4px_rgba(0,0,0,0.85)] pl-2 sm:pl-4">
                      {item.text}
                    </p>
                  </div>

                  {/* Right Column: Installation Artwork Image */}
                  <div className="ml-32 w-[calc(100%-8rem)] h-[180px] sm:h-[240px] md:ml-44 md:w-[calc(100%-11rem)] md:h-[260px] lg:col-span-6 lg:ml-0 lg:h-[320px] lg:w-full overflow-hidden rounded-xs bg-neutral-950">
                    <img
                      src={item.image}
                      alt={`Tala Prattoy Installation ${item.year}`}
                      className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-105"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* our vision section */}
      <section
        id="vision"
        className="w-full bg-black font-josefin py-12 md:py-20 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-7xl mx-auto relative min-h-[480px] sm:min-h-[560px] md:min-h-[620px] rounded-xs overflow-hidden flex items-center p-6 sm:p-12 lg:p-16">
          {/* Background Artwork Showcase */}
          <img
            src={visionSlides[currentSlide].bgImage}
            alt="Vision Background"
            className="absolute inset-0 w-full h-full object-cover object-right md:object-center transition-all duration-700"
          />

          {/* Vignette Gradients */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/60 pointer-events-none" />

          {/* Glassmorphism Card Overlay */}
          <div className="relative z-10 max-w-xl bg-black/40 backdrop-blur-md border border-white/10 rounded-sm p-6 sm:p-10 space-y-6 shadow-[0_8px_32px_rgba(0,0,0,0.8)]">
            {/* Title */}
            <h3 className="text-3xl sm:text-4xl lg:text-5xl font-normal tracking-wide text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
              {visionSlides[currentSlide].titlePrefix}{" "}
              <span className="font-bold">
                {visionSlides[currentSlide].titleHighlight}
              </span>
            </h3>

            {/* Description */}
            <p className="text-xs sm:text-sm leading-relaxed text-off-white/80 font-light drop-shadow-[0_1px_4px_rgba(0,0,0,0.85)]">
              {visionSlides[currentSlide].description}
            </p>

            {/* Navigation Arrows */}
            <div className="flex items-center space-x-6 pt-2">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous Vision Slide"
                className="text-white hover:text-red transition-colors duration-200 cursor-pointer focus:outline-none"
              >
                <svg
                  className="w-6 h-6 stroke-current stroke-2 fill-none"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M10 19l-7-7m0 0l7-7m-7 7h18"
                  />
                </svg>
              </button>

              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next Vision Slide"
                className="text-white hover:text-red transition-colors duration-200 cursor-pointer focus:outline-none"
              >
                <svg
                  className="w-6 h-6 stroke-current stroke-2 fill-none"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* advertise */}
      <AdvertiseSection />

      {/* award section */}
      <AwardSection />

      {/* News */}
      <TalaInNews />

      {/* partners & preview show section */}
      <section
        id="partners"
        className="w-full bg-black font-josefin py-16 md:py-24 px-4 sm:px-6 lg:px-8 "
      >
        <div className="max-w-7xl mx-auto space-y-12 sm:space-y-16">
          {/* 2023 Partners Strip */}
          <div className="w-full flex items-center justify-center">
            <img
              src={partner1}
              alt="Preview Show 2023 Partners - UNESCO, massArt, British Council"
              className="w-full max-w-6xl h-auto object-contain select-none"
            />
          </div>

          {/* 2022 Partners Strip */}
          <div className="w-full flex items-center justify-center">
            <img
              src={partner2}
              alt="Preview Show 2022 Partners - UNESCO, massArt, British Council Season of Culture"
              className="w-full max-w-6xl h-auto object-contain select-none"
            />
          </div>
        </div>
      </section>

      {/* footer */}
      <Footer />
    </div>
  );
};

export default About;
