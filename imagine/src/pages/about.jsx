import React from "react";
import { Sparkles, Zap, Palette, Download, Shield, Moon, ArrowRight } from "lucide-react";
import { NavLink } from "react-router";

const features = [
  { icon: <Sparkles size={20} />, title: "AI-Powered Generation", description: "Leverage Google's Gemini 2.5 to create stunning, realistic images from simple text descriptions.", color: "text-violet-500", bg: "bg-violet-100 border-violet-200 dark:bg-violet-500/10 dark:border-violet-500/20" },
  { icon: <Zap size={20} />, title: "Instant Results", description: "Generate high-quality images in seconds. Describe what you want and watch it come to life.", color: "text-amber-500", bg: "bg-amber-50 border-amber-200 dark:bg-amber-500/10 dark:border-amber-500/20" },
  { icon: <Palette size={20} />, title: "Unlimited Creativity", description: "From photorealistic landscapes to abstract art — any visual concept you can imagine.", color: "text-pink-500", bg: "bg-pink-50 border-pink-200 dark:bg-pink-500/10 dark:border-pink-500/20" },
  { icon: <Download size={20} />, title: "Easy Downloads", description: "Download your generated images instantly in high quality for any creative project.", color: "text-emerald-600", bg: "bg-emerald-50 border-emerald-200 dark:bg-emerald-500/10 dark:border-emerald-500/20" },
  { icon: <Shield size={20} />, title: "Secure & Private", description: "JWT authentication keeps your account secure and your generated images private.", color: "text-sky-500", bg: "bg-sky-50 border-sky-200 dark:bg-sky-500/10 dark:border-sky-500/20" },
  { icon: <Moon size={20} />, title: "Modern Interface", description: "Clean, intuitive dark-mode interface built with React and Vite for a premium experience.", color: "text-purple-500", bg: "bg-purple-50 border-purple-200 dark:bg-purple-500/10 dark:border-purple-500/20" },
];

const steps = [
  { num: "01", title: "Describe Your Vision", desc: "Type a detailed description of the image you want. Be as specific or creative as you like." },
  { num: "02", title: "AI Generates", desc: "Our AI processes your prompt and creates a unique, high-quality image in seconds." },
  { num: "03", title: "Download & Use", desc: "Review your generated image and download it instantly for any personal or commercial project." },
];

const technologies = ["React 19", "Vite 7", "TailwindCSS 4", "shadcn/ui", "Google Gemini AI", "Node.js", "MongoDB", "JWT Auth"];

