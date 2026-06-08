import React from "react";
import { Zap } from "lucide-react";
import Title from "./Title";
import { gsap } from "gsap";

const Features = () => {
  const [isHover, setIsHover] = React.useState(false);
  const sectionRef = React.useRef(null);

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          gsap.timeline({ defaults: { ease: "power3.out", duration: 0.8 } })
            .fromTo(".gsap-feat-badge", { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1 })
            .fromTo(".gsap-feat-title", { opacity: 0, y: 30 }, { opacity: 1, y: 0 }, "-=0.6")
            .fromTo(".gsap-feat-image", { opacity: 0, x: -50 }, { opacity: 1, x: 0 }, "-=0.5")
            .fromTo(".gsap-feat-card", { opacity: 0, x: 50 }, { opacity: 1, x: 0, stagger: 0.15 }, "-=0.6");
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <div
      id="features"
      ref={sectionRef}
      className="flex flex-col items-center my-10 scroll-mt-12"
    >
      <div className="flex items-center gap-2 text-sm text-green-600 bg-green-400/10 rounded-full px-6 py-1.5 gsap-feat-badge opacity-0">
        <Zap width={14} />
        <span>Simple Process</span>
      </div>

      <div className="gsap-feat-title opacity-0">
        <Title
          title="Build your resume"
          description="Our streamlined process helps you create a professional resume in minutes with intelligent AI-powered tools and features."
        />
      </div>

      <div className="flex flex-col md:flex-row items-center justify-center">
        <img
          className="max-w-2xl w-full xl:-ml-32 gsap-feat-image opacity-0"
          src="https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/features/group-image-1.png"
          alt=""
        />
        <div
          className="px-4 md:px-0"
          onMouseEnter={() => setIsHover(true)}
          onMouseLeave={() => setIsHover(false)}
        >
          <div className="flex items-center justify-center gap-6 max-w-md group cursor-pointer gsap-feat-card opacity-0">
            <div
              className={`p-6 group-hover:bg-violet-100 border border-transparent group-hover:border-violet-300  flex gap-4 rounded-xl transition-colors ${!isHover ? "border-violet-300 bg-violet-100" : ""}`}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-6 stroke-violet-600"
              >
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
              </svg>
              <div className="space-y-2">
                <h3 className="text-base font-semibold text-slate-700">
                  AI-Powered Content
                </h3>
                <p className="text-sm text-slate-600 max-w-xs">
                  Generate professional bullet points and summaries tailored to your target job.
                </p>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-center gap-6 max-w-md group cursor-pointer gsap-feat-card opacity-0">
            <div className="p-6 group-hover:bg-green-100 border border-transparent group-hover:border-green-300 flex gap-4 rounded-xl transition-colors">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-6 stroke-green-600"
              >
                <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
                <line x1="3" x2="21" y1="9" y2="9" />
                <line x1="9" x2="9" y1="21" y2="9" />
              </svg>
              <div className="space-y-2">
                <h3 className="text-base font-semibold text-slate-700">
                  Modern Templates
                </h3>
                <p className="text-sm text-slate-600 max-w-xs">
                  Choose from a variety of ATS-friendly templates designed by industry experts.
                </p>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-center gap-6 max-w-md group cursor-pointer gsap-feat-card opacity-0">
            <div className="p-6 group-hover:bg-orange-100 border border-transparent group-hover:border-orange-300 flex gap-4 rounded-xl transition-colors">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-6 stroke-orange-600"
              >
                <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
              <div className="space-y-2">
                <h3 className="text-base font-semibold text-slate-700">
                  Real-Time Preview
                </h3>
                <p className="text-sm text-slate-600 max-w-xs">
                  See your changes instantly as you type with our intuitive live editor.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap');
            
                * {
                    font-family: 'Poppins', sans-serif;
                }
            `}</style>
    </div>
  );
};

export default Features;
