import news1 from "../assets/News1.png"
import news2 from "../assets/News2.png"
import news3 from "../assets/News3.png"
import news4 from "../assets/News4.png"
import news5 from "../assets/News5.png"
import news6 from "../assets/News6.png"

const defaultNewsItems = [
  {
    id: 1,
    image: news1,
    title: "Encouraging Craftsmanship",
    description: "Learning provides the environment and inspiration to create and exhibit that brings people together to build connections to community.",
  },
  {
    id: 2,
    image: news2,
    title: "Encouraging Craftsmanship",
    description: "Learning provides the environment and inspiration to create and exhibit that brings people together to build connections to community.",
  },
  {
    id: 3,
    image: news3,
    title: "Encouraging Craftsmanship",
    description: "Learning provides the environment and inspiration to create and exhibit that brings people together to build connections to community.",
  },
  {
    id: 4,
    image:news4,
    title: "Encouraging Craftsmanship",
    description: "Learning provides the environment and inspiration to create and exhibit that brings people together to build connections to community.",
  },
  {
    id: 5,
    image: news5,
    title: "Encouraging Craftsmanship",
    description: "Learning provides the environment and inspiration to create and exhibit that brings people together to build connections to community.",
  },
  {
    id: 6,
    image: news6,
    title: "Encouraging Craftsmanship",
    description: "Learning provides the environment and inspiration to create and exhibit that brings people together to build connections to community.",
  },
];

const TalaInNews = ({ 
  prefix = "Tala In",
  highlight = "News",
  news = defaultNewsItems 
}) => {
  return (
    <section id="news" className="w-full bg-black font-josefin py-16 md:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-12 sm:space-y-16">
        
        {/* Heading: "News" scaled noticeably larger than "Tala In" */}
        <div className="flex items-baseline justify-center sm:justify-start space-x-3">
          <h2 className="text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] flex items-baseline gap-3">
            <span className="text-3xl sm:text-4xl md:text-5xl font-light tracking-wide text-off-white">
              {prefix}
            </span>
            <span className="text-5xl sm:text-5xl md:text-5xl font-bold tracking-wider text-white">
              {highlight}
            </span>
          </h2>
        </div>

        {/* 3x2 News Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {news.map((item) => (
            <article key={item.id} className="flex flex-col space-y-4 group">
              
              {/* Image Container */}
              <div className="w-full h-[220px] sm:h-[240px] md:h-[260px] overflow-hidden rounded-xs bg-neutral-950">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              {/* Red Title */}
              <h3 className="text-base sm:text-lg font-bold text-red tracking-wide drop-shadow-[0_1px_4px_rgba(255,0,0,0.2)]">
                {item.title}
              </h3>

              {/* Description Text */}
              <p className="text-xs sm:text-sm leading-relaxed text-off-white/75 font-light drop-shadow-[0_1px_4px_rgba(0,0,0,0.85)]">
                {item.description}
              </p>

            </article>
          ))}
        </div>

      </div>
    </section>
  );
};

export default TalaInNews;
