import React from 'react';
import {
  Phone,
  Mail,
  Globe,
  Linkedin,
  ExternalLink,
  Printer,
  MapPin,
} from 'lucide-react';
import SEO from '../components/SEO';

const WORK_EXPERIENCE = [
  {
    role: 'Erasmus+ Game Developer',
    company: '038GAMES, Windesheim UAS',
    location: 'Zwolle, Netherlands',
    website: 'https://038games.nl/',
    period: 'Sep 2026 – Jan 2027',
    points: [
      "Internship within Erasmus+ exchange semester at Windesheim's own game studio, working on a real client project.",
      'Develop and implement gameplay systems and mechanics in Unity (C#).',
      'Collaborate within a multidisciplinary team of developers, designers, and other creative roles.',
      'Translate creative concepts into functional gameplay, give technical input, and maintain game code, technical documentation, and project architecture.',
    ],
  },
  {
    role: 'Graphic Designer',
    company: 'Self-employed',
    location: 'Dhaka, Bangladesh',
    period: 'Mar 2024 – Aug 2026',
    points: [
      'Created branding, digital assets, and commercial graphics for international clients.',
      'Managed graphic production for a UK-based e-commerce and on-demand printing client.',
      'Prepared scalable visual assets for both digital and print platforms.',
      'Ensured designs maintain consistent branding and production quality.',
    ],
  },
  {
    role: 'Anti-Hack Associate',
    company: 'Garena Free Fire',
    location: 'Bangladesh, India & Nepal',
    website: 'https://ff.garena.com/',
    period: 'Mar 2022 – Jan 2024',
    points: [
      'Analyzed cheat files, tampered game clients, and potential security vulnerabilities.',
      "Worked with Garena's development team to investigate and report new exploits.",
      'Tested suspicious modifications to understand their behavior and impact.',
      'Supported the identification and banning of players using unauthorized tools across Bangladesh, India, and Nepal.',
    ],
  },
  {
    role: 'Social Media Manager',
    company: 'Garena Free Fire',
    location: 'Bangladesh',
    website: 'https://ff.garena.com/',
    period: 'Nov 2020 – Nov 2023',
    points: [
      'Managed Free Fire community platforms and player communications in Bangladesh (500k+ engagement).',
      'Gathered and communicated actionable player feedback to internal teams.',
      'Supported localization through in-game translation and copywriting.',
      'Coordinated local community meetups and events with international guests.',
    ],
  },
];

const EDUCATION = [
  {
    degree: 'Erasmus+ ICM, Game Studio',
    institution: 'Windesheim University of Applied Sciences',
    location: 'Zwolle, Netherlands',
    period: 'Aug 2026 – Jan 2027',
    website: 'https://www.windesheim.nl/',
    details: 'Elective ICT semester, working on a real client project in a multidisciplinary team.',
  },
  {
    degree: 'BSc in Multimedia & Creative Technology',
    institution: 'Daffodil International University',
    location: 'Birulia, Bangladesh',
    period: 'Jan 2024 – Current',
    website: 'https://daffodilvarsity.edu.bd/',
    details: "CGPA 3.77 / 4.00 — Bachelor's program bridging programming logic with digital design.",
    coursework: 'Web Engineering, Computer Graphics, Game Design, 3D Asset Creation, UI/UX Design.',
  },
];

const AWARDS = [
  {
    title: '1st Runner-up — AI Fest 2025 Project Showcase',
    org: 'Dept. of Computing & Information System, DIU',
    date: 'Dec 2025',
    link: 'https://daffodilvarsity.edu.bd/events-detail/451',
  },
  {
    title: 'Champion — AI Expo, Project Development',
    org: 'Dept. of Multimedia & Creative Technology (MCT), DIU',
    date: 'Aug 2025',
    link: 'https://daffodilvarsity.edu.bd/events-detail/406',
  },
  {
    title: '1st Runner-up — AI Prompt to Blueprint Challenge',
    org: 'Dept. of Multimedia & Creative Technology (MCT), DIU',
    date: 'Aug 2025',
    link: 'https://daffodilvarsity.edu.bd/events-detail/406',
  },
  {
    title: '1st Runner-up — BrainMagneto IT Case Competition',
    org: 'Dept. of Information Technology & Management (ITM), DIU',
    date: 'Aug 2025',
    link: 'https://daffodilvarsity.edu.bd/events-detail/435',
  },
  {
    title: 'Champion — Byte Battle Programming Contest',
    org: 'Dept. of Information Technology & Management (ITM), DIU',
    date: 'Aug 2025',
    link: 'https://tinyurl.com/AdibBB',
  },
  {
    title: 'Champion — Pixel to Program: MCT Programming Contest',
    org: 'Dept. of Multimedia & Creative Technology (MCT), DIU',
    date: 'Dec 2024',
    link: 'https://daffodilvarsity.edu.bd/events-detail/413',
  },
];

