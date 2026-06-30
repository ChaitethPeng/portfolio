import { Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";

import {
  FaFacebookF,
  FaGithub,
  FaLinkedinIn,
  FaTelegramPlane,
} from "react-icons/fa";

export default function ContactSection({ profile }: { profile: any }) {
  const telegramLink = profile?.telegram?.startsWith("@")
    ? `https://t.me/${profile.telegram.replace("@", "")}`
    : profile?.telegram || "#";

  const contactCards = [
    {
      label: "Email",
      value: profile?.email,
      href: profile?.email ? `mailto:${profile.email}` : "#",
      icon: <Mail size={18} />,
      color: "from-red-500/20 to-orange-500/10",
    },
    {
      label: "Telegram",
      value: profile?.telegram,
      href: telegramLink,
      icon: <FaTelegramPlane size={18} />,
      color: "from-sky-500/25 to-cyan-500/10",
    },
    {
      label: "Phone",
      value: profile?.phone,
      href: profile?.phone ? `tel:${profile.phone}` : "#",
      icon: <Phone size={18} />,
      color: "from-emerald-500/20 to-green-500/10",
    },
    {
      label: "Location",
      value: profile?.address,
      href: "#",
      icon: <MapPin size={18} />,
      color: "from-violet-500/20 to-purple-500/10",
    },
  ].filter((item) => item.value);

  return (
    <section id="contact" className="section">
      <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-neutral-950 p-8 text-white shadow-2xl md:p-12">
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-sky-500/20 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-purple-500/20 blur-3xl" />

        <div className="relative grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-bold uppercase tracking-[0.25em] text-white/50">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Contact
            </div>

            <h2 className="mt-5 text-4xl font-black leading-tight md:text-5xl">
              Let’s build a smart digital product together.
            </h2>

            <p className="mt-5 max-w-xl text-base leading-7 text-white/60">
              Open for full stack development, UI/UX design, data analytics,
              teaching, and technology collaboration.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {profile?.telegram && (
                <a href={telegramLink} target="_blank" className="social-btn">
                  <FaTelegramPlane size={15} />
                  Telegram
                </a>
              )}

              {profile?.github && (
                <a href={profile.github} target="_blank" className="social-btn">
                  <FaGithub size={15} />
                  GitHub
                </a>
              )}

              {profile?.linkedin && (
                <a href={profile.linkedin} target="_blank" className="social-btn">
                  <FaLinkedinIn size={15} />
                  LinkedIn
                </a>
              )}

              {profile?.facebook && (
                <a href={profile.facebook} target="_blank" className="social-btn">
                  <FaFacebookF size={15} />
                  Facebook
                </a>
              )}
            </div>
          </div>

          <div className="grid gap-4">
            {contactCards.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.07]"
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 transition duration-300 group-hover:opacity-100`}
                />

                <div className="relative flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/70 transition group-hover:scale-110 group-hover:text-white">
                      {item.icon}
                    </div>

                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-white/40">
                        {item.label}
                      </p>
                      <p className="mt-1 font-semibold text-white/90">
                        {item.value}
                      </p>
                    </div>
                  </div>

                  <ArrowUpRight
                    size={18}
                    className="text-white/30 transition group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-white"
                  />
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}