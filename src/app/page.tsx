"use client";
import React, { useRef, useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const features = [
  {
    title: "End-to-End Encryption",
    desc: "All messages and files are encrypted for maximum privacy.",
    icon: "🔒",
  },
  {
    title: "Group Chats & Channels",
    desc: "Create private or public groups for seamless collaboration.",
    icon: "👥",
  },
  {
    title: "File Sharing",
    desc: "Share documents, images, and videos securely.",
    icon: "📁",
  },
  {
    title: "Voice & Video Calls",
    desc: "Connect with encrypted voice and video calls.",
    icon: "📞",
  },
  {
    title: "Privacy Controls",
    desc: "Manage visibility, permissions, and account security easily.",
    icon: "🛡️",
  },
  {
    title: "Multi-Device Sync",
    desc: "Access your account and conversations from any device.",
    icon: "💻",
  },
  {
    title: "Customizable Profiles",
    desc: "Personalize your profile with avatars, bios, and more.",
    icon: "🎨",
  },
  {
    title: "Real-Time Notifications",
    desc: "Stay updated instantly with push notifications.",
    icon: "🔔",
  },
];

export default function HomePage() {
  const router = useRouter();
  const featuresRef = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (!featuresRef.current) return;
      const top = featuresRef.current.getBoundingClientRect().top;
      setScrolled(top <= 80);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <main className="min-h-screen bg-black text-white font-sans">
      {/* Animated Header */}
      <header
        className={`fixed top-0 left-0 w-full z-20 transition-all duration-500 ${scrolled ? "bg-black/80 shadow-lg" : "bg-transparent"}`}
        style={{ height: scrolled ? 72 : 0, pointerEvents: scrolled ? "auto" : "none" }}
      >
        <div className={`flex items-center justify-between px-8 py-4 max-w-7xl mx-auto transition-all duration-500 ${scrolled ? "opacity-100" : "opacity-0"}`}>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent cursor-pointer" onClick={() => router.push("/")}>Round Table</h1>
          <button
            onClick={() => router.push("/login")}
            className="px-5 py-2 rounded-lg bg-gradient-to-r from-cyan-400 to-blue-400 text-black font-semibold hover:from-cyan-500 hover:to-blue-500 transition-all"
          >
            Login
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center min-h-[80vh]" style={{ paddingTop: 120 }}>
        <img
          src="/roundtable.png"
          alt="RoundTable Logo"
          className={`mb-8 transition-all duration-700 ${scrolled ? "scale-75 translate-x-[-320px] opacity-0 pointer-events-none" : "scale-100 opacity-100"}`}
          style={{ width: 180, height: 180, objectFit: "contain" }}
        />
        <h1
          className={`text-6xl md:text-7xl font-extrabold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent mb-8 transition-all duration-700 ${scrolled ? "scale-75 translate-x-[-320px] opacity-0 pointer-events-none" : "scale-100 opacity-100"}`}
          style={{ textAlign: "center" }}
        >
          Round Table
        </h1>
        <p className="text-xl md:text-2xl text-gray-300 text-center max-w-2xl mb-10">
          Welcome to Round Table — a fully encrypted social platform for secure communication and collaboration. Your privacy is our top priority.
        </p>
      </section>

      {/* Features Section */}
      <section ref={featuresRef} className="max-w-5xl mx-auto py-24 px-4 md:px-0">
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">Features</h2>
          {/* Login button only appears in header after scrolling */}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {features.map((f, i) => (
            <div key={i} className="bg-black/70 rounded-xl p-6 shadow-lg flex flex-col items-center text-center border border-gray-800">
              <span className="text-4xl mb-4">{f.icon}</span>
              <h3 className="text-xl font-bold mb-2 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">{f.title}</h3>
              <p className="text-gray-300 text-base">{f.desc}</p>
            </div>
          ))}
        </div>
        <div className="flex justify-center mt-16">
          <button
            onClick={() => router.push("/register")}
            className="px-10 py-4 rounded-xl bg-gradient-to-r from-purple-400 to-cyan-400 text-black font-bold text-xl shadow-lg hover:from-purple-500 hover:to-cyan-500 transition-all"
          >
            Get Started
          </button>
        </div>
      </section>
    </main>
  );
}
