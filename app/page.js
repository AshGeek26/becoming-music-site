"use client";

import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.14,
    },
  },
};

export default function BecomingMusicLandingPage() {
  const platforms = [
    {
      name: "Spotify",
      link: "https://open.spotify.com/user/31iadsgm2sgwkclc6vxrq6qjqfei?si=f4310ac186724816",
    },
    { name: "Apple Music", link: "#" },
    { name: "Audiomack", link: "https://audiomack.com/samuelyussif324" },
    { name: "YouTube", link: "https://www.youtube.com/@djaysam-am" },
  ];

  const socials = [
    { name: "Instagram", link: "https://www.instagram.com/dsamuelyussif/" },
    {
      name: "TikTok",
      link: "https://www.tiktok.com/@djaysammusic?is_from_webapp=1&sender_device=pc",
    },
    { name: "X", link: "#" },
    { name: "YouTube", link: "https://www.youtube.com/@djaysam-am" },
  ];

  const phases = [
    [
      "Stage 1",
      "The heart behind Becoming — the story, the struggles, and the faith that started it all.",
    ],
    [
      "Stage 2",
      "Moments, visuals, and sounds — sharing the journey before the release.",
    ],
    [
      "Stage 3",
      "The release — when the story becomes yours as much as it is mine.",
    ],
  ];

  return (
    <div className="min-h-screen bg-black text-white selection:bg-white/20">
      <section className="relative overflow-hidden">
        <motion.div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/cover-art.png')" }}
          initial={{ scale: 1.08 }}
          animate={{ scale: 1.14 }}
          transition={{ duration: 12, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
        />
        <div className="absolute inset-0 bg-black/70" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,214,153,0.12),transparent_35%)]" />

        <motion.div
          className="relative z-10 max-w-6xl mx-auto px-6 py-24 md:py-32"
          variants={stagger}
          initial="hidden"
          animate="visible"
        >
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div variants={stagger}>
              <motion.p
                variants={fadeUp}
                className="uppercase tracking-[0.35em] text-sm text-white/70 mb-4"
              >
                Sam • Music Project
              </motion.p>

              <motion.h1
                variants={fadeUp}
                className="text-5xl md:text-7xl font-semibold leading-tight mb-6"
              >
                <span className="bg-gradient-to-r from-white via-white to-[#f3c98b] bg-clip-text text-transparent drop-shadow-[0_0_22px_rgba(255,220,170,0.18)]">
                  Becoming
                </span>
              </motion.h1>

              <motion.p
                variants={fadeUp}
                className="text-lg md:text-xl text-white/80 max-w-xl leading-8 mb-8"
              >
                A journey of faith, hope, and growth. This project is more than music —
                it is a story of becoming. Every sound, every word, every moment
                reflects a path through struggle, healing, and purpose.
              </motion.p>

              <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4">
                <a
                  href="#listen"
                  className="rounded-2xl px-6 py-3 bg-white text-black font-medium hover:opacity-90 hover:scale-[1.02] transition"
                >
                  Explore the Project
                </a>
                <a
                  href="#updates"
                  className="rounded-2xl px-6 py-3 border border-white/20 bg-white/10 backdrop-blur hover:bg-white/20 hover:scale-[1.02] transition"
                >
                  Get Updates
                </a>
              </motion.div>
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="flex justify-center lg:justify-end"
            >
              <motion.div
                whileHover={{ y: -6, rotate: -1.5 }}
                transition={{ duration: 0.35 }}
                className="w-full max-w-md rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl shadow-black/50"
              >
                <img
                  src="/cover-art.png"
                  alt="Becoming cover art"
                  className="w-full h-auto object-cover"
                />
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      <motion.section
        className="max-w-6xl mx-auto px-6 py-20"
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <div className="grid md:grid-cols-2 gap-8">
          <motion.div variants={fadeUp} className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm hover:bg-white/[0.07] transition">
            <h2 className="text-3xl font-semibold mb-5">More than a song</h2>
            <p className="text-white/70 leading-8">
              Becoming is a deeply personal music project inspired by real
              experiences, faith, and growth. It is a soundscape of transformation.
            </p>
          </motion.div>

          <motion.div variants={fadeUp} className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm hover:bg-white/[0.07] transition">
            <h2 className="text-3xl font-semibold mb-5">A home for your story</h2>
            <p className="text-white/70 leading-8">
              This space is where the journey unfolds. Stay connected and be part of
              the story.
            </p>
          </motion.div>
        </div>
      </motion.section>

      <motion.section
        className="max-w-6xl mx-auto px-6 py-10"
        id="listen"
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <motion.div variants={fadeUp} className="rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur-sm">
          <h2 className="text-3xl font-semibold mb-6">Listen</h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {platforms.map((platform) => (
              <motion.a
                key={platform.name}
                href={platform.link}
                variants={fadeUp}
                whileHover={{ y: -4, scale: 1.02 }}
                transition={{ duration: 0.25 }}
                className="rounded-2xl border border-white/10 bg-black/40 px-5 py-4 hover:bg-black/60 transition"
              >
                <div className="text-lg font-medium">{platform.name}</div>
                <div className="text-sm text-white/60 mt-1">
                  {platform.link === "#" ? "Coming soon" : "Open link"}
                </div>
              </motion.a>
            ))}
          </div>
        </motion.div>
      </motion.section>

      <motion.section
        className="max-w-6xl mx-auto px-6 py-20"
        id="updates"
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <div className="grid lg:grid-cols-2 gap-8">
          <motion.div variants={fadeUp} className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm">
            {phases.map(([title, text]) => (
              <motion.div key={title} variants={fadeUp} className="mb-6 last:mb-0">
                <h3 className="text-xl font-medium">{title}</h3>
                <p className="text-white/70">{text}</p>
              </motion.div>
            ))}
          </motion.div>

          <motion.div variants={fadeUp} className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm">
            <h2 className="text-3xl font-semibold mb-4">Join the journey</h2>

            <form className="space-y-4">
              <input
                type="text"
                placeholder="Your name"
                className="w-full rounded-2xl bg-black border border-white/10 px-4 py-3 focus:outline-none focus:border-white/30 transition"
              />
              <input
                type="email"
                placeholder="Your email"
                className="w-full rounded-2xl bg-black border border-white/10 px-4 py-3 focus:outline-none focus:border-white/30 transition"
              />
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="button"
                className="w-full rounded-2xl px-5 py-3 bg-white text-black font-medium"
              >
                Subscribe
              </motion.button>
            </form>
          </motion.div>
        </div>
      </motion.section>

      <motion.section
        className="max-w-6xl mx-auto px-6 pb-20"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <div className="rounded-[2rem] border border-white/10 bg-gradient-to-r from-[#1a1a1a] to-[#111111] p-8 md:p-10 flex flex-col md:flex-row gap-6 md:items-center md:justify-between shadow-xl shadow-black/30">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-white/50 mb-3">
              Socials
            </p>
            <h2 className="text-3xl font-semibold">Connect with me</h2>
          </div>

          <div className="flex flex-wrap gap-3">
            {socials.map((item) => (
              <motion.a
                key={item.name}
                href={item.link}
                whileHover={{ y: -3, scale: 1.04 }}
                transition={{ duration: 0.2 }}
                className="rounded-full border border-white/20 bg-white/5 px-5 py-2 text-white/80 hover:bg-white/10 transition"
              >
                {item.name}
              </motion.a>
            ))}
          </div>
        </div>
      </motion.section>

      <footer className="border-t border-white/10">
        <div className="max-w-6xl mx-auto px-6 py-8 text-sm text-white/50">
          © 2026 Sam. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