const PROJECTS = [
  {
    title: 'MCT Labs AI',
    period: 'Feb 2025 – Mar 2025',
    link: 'https://mctlabs.vercel.app/',
    points: [
      'Founded and built a full-stack AI creative platform integrating chat, image, video, and 3D generation.',
      'Built a prompt-to-code website builder with real-time HTML, CSS, and JavaScript preview for natural-language website generation and editing.',
      'Launched as a department-level beta initiative for the Department of MCT at DIU.',
    ],
  },
  {
    title: 'GREEN D',
    period: 'Oct 2025 – Nov 2025',
    link: 'https://greend.vercel.app/',
    points: [
      'Developed an IoT-based smart home platform integrating real-time environmental data and automated control of high-energy devices.',
      'Built three carbon-tracking components covering household energy, food emissions, and transportation.',
      'Integrated OCR, location services, IoT automation, and AI analytics into a single end-to-end sustainability platform.',
    ],
  },
];

const VOLUNTEERING = [
  {
    title: 'Lead Designer — ITM Summit 2026',
    org: 'Dept. of Information Technology & Management (ITM), DIU',
    date: 'Jul 2026 – Aug 2026',
    link: 'https://daffodilvarsity.edu.bd/events-detail/558',
  },
  {
    title: 'IT Lead — Industry Academia Lecture Series (Season 17)',
    org: 'Daffodil International University (DIU)',
    date: 'Jul 2026',
    link: 'https://tinyurl.com/IT-IALS17',
  },
  {
    title: 'Lead Designer & Web Developer — ITM Summit 2025',
    org: 'Dept. of Information Technology & Management (ITM), DIU',
    date: 'Jul 2025 – Aug 2025',
    link: 'https://daffodilvarsity.edu.bd/events-detail/434',
  },
];

const SKILL_GROUPS = [
  {
    title: 'Game Dev & Engineering',
    items: 'Unity 3D & VR, C#, C, HTML, CSS, JavaScript, IoT, AI workflows & prompt engineering',
  },
  {
    title: 'Design, 3D & Motion',
    items: 'Photoshop, Illustrator, After Effects, 3ds Max, Maya, ZBrush, V-Ray, Corona, DaVinci Resolve',
  },
  {
    title: 'Community & Strategy',
    items: 'Community Management, Social Media, Content Strategy, Technical Documentation',
  },
];

function MainSectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[#0f172a] pb-2 mb-5 border-b-2 border-[#0f172a]">
      {children}
    </h2>
  );
}

function SidebarHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#94a3b8] pb-2 mb-3.5 border-b border-white/15">
      {children}
    </h2>
  );
}