const About = () => {
  return (
    <main className="relative min-h-[calc(100vh-3.5rem)] w-full overflow-hidden bg-slate-50 dark:bg-[#09090b]">
      <div className="grid-bg pointer-events-none fixed inset-0" />

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col gap-24 px-6 py-20">

        {/* Hero */}
        <div className="text-center">
          <div className="pill-badge mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5">
            <Sparkles size={12} className="text-violet-500 dark:text-violet-400" />
            <span className="text-xs font-bold tracking-widest text-violet-600 uppercase dark:text-violet-400">About Imagine</span>
          </div>
          <h1 className="text-hero-gradient mb-6 text-[clamp(2.5rem,6vw,4rem)] font-black leading-tight tracking-tighter">
            AI Image Generation<br />Made for Creators
          </h1>
          <p className="mx-auto max-w-xl text-[1.05rem] leading-relaxed text-gray-500 dark:text-zinc-400">
            Imagine is an AI-powered image generation platform that transforms your ideas into stunning visuals.
            Built with cutting-edge technology, we make professional-quality image creation accessible to everyone.
          </p>
        </div>

        {/* Mission */}
        <div className="relative overflow-hidden rounded-3xl border border-violet-200 bg-white/80 p-10 backdrop-blur-md dark:border-violet-500/20 dark:bg-violet-600/5">
          <div className="blob-pink pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full" />
          <p className="mb-2 text-xs font-bold tracking-widest text-pink-500 uppercase dark:text-pink-400">Our Mission</p>
          <h2 className="mb-4 text-2xl font-black tracking-tight text-gray-900 dark:text-white">Creativity Should Be Limitless</h2>
          <p className="max-w-3xl leading-loose text-gray-500 dark:text-zinc-400">
            We believe creativity should be limitless and accessible to everyone. Imagine empowers users to bring their
            ideas to life through the power of artificial intelligence.
          </p>
        </div>

        {/* Features */}
        <div>
          <div className="mb-12 text-center">
            <h2 className="mb-3 text-3xl font-black tracking-tight text-gray-900 dark:text-white">Key Features</h2>
            <p className="text-gray-500 dark:text-zinc-500">Everything you need to bring your imagination to life</p>
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {features.map((f, i) => (
              <div key={i} className="group rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md dark:border-violet-500/15 dark:bg-[rgba(15,10,40,0.5)] dark:shadow-none dark:backdrop-blur-md dark:hover:border-violet-500/35 dark:hover:shadow-[0_12px_40px_rgba(0,0,0,0.4)]">
                <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl border ${f.bg} ${f.color}`}>
                  {f.icon}
                </div>
                <h3 className="mb-2 font-bold text-gray-900 dark:text-white">{f.title}</h3>
                <p className="text-sm leading-relaxed text-gray-500 dark:text-zinc-400">{f.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Steps */}
        <div>
          <div className="mb-12 text-center">
            <h2 className="mb-3 text-3xl font-black tracking-tight text-gray-900 dark:text-white">How It Works</h2>
            <p className="text-gray-500 dark:text-zinc-500">Three simple steps to your AI masterpiece</p>
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {steps.map((s, i) => (
              <div key={i} className="relative overflow-hidden rounded-2xl border border-gray-100 bg-white p-8 shadow-sm dark:border-violet-500/15 dark:bg-[rgba(15,10,40,0.5)] dark:backdrop-blur-md">
                <span className="pointer-events-none absolute right-5 top-4 select-none text-6xl font-black text-violet-100 dark:text-violet-600/10">{s.num}</span>
                <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-full border border-violet-300 bg-violet-100 text-sm font-black text-violet-700 dark:border-violet-500/40 dark:bg-gradient-to-br dark:from-violet-600/30 dark:to-pink-600/30 dark:text-violet-300">
                  {i + 1}
                </div>
                <h3 className="mb-2 font-bold text-gray-900 dark:text-white">{s.title}</h3>
                <p className="text-sm leading-relaxed text-gray-500 dark:text-zinc-400">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Tech stack */}
        <div className="text-center">
          <h2 className="mb-3 text-3xl font-black tracking-tight text-gray-900 dark:text-white">Built With Modern Tech</h2>
          <p className="mb-8 text-gray-500 dark:text-zinc-500">A powerful full-stack MERN application</p>
          <div className="flex flex-wrap justify-center gap-3">
            {technologies.map((t, i) => (
              <span key={i} className="pill-badge cursor-default rounded-full px-4 py-2 text-sm font-semibold text-violet-700 transition-all duration-200 hover:bg-violet-100 dark:text-violet-300 dark:hover:bg-violet-500/20">
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="relative overflow-hidden rounded-3xl border border-violet-200 bg-gradient-to-br from-violet-50 to-pink-50 p-16 text-center dark:border-violet-500/20 dark:from-violet-600/8 dark:to-pink-600/8 dark:backdrop-blur-md">
          <div className="grid-bg pointer-events-none absolute inset-0 opacity-50" />
          <h2 className="relative mb-4 text-3xl font-black tracking-tight text-gray-900 dark:text-white">Ready to Create?</h2>
          <p className="relative mx-auto mb-8 max-w-md leading-relaxed text-gray-500 dark:text-zinc-400">
            Start generating stunning AI images today. Sign up for free and unleash your creativity with Imagine.
          </p>
          <NavLink to="/auth/register" className="glow-btn relative inline-flex items-center gap-2 rounded-full px-9 py-3.5 text-base font-bold text-white no-underline">
            Get Started Free <ArrowRight size={16} />
          </NavLink>
        </div>
      </div>
    </main>
  );
};

export default About;