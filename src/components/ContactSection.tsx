import {
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

import {
  FaFacebookF,
  FaGithub,
  FaLinkedinIn,
  FaTelegramPlane,
} from "react-icons/fa";

export default function ContactSection({
  profile,
}: {
  profile: any;
}) {
  const telegramLink = profile?.telegram?.startsWith("@")
    ? `https://t.me/${profile.telegram.replace("@", "")}`
    : profile?.telegram || "#";

  return (
    <section id="contact" className="section">
      <div className="overflow-hidden rounded-[2rem] bg-gradient-to-br from-neutral-900 via-neutral-950 to-black p-8 text-white shadow-2xl md:p-12">

        <div className="grid gap-10 md:grid-cols-2 md:items-center">

          {/* LEFT */}
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-white/40">
              Contact
            </p>

            <h2 className="mt-4 text-4xl font-black leading-tight md:text-5xl">
              Let's build something amazing together.
            </h2>

            <p className="mt-5 max-w-lg text-base leading-7 text-white/60">
              Available for software development, web applications,
              data analytics, research projects, teaching, and
              technology collaboration.
            </p>

            {/* SOCIAL */}
            <div className="mt-8 flex gap-3">
              {profile?.facebook && (
                <a
                  href={profile.facebook}
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-blue-400 transition-all duration-300 hover:-translate-y-1 hover:bg-blue-500 hover:text-white"
                >
                  <FaFacebookF size={16} />
                </a>
              )}

              {profile?.telegram && (
                <a
                  href={telegramLink}
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-sky-400 transition-all duration-300 hover:-translate-y-1 hover:bg-sky-500 hover:text-white"
                >
                  <FaTelegramPlane size={16} />
                </a>
              )}

              {profile?.github && (
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-white/70 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-black"
                >
                  <FaGithub size={16} />
                </a>
              )}

              {profile?.linkedin && (
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-blue-300 transition-all duration-300 hover:-translate-y-1 hover:bg-blue-600 hover:text-white"
                >
                  <FaLinkedinIn size={16} />
                </a>
              )}
            </div>
          </div>

          {/* RIGHT */}
          <div className="grid gap-4">

            {profile?.email && (
              <a
                href={`mailto:${profile.email}`}
                className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-all duration-300 hover:border-white/20 hover:bg-white/[0.06]"
              >
                <div className="rounded-xl bg-white/5 p-3">
                  <Mail
                    size={20}
                    className="text-white/60 group-hover:text-white"
                  />
                </div>

                <div>
                  <p className="text-xs uppercase tracking-wider text-white/40">
                    Email
                  </p>

                  <p className="font-semibold text-white/90">
                    {profile.email}
                  </p>
                </div>
              </a>
            )}

            {profile?.telegram && (
              <a
                href={telegramLink}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-all duration-300 hover:border-sky-500/30 hover:bg-sky-500/10"
              >
                <div className="rounded-xl bg-sky-500/10 p-3">
                  <FaTelegramPlane
                    size={18}
                    className="text-sky-400"
                  />
                </div>

                <div>
                  <p className="text-xs uppercase tracking-wider text-white/40">
                    Telegram
                  </p>

                  <p className="font-semibold text-white/90">
                    {profile.telegram}
                  </p>
                </div>
              </a>
            )}

            {profile?.phone && (
              <a
                href={`tel:${profile.phone}`}
                className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-all duration-300 hover:border-white/20 hover:bg-white/[0.06]"
              >
                <div className="rounded-xl bg-white/5 p-3">
                  <Phone
                    size={20}
                    className="text-white/60 group-hover:text-white"
                  />
                </div>

                <div>
                  <p className="text-xs uppercase tracking-wider text-white/40">
                    Phone
                  </p>

                  <p className="font-semibold text-white/90">
                    {profile.phone}
                  </p>
                </div>
              </a>
            )}

            {profile?.address && (
              <div className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <div className="rounded-xl bg-white/5 p-3">
                  <MapPin
                    size={20}
                    className="text-white/60"
                  />
                </div>

                <div>
                  <p className="text-xs uppercase tracking-wider text-white/40">
                    Location
                  </p>

                  <p className="font-semibold text-white/90">
                    {profile.address}
                  </p>
                </div>
              </div>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}