export default function CV() {
  return (
    <>
      <SEO
        title="CV — Md Rakibujjaman Adib"
        description="Curriculum Vitae of Md Rakibujjaman Adib — Erasmus+ Game Developer, Creative Technologist, and Designer."
      />

      <style>{`
        @media print {
          @page {
            margin: 0;
          }
          html, body {
            background: #ffffff !important;
            margin: 0 !important;
            padding: 0 !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
        }
      `}</style>

      <div className="min-h-screen w-full bg-white text-[#1e293b] font-sans flex flex-col lg:flex-row">
        {/* LEFT SIDEBAR */}
        <aside className="w-full lg:w-[320px] xl:w-[350px] shrink-0 bg-[#0f172a] text-white px-7 py-6 flex flex-col gap-5 lg:sticky lg:top-0 lg:h-screen lg:overflow-hidden print:static print:h-auto print:overflow-visible">
          {/* Identity */}
          <div className="flex flex-col items-start gap-3">
            <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-white/20 bg-[#1e293b] shrink-0">
              <img
                src="/MdRakibujamanAdib.webp?v=1"
                alt="Md Rakibujjaman Adib"
                className="w-full h-full object-cover object-top"
              />
            </div>

            <div className="min-w-0">
              <h1 className="text-xl font-extrabold tracking-tight leading-tight">
                Md Rakibujjaman Adib
              </h1>
              <p className="text-[13px] text-[#cbd5e1] mt-1 leading-snug">
                Creative Technologist &bull; Erasmus+ Game Developer
              </p>
              <div className="flex items-center gap-1.5 text-[11.5px] text-[#94a3b8] mt-1.5">
                <MapPin size={12} className="shrink-0" />
                <span>Zwolle, NL / Dhaka, BD</span>
              </div>
            </div>
          </div>

          {/* Contact */}
          <div>
            <SidebarHeading>Contact</SidebarHeading>
            <div className="space-y-2 text-[12.5px] text-[#e2e8f0]">
              <div className="flex items-center gap-2">
                <Phone size={13} className="text-[#94a3b8] shrink-0" />
                <span>(+31) 684344222</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={13} className="text-[#94a3b8] shrink-0" />
                <a
                  href="mailto:adizaman71@gmail.com"
                  className="hover:text-white underline underline-offset-2 decoration-white/30 break-all"
                >
                  adizaman71@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Linkedin size={13} className="text-[#94a3b8] shrink-0" />
                <a
                  href="https://www.linkedin.com/in/md-rakibujjaman-adib/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white underline underline-offset-2 decoration-white/30 break-all"
                >
                  linkedin.com/in/md-rakibujjaman-adib
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Globe size={13} className="text-[#94a3b8] shrink-0" />
                <a
                  href="https://adii.be"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white underline underline-offset-2 decoration-white/30"
                >
                  adii.be
                </a>
              </div>
            </div>
          </div>

          {/* Skills */}
          <div>
            <SidebarHeading>Skills</SidebarHeading>
            <div className="space-y-3">
              {SKILL_GROUPS.map((group) => (
                <div key={group.title}>
                  <h3 className="text-xs font-bold text-white mb-0.5">{group.title}</h3>
                  <p className="text-[12px] text-[#cbd5e1] leading-snug">{group.items}</p>
                </div>
              ))}
            </div>
          </div>
        </aside>

        {/* RIGHT MAIN CONTENT */}
        <main className="flex-1 px-6 py-8 sm:px-10 sm:py-10 xl:px-14 xl:py-12 space-y-10 max-w-none">
          {/* PROFILE */}
          <section>
            <div className="flex items-center justify-between gap-4 pb-2 mb-5 border-b-2 border-[#0f172a]">
              <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[#0f172a]">
                Profile
              </h2>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#0f172a] text-white text-[11px] font-semibold hover:bg-[#1e293b] transition-colors cursor-pointer print:hidden"
              >
                <Printer size={12} />
                <span>Print / PDF</span>
              </button>
            </div>
            <p className="text-[14.5px] leading-relaxed text-[#334155] max-w-5xl">
              Creative Technologist with a background in Multimedia and Creative Technology (CGPA 3.77/4.00), combining design, 3D, programming, and AI to build interactive digital experiences. Experienced in game development with Unity (C#) through an Erasmus+ exchange at Windesheim University of Applied Sciences, in freelance graphic design for international clients, and in building end-to-end AI and IoT projects. 3-time champion and 3-time runner-up in university competitions covering programming, AI, and IT projects. Motivated by interdisciplinary teamwork and open to work, study, and research opportunities in creative technology.
            </p>
          </section>

          {/* WORK EXPERIENCE */}
          <section>
            <MainSectionHeading>Work Experience</MainSectionHeading>
            <div className="space-y-7">
              {WORK_EXPERIENCE.map((exp) => (
                <div
                  key={`${exp.company}-${exp.role}`}
                  className="pl-4 border-l-2 border-[#e2e8f0]"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <div>
                      <h3 className="text-base font-bold text-[#0f172a]">{exp.role}</h3>
                      <div className="text-[13.5px] font-medium text-[#475569] mt-0.5">
                        {exp.website ? (
                          <a
                            href={exp.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:underline text-[#0f172a]"
                          >
                            {exp.company}
                          </a>
                        ) : (
                          <span className="text-[#0f172a]">{exp.company}</span>
                        )}
                        <span className="mx-1.5 text-[#94a3b8]">&bull;</span>
                        <span>{exp.location}</span>
                      </div>
                    </div>
                    <span className="text-xs font-semibold text-[#64748b] shrink-0">
                      {exp.period}
                    </span>
                  </div>

                  <ul className="mt-2.5 space-y-1 text-[13.5px] text-[#334155] list-disc pl-4 leading-relaxed">
                    {exp.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* EDUCATION */}
          <section>
            <MainSectionHeading>Education &amp; Training</MainSectionHeading>
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              {EDUCATION.map((edu) => (
                <div
                  key={edu.degree}
                  className="p-5 rounded-lg border border-[#e2e8f0] bg-[#f8fafc]"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                    <h3 className="text-[15px] font-bold text-[#0f172a]">{edu.degree}</h3>
                    <span className="text-xs font-semibold text-[#64748b] shrink-0">
                      {edu.period}
                    </span>
                  </div>
                  <div className="text-[13px] text-[#475569] mb-2">
                    <a
                      href={edu.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#0f172a] hover:underline"
                    >
                      {edu.institution}
                    </a>
                    <span className="mx-1.5 text-[#94a3b8]">&bull;</span>
                    <span>{edu.location}</span>
                  </div>
                  <p className="text-[13px] text-[#334155] leading-relaxed">{edu.details}</p>
                  {edu.coursework && (
                    <p className="text-[12.5px] text-[#475569] mt-1.5 leading-relaxed">
                      <strong className="text-[#0f172a]">Coursework:</strong> {edu.coursework}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* HONOURS AND AWARDS */}
          <section>
            <MainSectionHeading>Honours &amp; Awards</MainSectionHeading>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {AWARDS.map((award) => (
                <div
                  key={award.title}
                  className="p-4 rounded-lg border border-[#e2e8f0] flex flex-col justify-between gap-2"
                >
                  <div>
                    <div className="text-xs font-semibold text-[#64748b] mb-1">
                      {award.date}
                    </div>
                    <h3 className="text-[13.5px] font-bold text-[#0f172a] leading-snug">
                      {award.title}
                    </h3>
                    <p className="text-[12px] text-[#475569] mt-1 leading-snug">
                      {award.org}
                    </p>
                  </div>
                  <a
                    href={award.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#0f172a] hover:underline mt-1 print:hidden"
                  >
                    <span>View Record</span>
                    <ExternalLink size={11} />
                  </a>
                </div>
              ))}
            </div>
          </section>

          {/* PROJECTS */}
          <section>
            <MainSectionHeading>Selected Projects</MainSectionHeading>
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              {PROJECTS.map((proj) => (
                <div
                  key={proj.title}
                  className="p-5 rounded-lg border border-[#e2e8f0]"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                    <a
                      href={proj.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[15px] font-bold text-[#0f172a] hover:underline inline-flex items-center gap-1.5"
                    >
                      <span>{proj.title}</span>
                      <ExternalLink size={12} className="text-[#64748b] print:hidden" />
                    </a>
                    <span className="text-xs font-semibold text-[#64748b]">
                      {proj.period}
                    </span>
                  </div>
                  <ul className="space-y-1 text-[13px] text-[#334155] list-disc pl-4 leading-relaxed">
                    {proj.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* VOLUNTEERING & REFERENCES */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-10">
            <section>
              <MainSectionHeading>Volunteering &amp; Leadership</MainSectionHeading>
              <div className="space-y-4">
                {VOLUNTEERING.map((vol) => (
                  <div key={vol.title} className="flex flex-col gap-0.5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-[13.5px] font-bold text-[#0f172a]">{vol.title}</h3>
                      <span className="text-xs font-semibold text-[#64748b] shrink-0">
                        {vol.date}
                      </span>
                    </div>
                    <p className="text-[12.5px] text-[#475569]">{vol.org}</p>
                    <a
                      href={vol.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#0f172a] hover:underline w-fit mt-0.5 print:hidden"
                    >
                      <span>Event Record</span>
                      <ExternalLink size={11} />
                    </a>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <MainSectionHeading>References</MainSectionHeading>
              <div className="space-y-4">
                <div>
                  <h3 className="text-[13.5px] font-bold text-[#0f172a]">
                    Mr. Md. Salah Uddin
                  </h3>
                  <p className="text-[12.5px] font-medium text-[#475569]">
                    Assistant Professor &amp; Head, Dept. of Multimedia and Creative Technology, DIU
                  </p>
                  <p className="text-[12.5px] text-[#64748b] mt-0.5">
                    Head of my department, who has worked closely with me on academic initiatives and projects. Contact available upon request.
                  </p>
                </div>

                <div>
                  <h3 className="text-[13.5px] font-bold text-[#0f172a]">
                    Mir Rasel Ahmed
                  </h3>
                  <p className="text-[12.5px] font-medium text-[#475569]">
                    Ex-Garena (Regional Manager) &bull; Digital Marketing, Growth &amp; Engagement
                  </p>
                  <p className="text-[12.5px] text-[#64748b] mt-0.5">
                    My mentor, who gave me my first professional opportunity at Garena Free Fire. Contact available upon request.
                  </p>
                  <a
                    href="https://mirrasel.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#0f172a] hover:underline mt-0.5"
                  >
                    <span>mirrasel.com</span>
                    <ExternalLink size={11} className="print:hidden" />
                  </a>
                </div>
              </div>
            </section>
          </div>
        </main>
      </div>
    </>
  );
}
