
const BannerButton = ({ 
  label, 
  href = "#", 
  variant = "primary", 
  onClick 
}) => {
  const isPrimary = variant === "primary";

  return (
    <a
      href={href}
      onClick={onClick}
      className={`px-7 py-3 rounded-xl font-josefin text-sm md:text-base font-semibold tracking-wider transition-all duration-300 shadow-lg select-none active:scale-95 ${
        isPrimary
          ? "bg-white text-red hover:bg-off-white shadow-[0_4px_20px_rgba(0,0,0,0.8)]"
          : "bg-black/60 text-off-white border border-red hover:bg-red/10 hover:text-white shadow-[0_4px_20px_rgba(255,0,0,0.15)] backdrop-blur-sm"
      }`}
    >
      {label}
    </a>
  );
};

export default BannerButton;