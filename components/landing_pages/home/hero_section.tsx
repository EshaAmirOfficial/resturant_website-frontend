import Image from 'next/image';
import Link from 'next/link';
import heroImg from "../../../assets/images/hero/hero2.png";

export default function HeroSection() {
  return (
    // FIX: Mobile par height 500px (h-[500px]) aur desktop par full screen (md:h-screen)
    <section className="relative w-full h-[550px] md:h-screen overflow-hidden flex items-center justify-center">
      
      {/* Background Image Container */}
      <div className="absolute inset-0 z-0">
        <Image
          src={heroImg}
          alt="BiteCraft Fast Food"
          fill
          priority
          quality={100}
          // FIX: object-cover ensure karega ke pic stretch na ho balkay area fill kare
          className="object-cover object-center" 
          sizes="100vw"
        />
        {/* Mobile par overlay thora dark rakhein taake text clear nazar aaye */}
        <div className="absolute inset-0 bg-black/40 md:bg-black/20"></div>
      </div> 

      {/* Content Container */}
      <div className="relative z-10 w-full px-4 flex justify-center items-center">
        <div className="max-w-2xl text-center animate-fadeInUp">
          
          {/* Heading - Responsive sizes */}
           <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight drop-shadow-2xl">

            Crafted With <span className="text-[#FF7F11]">Passion</span>

            <br />

            Delivered With <span className="text-[#E6501B]">Speed</span>

          </h1>

          {/* Tagline */}
          <p className="max-w-md mx-auto text-sm md:text-lg text-white/90 mb-8 font-medium drop-shadow-md">
            Experience premium fast food that delights your taste buds in just 30 minutes.
          </p>

          {/* CTA Button */}
          <Link href="/menu">
            <button className="bg-[#E6501B] hover:bg-[#C3110C] text-white px-8 py-3 md:px-10 md:py-4 rounded-full font-bold text-base md:text-lg transition-all duration-300 hover:scale-105 shadow-xl">
              Order Now
            </button>
          </Link>
        </div>
      </div>

      {/* Scroll Indicator - Hidden on small mobile screens */}
      <div className="hidden sm:block absolute bottom-8 left-1/2 -translate-x-1/2 animate-scrollIndicator">
        <div className="w-5 h-8 border-2 border-white/30 rounded-full flex justify-center p-1">
          <div className="w-1 h-1 bg-white rounded-full"></div>
        </div>
      </div>
    </section>
  );
}