import bleft from "../assets/about2.png"
import tright from "../assets/about1.png"
import bright from "../assets/about3.png"

const AboutSection = ({
  heading = { light: "About", bold: "Tala" },
  paragraphs = [
    "Tala Prattoy upholds the art aspects of Durga Puja. Essence of creativity combining the tools and methods of art and art installations interpreting the formative stages of the festival. Tala Prattoy’s work emphasis has always been on Durga Puja as a specific art genre where the public space is being transformed into an art venue. We are committed to make that art global.Tala Prattoy upholds the art aspects of Durga Puja. Essence of creativity combining the tools and methods of art and art installations interpreting the formative stages of the festival. Tala Prattoy’s work emphasis has always been on Durga Puja as a specific art genre where the public space is being transformed into an art venue. We are committed to make that art global."
  ],
  images = {
    bottomLeft: bleft,
    topRight: tright,
    bottomRight: bright,
  }
}) => {
  return (
    <section id="about" className="w-full bg-black font-josefin py-16 md:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-stretch">
        
        {/* Left Column: Heading, Paragraphs & Bottom Image */}
        <div className="flex flex-col justify-between space-y-8 md:space-y-12">
          <div className="flex flex-col space-y-6 lg:pr-8">
            <h2 className="text-center md:text-left text-4xl sm:text-5xl lg:text-6xl font-normal tracking-wide text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
              {heading.light} <span className="font-bold">{heading.bold}</span>
            </h2>

            <div className="space-y-4 text-xs sm:text-sm leading-relaxed text-off-white/80 font-light drop-shadow-[0_1px_4px_rgba(0,0,0,0.85)]">
              {paragraphs.map((text, idx) => (
                <p key={idx}>{text}</p>
              ))}
            </div>
          </div>

          <div className="w-full h-[280px] sm:h-[340px] md:h-[380px] overflow-hidden rounded-sm">
            <img 
              src={images.bottomLeft} 
              alt="Installation showcase - bottom left" 
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>

        {/* Right Column: Stacked Images */}
        <div className="flex flex-col space-y-8 md:space-y-12">
          <div className="w-full h-[280px] sm:h-[340px] md:h-[380px] overflow-hidden rounded-sm">
            <img 
              src={images.topRight} 
              alt="Installation showcase - top right" 
              className="w-full h-full object-cover object-center"
            />
          </div>

          <div className="w-full h-[280px] sm:h-[340px] md:h-[380px] overflow-hidden rounded-sm">
            <img 
              src={images.bottomRight} 
              alt="Installation showcase - bottom right" 
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>

      </div>
    </section>
  );
};

export default AboutSection;
