import { IoIosArrowRoundDown } from "react-icons/io";
import { useEffect, useState } from "react";

const Hero = () => {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setAnimate(true), 1000); // 1 sec delay after page load
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="hero absolute top-0 left-0 w-full h-full flex flex-col justify-center items-center text-center py-20 font-light">
  
      {/* Background Video */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        src="/hero-desktop.mp4"
        autoPlay
        loop
        muted
        playsInline
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Foreground Content */}
      <div className="min-h-screen flex flex-col justify-end items-center relative hero-content text-white w-full mb-14">

        {/* marquee */}
        <marquee
          direction="left"
          scrollamount="10"
          className={`w-full mt-10 text-9xl font-light flex justify-center items-center anim-item ${
            animate ? "start" : ""
          }`}
          style={{ ["--i"]: 0 }}
        >
          Wellness • Innovation • Nature • Community
        </marquee>

        {/* line */}
        <hr
          className={`h-[0.2px] w-[90%] mt-10 anim-item ${
            animate ? "start" : ""
          }`}
          style={{ ["--i"]: 1 }}
        />

        {/* bottom row */}
        <div className="flex justify-between items-start w-[90%] mt-5">

          <div
            className={`anim-item ${animate ? "start" : ""}`}
            style={{ ["--i"]: 2 }}
          >
            <IoIosArrowRoundDown />
          </div>

          <div
            className={`anim-item text-center leading-tight ${
              animate ? "start" : ""
            }`}
            style={{ ["--i"]: 3 }}
          >
            <p>A lifestyle revolution for a</p>
            <p>sustainable fulfilling future</p>
          </div>

          <p
            className={`anim-item ${animate ? "start" : ""}`}
            style={{ ["--i"]: 4 }}
          >
            Scroll to Explore
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;