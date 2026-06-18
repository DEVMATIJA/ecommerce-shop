import { Link } from "react-router-dom";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const Home = () => {
  useGSAP(() => {
    gsap.from(".hero-badge", {
      opacity: 0,
      y: 30,
      duration: 0.8,
    });

    gsap.from(".hero-title", {
      opacity: 0,
      y: 60,
      duration: 1,
      delay: 0.2,
    });

    gsap.from(".hero-text", {
      opacity: 0,
      y: 40,
      duration: 0.8,
      delay: 0.5,
    });

    gsap.from(".hero-btn", {
      opacity: 0,
      scale: 0.8,
      duration: 0.7,
      delay: 0.8,
    });

    gsap.from(".glow", {
      opacity: 0,
      duration: 1.5,
      ease: "power3.out",
    });
    gsap.from(".glass-panel", {
      opacity: 0,
      x: 150,
      duration: 1.4,
      ease: "power3.out",
    });
  }, []);

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-8 pt-24">

      <div className="glow absolute h-[500px] w-[500px] rounded-full bg-blue-600/20 blur-3xl" />

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 md:grid-cols-2">

        {/* LEVA STRANA */}
        <div>
          <p className="hero-badge mb-4 text-sm uppercase tracking-[0.4em] text-blue-400">
            Premium Tech Store
          </p>

          <h1 className="hero-title mb-6 text-4xl font-bold leading-tight sm:text-5xl md:text-7xl">
            Experience the future of technology.
          </h1>

          <p className="hero-text mb-8 max-w-xl text-base text-gray-400 md:text-lg">
            Discover premium phones, laptops and accessories with a modern shopping experience.
          </p>

          <Link
            to="/products"
            className="hero-btn inline-block w-full rounded-full bg-white px-8 py-4 text-center md:w-auto font-semibold text-black transition hover:bg-blue-500 hover:text-white"
          >
            Shop Now
          </Link>
        </div>

        {/* DESNA STRANA */}
        <div className="glass-panel relative h-[300px] md:h-[500px] overflow-hidden rounded-[3rem] border border-white/10 bg-white/5 backdrop-blur-xl">

          <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent" />

          <div className="absolute left-10 top-10 h-24 w-24 rounded-full bg-blue-500/20 blur-3xl" />

          <div className="absolute bottom-10 right-10 h-32 w-32 rounded-full bg-purple-500/20 blur-3xl" />

          <div className="flex h-full items-center justify-center">
            <h2 className="text-5xl md:text-8xl font-bold text-white/10">
              DevPieces
            </h2>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Home;