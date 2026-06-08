import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { gsap } from "gsap";

const CallToAction = () => {
  const { user } = useSelector((state) => state.auth);
  const containerRef = React.useRef(null);

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          gsap.timeline({ defaults: { ease: "power3.out", duration: 0.8 } })
            .fromTo(".gsap-cta-box", { opacity: 0, scale: 0.98, y: 15 }, { opacity: 1, scale: 1, y: 0 })
            .fromTo(".gsap-cta-text", { opacity: 0, x: -30 }, { opacity: 1, x: 0 }, "-=0.5")
            .fromTo(".gsap-cta-btn", { opacity: 0, x: 30 }, { opacity: 1, x: 0 }, "-=0.5");
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (containerRef.current) {
      observer.observe(containerRef.current);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <div
      id="cta"
      ref={containerRef}
      className="border-y border-dashed border-slate-200 w-full max-w-5xl mx-auto px-16 mt-28"
    >
      <div className="flex flex-col md:flex-row text-center md:text-left items-center justify-between gap-8 px-3 md:px-10 border-x border-dashed border-slate-200 py-20 -mt-10 -mb-10 w-full gsap-cta-box opacity-0">
        <p className="text-xl font-medium max-w-sm gsap-cta-text opacity-0">
          Built a professional Resume that helps you stand out and get hired.
        </p>
        <Link
          to={user ? "/app" : "/app?state=register"}
          className="flex items-center gap-2 rounded-md py-3 px-5 bg-green-600 hover:bg-green-700 transition text-white gsap-cta-btn opacity-0"
        >
          <span>Get Started</span>

          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </Link>
      </div>
    </div>
  );
};

export default CallToAction;
