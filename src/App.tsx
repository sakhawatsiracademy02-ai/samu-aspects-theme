import { useRef, useEffect, useState, FormEvent } from "react";
import { motion } from "motion/react";
import { Globe, ArrowRight, Instagram, Twitter } from "lucide-react";

import AboutSection from "./components/AboutSection";
import FeaturedVideoSection from "./components/FeaturedVideoSection";
import PhilosophySection from "./components/PhilosophySection";
import ServicesSection from "./components/ServicesSection";

export default function App() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const hasFadedInInitially = useRef(false);
  const isFadingOut = useRef(false);

  // Email input state
  const [email, setEmail] = useState("");
  const [subscriptionState, setSubscriptionState] = useState<"idle" | "success" | "error">("idle");

  // Custom helper to set opacity on the video ref safely
  const setVideoOpacity = (opacity: number) => {
    if (videoRef.current) {
      videoRef.current.style.opacity = String(opacity);
    }
  };

  const handleCanPlay = () => {
    const video = videoRef.current;
    if (!video) return;

    if (!hasFadedInInitially.current) {
      hasFadedInInitially.current = true;
      video.play().then(() => {
        let fadeInStartTime = performance.now();
        const duration = 500; // 500ms

        const animateFadeIn = (now: number) => {
          const elapsed = now - fadeInStartTime;
          const progress = Math.min(elapsed / duration, 1);
          setVideoOpacity(progress);
          if (progress < 1) {
            requestAnimationFrame(animateFadeIn);
          }
        };
        requestAnimationFrame(animateFadeIn);
      }).catch((err) => {
        console.warn("Initially muted play failed or was delayed:", err);
      });
    }
  };

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video || !video.duration || isNaN(video.duration)) return;

    const remaining = video.duration - video.currentTime;

    // Trigger fade-out when 0.55s or less remains and we aren't already fading out
    if (remaining <= 0.55 && !isFadingOut.current) {
      isFadingOut.current = true;
      let fadeOutStartTime = performance.now();
      const duration = 500; // 500ms

      const animateFadeOut = (now: number) => {
        const elapsed = now - fadeOutStartTime;
        const progress = Math.min(elapsed / duration, 1);
        setVideoOpacity(1 - progress);
        if (progress < 1) {
          requestAnimationFrame(animateFadeOut);
        }
      };
      requestAnimationFrame(animateFadeOut);
    }
  };

  const handleEnded = () => {
    setVideoOpacity(0);
    setTimeout(() => {
      const video = videoRef.current;
      if (video) {
        video.currentTime = 0;
        video.play().then(() => {
          isFadingOut.current = false;
          let fadeInStartTime = performance.now();
          const duration = 500; // 500ms

          const animateFadeIn = (now: number) => {
            const elapsed = now - fadeInStartTime;
            const progress = Math.min(elapsed / duration, 1);
            setVideoOpacity(progress);
            if (progress < 1) {
              requestAnimationFrame(animateFadeIn);
            }
          };
          requestAnimationFrame(animateFadeIn);
        }).catch((err) => {
          console.warn("Loop restart play failed:", err);
        });
      }
    }, 100);
  };

  // Safe fallback if canplay did not fire due to browser cache / early load state
  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      // If the browser already resolved canplay before effect binds
      if (video.readyState >= 3 && !hasFadedInInitially.current) {
        handleCanPlay();
      }
    }
  }, []);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      setSubscriptionState("error");
      setTimeout(() => setSubscriptionState("idle"), 3000);
      return;
    }
    setSubscriptionState("success");
    setEmail("");
    setTimeout(() => setSubscriptionState("idle"), 5000);
  };

  return (
    <div className="bg-black min-h-screen text-white select-none">
      {/* SECTION 1: HERO SECTION */}
      <section
        id="hero-section"
        className="min-h-screen overflow-hidden relative flex flex-col justify-between"
      >
        {/* Background Video */}
        <video
          id="hero-bg-video"
          ref={videoRef}
          onCanPlay={handleCanPlay}
          onTimeUpdate={handleTimeUpdate}
          onEnded={handleEnded}
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260405_074625_a81f018a-956b-43fb-9aee-4d1508e30e6a.mp4"
          className="absolute inset-0 w-full h-full object-cover object-bottom"
          style={{ opacity: 0 }}
          muted
          autoPlay
          playsInline
          preload="auto"
        />

        {/* Global Dark Overlays for atmospheric contrast */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black pointer-events-none" />

        {/* Navbar */}
        <header id="main-header" className="relative z-20 px-6 py-6 w-full">
          <div className="liquid-glass rounded-full max-w-5xl mx-auto px-6 py-3 flex items-center justify-between">
            {/* Left */}
            <div className="flex items-center">
              <Globe className="w-6 h-6 text-white" />
              <span className="text-white font-semibold text-lg ml-2 tracking-tight">
                Asme
              </span>
              {/* Desktop Nav Links */}
              <nav className="hidden md:flex items-center gap-8 ml-8">
                <a
                  href="#services-section"
                  className="text-white/80 hover:text-white text-sm font-medium transition-colors"
                >
                  Features
                </a>
                <a
                  href="#philosophy-section"
                  className="text-white/80 hover:text-white text-sm font-medium transition-colors"
                >
                  Pricing
                </a>
                <a
                  href="#about-section"
                  className="text-white/80 hover:text-white text-sm font-medium transition-colors"
                >
                  About
                </a>
              </nav>
            </div>

            {/* Right */}
            <div className="flex items-center gap-4">
              <button className="text-white text-sm font-medium hover:text-white/80 cursor-pointer transition-colors bg-transparent border-none">
                Sign Up
              </button>
              <button className="liquid-glass rounded-full px-6 py-2 text-white text-sm font-medium hover:bg-white/5 cursor-pointer">
                Login
              </button>
            </div>
          </div>
        </header>

        {/* Hero Content Area */}
        <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 py-12 text-center -translate-y-[10%] md:-translate-y-[15%] max-w-4xl mx-auto w-full">
          {/* Main Heading with Instrument Serif */}
          <h1
            id="hero-heading"
            className="text-5xl md:text-8xl lg:text-9xl text-white tracking-tight leading-none font-instrument font-light select-none pointer-events-none mb-10 w-full text-center"
          >
            Know it then <em className="italic">all</em>.
          </h1>

          {/* Email Subscription Form */}
          <form
            id="subscription-form"
            onSubmit={handleSubscribe}
            className="max-w-xl w-full flex flex-col items-center gap-3 mb-6"
          >
            <div className="liquid-glass rounded-full pl-6 pr-2 py-2 flex items-center gap-3 w-full">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="bg-transparent text-white placeholder:text-white/40 border-none outline-none flex-1 text-sm md:text-base py-1"
                required
              />
              <button
                type="submit"
                className="bg-white hover:bg-white/90 text-black rounded-full p-3 flex items-center justify-center cursor-pointer transition-colors"
              >
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>

            {/* Email Microinteraction Feedback Toast inside form structure */}
            {subscriptionState === "success" && (
              <span className="text-green-400 text-xs font-semibold tracking-wider font-mono">
                ✓ Success! Welcome to the Asme circle.
              </span>
            )}
            {subscriptionState === "error" && (
              <span className="text-red-400 text-xs font-semibold tracking-wider font-mono">
                ✗ Please enter a valid email address.
              </span>
            )}
          </form>

          {/* Subtitle */}
          <p className="text-white/70 text-xs md:text-sm leading-relaxed max-w-md px-4 mb-8">
            Stay updated with the latest news and insights. Subscribe to our
            newsletter today and never miss out on exciting updates.
          </p>

          {/* Manifesto Button */}
          <a
            href="#about-section"
            className="liquid-glass rounded-full px-8 py-3 text-white text-sm font-medium hover:bg-white/5 transition-colors duration-300"
          >
            Read Manifesto
          </a>
        </div>

        {/* Social Icons Footer */}
        <footer
          id="hero-social-footer"
          className="relative z-10 flex justify-center gap-4 pb-12 w-full"
        >
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="liquid-glass rounded-full p-4 text-white/80 hover:text-white hover:bg-white/5 transition-all"
          >
            <Instagram className="w-5 h-5" />
          </a>
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className="liquid-glass rounded-full p-4 text-white/80 hover:text-white hover:bg-white/5 transition-all"
          >
            {/* Clean X / Twitter styling via custom vector lines or Twitter icon mapping */}
            <Twitter className="w-5 h-5" />
          </a>
          <a
            href="#"
            className="liquid-glass rounded-full p-4 text-white/80 hover:text-white hover:bg-white/5 transition-all"
          >
            <Globe className="w-5 h-5" />
          </a>
        </footer>
      </section>

      {/* SECTION 2: ABOUT SECTION */}
      <AboutSection />

      {/* SECTION 3: FEATURED VIDEO SECTION */}
      <FeaturedVideoSection />

      {/* SECTION 4: PHILOSOPHY SECTION */}
      <PhilosophySection />

      {/* SECTION 5: SERVICES SECTION */}
      <ServicesSection />
    </div>
  );
}
