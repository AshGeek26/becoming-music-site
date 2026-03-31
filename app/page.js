export default function BecomingMusicLandingPage() {
  const platforms = ["Spotify", "Apple Music", "Audiomack", "YouTube"];
  const socials = ["Instagram", "TikTok", "X", "YouTube"];
  const phases = [
    ["Stage 1", "The heart, message, and story behind Becoming."],
    ["Stage 2", "Visual rollout, snippets, and anticipation-building."],
    ["Stage 3", "Release day, streaming links, and community engagement."],
  ];

  return (
    <div className="min-h-screen bg-[#f7f1e8] text-[#1e1a17]">
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center scale-105"
          style={{ backgroundImage: "url('/cover-art.png')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1a120b]/65 via-[#1a120b]/35 to-[#f7f1e8]" />

        <div className="relative z-10 max-w-6xl mx-auto px-6 py-24 md:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="uppercase tracking-[0.35em] text-sm text-white/75 mb-4">
                Sam • Music Project
              </p>

              <h1 className="text-5xl md:text-7xl font-semibold leading-tight text-white mb-6">
                Becoming
              </h1>

              <p className="text-lg md:text-xl text-white/85 max-w-xl leading-8 mb-8">
                A journey of faith, hope, and growth. Step into the story behind the
                music, follow the release, and stay close to every moment of what is
                unfolding.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="#listen"
                  className="rounded-2xl px-6 py-3 bg-white text-[#1e1a17] font-medium hover:opacity-90 transition"
                >
                  Explore the Project
                </a>
                <a
                  href="#updates"
                  className="rounded-2xl px-6 py-3 border border-white/30 bg-white/10 text-white backdrop-blur hover:bg-white/15 transition"
                >
                  Get Updates
                </a>
              </div>
            </div>

            <div className="flex justify-center lg:justify-end">
              <div className="w-full max-w-md rounded-[2rem] overflow-hidden border border-white/30 shadow-2xl bg-white/20 backdrop-blur-md">
                <img
                  src="/cover-art.png"
                  alt="Becoming cover art"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-20" id="about">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="rounded-3xl border border-[#d8c5af] bg-white/70 p-8 shadow-lg backdrop-blur-sm">
            <p className="text-sm uppercase tracking-[0.3em] text-[#8b6f52] mb-4">About the Project</p>
            <h2 className="text-3xl md:text-4xl font-semibold mb-5">More than a song</h2>
            <p className="text-[#4a3d31] leading-8">
              Becoming is a reflective music project shaped by pain, faith, healing,
              and growth. This page gives listeners a place to connect with the
              message, the visuals, and the journey behind the sound.
            </p>
          </div>

          <div className="rounded-3xl border border-[#d8c5af] bg-[#fff8f0] p-8 shadow-lg">
            <p className="text-sm uppercase tracking-[0.3em] text-[#8b6f52] mb-4">Why this site</p>
            <h2 className="text-3xl md:text-4xl font-semibold mb-5">A home for your story</h2>
            <p className="text-[#4a3d31] leading-8">
              Use this website to introduce your brand, showcase your cover art,
              announce releases, collect fan emails, and link people to streaming
              platforms and social media in one clean experience.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-4" id="listen">
        <div className="rounded-[2rem] border border-[#d8c5af] bg-gradient-to-br from-[#fff8f0] to-[#f3e4d3] p-8 md:p-10 shadow-xl">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-8">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-[#8b6f52] mb-3">Listen</p>
              <h2 className="text-3xl md:text-4xl font-semibold">Where people can hear it</h2>
            </div>
            <p className="text-[#6c5a48] max-w-xl leading-7">
              Replace these buttons with your real streaming links once the song is live.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {platforms.map((platform) => (
              <a
                key={platform}
                href="#"
                className="rounded-2xl border border-[#e2d1bf] bg-white/80 px-5 py-4 hover:bg-white transition"
              >
                <div className="text-lg font-medium">{platform}</div>
                <div className="text-sm text-[#8b6f52] mt-1">Add your link</div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-20" id="updates">
        <div className="grid lg:grid-cols-2 gap-8 items-stretch">
          <div className="rounded-3xl border border-[#d8c5af] bg-white/70 p-8 shadow-lg backdrop-blur-sm">
            <p className="text-sm uppercase tracking-[0.3em] text-[#8b6f52] mb-4">Release Journey</p>
            <div className="space-y-6">
              {phases.map(([title, text]) => (
                <div key={title} className="border-l border-[#d2b899] pl-5">
                  <h3 className="text-xl font-medium mb-1">{title}</h3>
                  <p className="text-[#5f4e3f] leading-7">{text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-[#d8c5af] bg-[#fff8f0] p-8 shadow-lg">
            <p className="text-sm uppercase tracking-[0.3em] text-[#8b6f52] mb-4">Stay Connected</p>
            <h2 className="text-3xl font-semibold mb-4">Join the journey</h2>
            <p className="text-[#5f4e3f] leading-8 mb-6">
              Let people subscribe for updates, early announcements, live sessions,
              release reminders, and personal reflections behind the music.
            </p>

            <form className="space-y-4">
              <input
                type="text"
                placeholder="Your name"
                className="w-full rounded-2xl bg-white border border-[#e2d1bf] px-4 py-3 outline-none"
              />
              <input
                type="email"
                placeholder="Your email"
                className="w-full rounded-2xl bg-white border border-[#e2d1bf] px-4 py-3 outline-none"
              />
              <button
                type="button"
                className="w-full rounded-2xl px-5 py-3 bg-[#1e1a17] text-white font-medium hover:opacity-90 transition"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 pb-20">
        <div className="rounded-[2rem] border border-[#d8c5af] bg-gradient-to-r from-[#fff8f0] to-[#f3e4d3] p-8 md:p-10 flex flex-col md:flex-row gap-6 md:items-center md:justify-between shadow-xl">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-[#8b6f52] mb-3">Socials</p>
            <h2 className="text-3xl font-semibold">Let them find you everywhere</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            {socials.map((item) => (
              <a
                key={item}
                href="#"
                className="rounded-full border border-[#d9c6b2] bg-white/85 px-5 py-2 text-[#4a3d31] hover:bg-white transition"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-[#e6d7c8] bg-[#f3e7da]">
        <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col md:flex-row gap-3 md:items-center md:justify-between text-sm text-[#7a6857]">
          <p>© 2026 Sam. All rights reserved.</p>
          <p>Built for the Becoming project.</p>
        </div>
      </footer>
    </div>
  );
}
