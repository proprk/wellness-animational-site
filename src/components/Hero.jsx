import { IoIosArrowRoundDown } from "react-icons/io";
import { useEffect, useRef, useState } from "react";
import HeroVideoModel from './HeroVideoModel';


const Hero = ({ bubbleSize = 60, bubbleEasing = 0.18, enableOnMobile = false }) => {
  const [animate, setAnimate] = useState(false);

  // bubble state
  const containerRef = useRef(null); // ref to .hero-content (the area where bubble follows)
  const bubbleRef = useRef(null);
  const mouse = useRef({ x: 0, y: 0 });
  const pos = useRef({ x: 0, y: 0 });
  const raf = useRef(null);
  const [visible, setVisible] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setAnimate(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  const isCoarse = typeof window !== "undefined" && window.matchMedia
    ? window.matchMedia("(pointer: coarse)").matches
    : false;
  const shouldRun = enableOnMobile ? true : !isCoarse;

  const lerp = (a, b, t) => a + (b - a) * t;

  const getRelative = (event) => {
  const el = bubbleRef.current?.offsetParent ?? containerRef.current;
  if (!el) return { x: 0, y: 0 };
  const rect = el.getBoundingClientRect();
  const clientX = event.clientX ?? (event.touches && event.touches[0]?.clientX);
  const clientY = event.clientY ?? (event.touches && event.touches[0]?.clientY);
  return { x: clientX - rect.left, y: clientY - rect.top };
};

  const onMove = (e) => {
    const coords = getRelative(e);
    mouse.current.x = coords.x;
    mouse.current.y = coords.y;
    setVisible(true);
  };

  const onLeave = () => setVisible(false);
  const onDown = () => bubbleRef.current?.classList.add("is-pressed");
  const onUp = () => bubbleRef.current?.classList.remove("is-pressed");

  useEffect(() => {
    if (!shouldRun) return;

    const el = containerRef.current;
    if (!el) return;

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseenter", onMove);
    el.addEventListener("mouseleave", onLeave);
    el.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);

    const tMove = (e) => onMove(e);
    const tStart = (e) => { onMove(e); onDown(); };
    const tEnd = () => { onUp(); onLeave(); };

    el.addEventListener("touchstart", tStart, { passive: true });
    el.addEventListener("touchmove", tMove, { passive: true });
    el.addEventListener("touchend", tEnd);

    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseenter", onMove);
      el.removeEventListener("mouseleave", onLeave);
      el.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);

      el.removeEventListener("touchstart", tStart);
      el.removeEventListener("touchmove", tMove);
      el.removeEventListener("touchend", tEnd);
    };
  }, [shouldRun]);

  // animation loop
  useEffect(() => {
    if (!shouldRun) return;

    const animateLoop = () => {
      pos.current.x = lerp(pos.current.x, mouse.current.x, bubbleEasing);
      pos.current.y = lerp(pos.current.y, mouse.current.y, bubbleEasing);

      if (bubbleRef.current) {
        bubbleRef.current.style.left = `${pos.current.x}px`;
        bubbleRef.current.style.top = `${pos.current.y}px`;
      }

      raf.current = requestAnimationFrame(animateLoop);
    };

    raf.current = requestAnimationFrame(animateLoop);
    return () => cancelAnimationFrame(raf.current);
  }, [bubbleEasing, shouldRun]);

  return (
    <> 
      <section onClick={() => setIsModalOpen(!isModalOpen)} ref={containerRef} className="hero relative w-full min-h-screen flex flex-col justify-end items-center text-center py-20 font-light">
        <video
          className="absolute inset-0 w-full h-full object-cover"
          src="/hero-desktop.mp4"
          autoPlay
          loop
          muted
          playsInline
        />

        <div className="absolute inset-0 bg-black/40" />

        <div
          
          className="h-full flex flex-col justify-center items-center relative hero-content text-white w-full"
        >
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

          <hr
            className={`h-[0.2px] w-[90%] mt-10 anim-item ${animate ? "start" : ""}`}
            style={{ ["--i"]: 1 }}
          />

          <div className="flex justify-between items-start w-[90%] mt-5">
            <div className={`anim-item ${animate ? "start" : ""}`} style={{ ["--i"]: 2 }}>
              <IoIosArrowRoundDown />
            </div>

            <div
              className={`anim-item text-center leading-tight ${animate ? "start" : ""}`}
              style={{ ["--i"]: 3 }}
            >
              <p>A lifestyle revolution for a</p>
              <p>sustainable fulfilling future</p>
            </div>

            <p className={`anim-item ${animate ? "start" : ""}`} style={{ ["--i"]: 4 }}>
              Scroll to Explore
            </p>
          </div>

          {shouldRun && (
            <div
              ref={bubbleRef}
              aria-hidden="true"
              className={`bubble-el ${visible ? 'bubble-visible' : 'bubble-hidden'}`}
              style={{
                position: "absolute",
                left: 0,
                top: 0,
                width: `${bubbleSize}px`,
                height: `${bubbleSize}px`,
                transform: "translate(-50%, -50%) scale(1)",
                borderRadius: "9999px",
                border: "1px solid rgba(255,255,255,0.12)",
                backdropFilter: "blur(6px)",
                WebkitBackdropFilter: "blur(6px)",
                background:
                  "radial-gradient(circle at 30% 30%, rgba(255,255,255,0.18), rgba(255,255,255,0.06) 40%, rgba(255,255,255,0.02) 60%, rgba(255,255,255,0.00) 100%)",
                mixBlendMode: "screen",
                zIndex: 40,
                willChange: "transform, left, top, opacity",
                pointerEvents: "none",
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <svg
                viewBox="0 0 24 24"
                width={`${Math.round(bubbleSize * 0.34)}`}
                height={`${Math.round(bubbleSize * 0.34)}`}
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                style={{ display: 'block' }}
              >
                <path d="M8 5v14l11-7L8 5z" stroke="rgba(255,255,255,0.95)" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" />
              </svg>
            </div>
          )}

          <style>{`
            .bubble-el {
              transition: transform 260ms cubic-bezier(.22,.9,.35,1), opacity 260ms ease, width 160ms ease, height 160ms ease;
              opacity: 0;
            }
            /* visible: normal size + full opacity */
            .bubble-el.bubble-visible {
              transform: translate(-50%, -50%) scale(1);
              opacity: 1;
            }
            /* hidden: shrink and fade gracefully */
            .bubble-el.bubble-hidden {
              transform: translate(-50%, -50%) scale(0.25);
              opacity: 0;
            }
            .bubble-el.is-pressed { transform: translate(-50%, -50%) scale(0.86) !important; }

            /* ensure bubble is not shown on coarse pointers unless enabled via prop */
            @media (pointer: coarse) {
              .bubble-el { display: ${enableOnMobile ? 'flex' : 'none'}; }
            }
          `}</style>
        </div>
      
      </section>

      {isModalOpen && <HeroVideoModel isOpen={isModalOpen} onClose={()=> setIsModalOpen(false)}/>}

    </>

  );
};

export default Hero;