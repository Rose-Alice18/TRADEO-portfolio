import React from "react";
import { FaGithub as GithubIcon, FaInstagram as InstagramIcon, FaLinkedinIn as LinkedinInIcon, FaSnapchatGhost as SnapchatGhostIcon, FaTiktok as TiktokIcon, FaWhatsapp as WhatsappIcon, FaYoutube as YoutubeIcon } from "react-icons/fa";

type Glyph = React.ComponentType<{ className?: string }>;
const [FaGithub, FaInstagram, FaLinkedinIn, FaSnapchatGhost, FaTiktok, FaWhatsapp, FaYoutube] = [GithubIcon, InstagramIcon, LinkedinInIcon, SnapchatGhostIcon, TiktokIcon, WhatsappIcon, YoutubeIcon] as unknown as Glyph[];

/* Each card is a small version of the page it opens. Sizes are in cqw (1cqw = 1% of the card's width), so a card looks the same at any size.
   The QR codes in public/images/socials are made from the same addresses as SOCIALS in App.tsx: if an address changes, its code must be made again. */

const Qr = ({ name, icon: Icon, tint, className = "w-[62cqw]", panel = "bg-white" }: { name: string; icon: React.ComponentType<{ className?: string }>; tint: string; className?: string; panel?: string }) => (
  <span className={`relative block aspect-square shrink-0 rounded-[6cqw] p-[4.5cqw] ${panel} ${className}`}>
    <img src={`/images/socials/qr-${name}.svg`} alt="" className="h-full w-full" />
    <span className="absolute inset-0 grid place-items-center" style={{ color: tint }}><Icon className="w-[18%] h-[18%]" /></span>
  </span>
);

const Button = ({ children, className }: { children: React.ReactNode; className: string }) => (
  <span className={"flex-1 rounded-full py-[2.4cqw] text-center text-[5cqw] font-semibold " + className}>{children}</span>
);

const YouTube = () => (
  <div className="card-page bg-white text-[#0f0f0f]">
    <p className="flex items-center gap-[2cqw] p-[7cqw] pb-0 text-[8cqw] font-bold tracking-tighter"><FaYoutube className="text-[#ff0033] text-[11cqw]" />YouTube</p>
    <div className="flex items-center gap-[4cqw] px-[7cqw] pt-[8cqw]">
      <span className="grid place-items-center w-[23cqw] aspect-square shrink-0 rounded-full bg-[#0097a7] text-white text-[13cqw]">R</span>
      <span><b className="block text-[7.4cqw] leading-tight">Roseline Tsatsu</b><span className="text-[4.5cqw] text-black/65">@roselinetsatsu5075</span></span>
    </div>
    <p className="px-[7cqw] pt-[5cqw] text-[5cqw] leading-snug">Welcome to my little corner of YouTube, where my ambition meets my creativity!</p>
    <div className="flex px-[7cqw] pt-[5cqw]"><Button className="bg-[#0f0f0f] text-white">Subscribe</Button></div>
    <div className="mt-auto grid place-items-center rounded-t-[8cqw] bg-[#ff0033] py-[6cqw]"><Qr name="youtube" icon={FaYoutube} tint="#ff0033" /></div>
  </div>
);

const Instagram = () => (
  <div className="card-page bg-[#0b1014] text-white">
    <p className="px-[7cqw] pt-[8cqw] text-[8cqw] font-bold tracking-tight">mystique_rossie</p>
    <div className="flex items-center gap-[4cqw] px-[7cqw] pt-[5cqw]">
      <span className="grid place-items-center w-[22cqw] aspect-square shrink-0 rounded-full p-[1.2cqw] bg-[linear-gradient(45deg,#feda75,#fa7e1e,#d62976,#962fbf,#4f5bd5)]">
        <span className="grid place-items-center h-full w-full rounded-full bg-[#0b1014] text-[12cqw]"><FaInstagram /></span>
      </span>
      <span className="text-[5cqw] leading-[1.45]"><b className="block text-[5.6cqw]">Rose_line</b>☘️ Dios sobre todo ✨<br />☘️ Art 🎨<br />☘️ Balling 🏀</span>
    </div>
    <div className="flex gap-[2.5cqw] px-[7cqw] pt-[6cqw]"><Button className="!rounded-[3cqw] bg-[#4a5df9]">Follow</Button><Button className="!rounded-[3cqw] bg-[#2b3036]">Message</Button></div>
    <div className="mt-auto grid place-items-center gap-[4cqw] rounded-t-[8cqw] bg-[linear-gradient(160deg,#1f8bff,#7638fa_55%,#d300c5)] py-[7cqw]"><Qr name="instagram" icon={FaInstagram} tint="#7638fa" /></div>
  </div>
);

const TikTok = () => (
  <div className="card-page items-center bg-[#121212] text-white">
    <p className="flex w-full items-center gap-[2cqw] px-[7cqw] pt-[7cqw] text-[8cqw] font-bold tracking-tighter"><FaTiktok className="text-[9cqw] [filter:drop-shadow(0.7cqw_0.5cqw_0_#fe2c55)_drop-shadow(-0.7cqw_-0.5cqw_0_#25f4ee)]" />TikTok</p>
    <img src="/images/socials/tiktok-picture.webp" alt="" className="mt-[4cqw] w-[31cqw] aspect-square rounded-full" />
    <b className="mt-[3cqw] text-[7.4cqw] leading-tight">roseline_tsatsu</b>
    <span className="text-[5cqw] text-white/70">@mystique_040</span>
    <span className="mt-[2cqw] text-[4.6cqw]">Chief Business Officer @veelakeinc</span>
    <div className="flex w-full gap-[2.5cqw] px-[7cqw] pt-[4cqw]"><Button className="bg-[#fe2c55]">Follow</Button><Button className="bg-[#333]">Message</Button></div>
    <div className="mt-auto grid w-full place-items-center bg-[linear-gradient(110deg,#25f4ee_32%,#fe2c55_68%)] py-[5cqw]"><Qr name="tiktok" icon={FaTiktok} tint="#111" className="w-[58cqw]" /></div>
  </div>
);

const Snapchat = () => (
  <div className="card-page bg-[#fffc00] text-[#111]">
    <img src="/images/socials/snapchat-scene.webp" alt="" className="m-[4cqw] mb-0 w-[92cqw] h-[91cqw] object-cover object-top rounded-[9cqw]" />
    <div className="flex flex-1 items-center justify-between gap-[3cqw] px-[6cqw]">
      <span className="min-w-0"><FaSnapchatGhost className="text-[11cqw] text-white [stroke:#111] [stroke-width:26] [paint-order:stroke]" />
        <b className="mt-[4cqw] block text-[7.4cqw] leading-tight">Rose.<br />Alice</b><span className="text-[4.5cqw]">r_tsatsu2020</span></span>
      <Qr name="snapchat" icon={FaSnapchatGhost} tint="#111" className="w-[55cqw]" />
    </div>
  </div>
);

const LinkedIn = () => (
  <div className="card-page bg-white text-[#1d2226]">
    <div className="h-[33cqw] shrink-0 bg-[#0a66c2] p-[7cqw] text-white"><FaLinkedinIn className="ml-auto text-[11cqw]" /></div>
    <span className="-mt-[14cqw] ml-[7cqw] grid place-items-center w-[28cqw] aspect-square shrink-0 rounded-full border-[1.6cqw] border-white bg-[#dce6f1] text-[11cqw] font-semibold text-[#0a66c2]">RT</span>
    <div className="px-[7cqw] pt-[3cqw]">
      <b className="block text-[8cqw] leading-tight">Roseline Tsatsu</b>
      <span className="mt-[1.5cqw] block text-[5cqw] leading-snug">Co-founder and Chief Business Officer, Veelake</span>
    </div>
    <div className="flex gap-[2.5cqw] px-[7cqw] pt-[5cqw]"><Button className="bg-[#0a66c2] text-white">Connect</Button><Button className="text-[#0a66c2] shadow-[inset_0_0_0_0.5cqw_#0a66c2]">Message</Button></div>
    <div className="mt-auto grid place-items-center bg-[#e4edf6] py-[5cqw]"><Qr name="linkedin" icon={FaLinkedinIn} tint="#0a66c2" className="w-[60cqw]" /></div>
  </div>
);

const GitHub = () => (
  <div className="card-page bg-[#0d1117] text-[#f0f6fc]">
    <div className="flex items-center gap-[4cqw] px-[7cqw] pt-[8cqw]">
      <img src="/images/socials/github-picture.webp" alt="" className="w-[23cqw] aspect-square shrink-0 rounded-full" />
      <span><b className="block text-[6.4cqw] leading-tight">Roseline Dzidzeme Tsatsu</b><span className="text-[5cqw] text-[#9198a1]">Rose-Alice18</span></span>
    </div>
    <p className="px-[7cqw] pt-[5cqw] text-[4.8cqw] leading-snug">Software Developer | Creative Technologist 🎨💻</p>
    <div className="grid gap-[2.4cqw] px-[7cqw] pt-[5cqw]">
      {[["Saynest", "TypeScript", "#3178c6"], ["PerpWay", "JavaScript", "#f1e05a"]].map(([repo, language, dot]) => (
        <span key={repo} className="flex items-center justify-between rounded-[2.6cqw] border-[0.4cqw] border-[#3d444d] px-[4cqw] py-[2.4cqw] text-[4.6cqw]">
          <b className="text-[#4493f8]">{repo}</b><span className="flex items-center gap-[1.6cqw] text-[#9198a1]"><i className="w-[3cqw] aspect-square rounded-full" style={{ background: dot }} />{language}</span>
        </span>
      ))}
    </div>
    <div className="mt-auto grid place-items-center bg-[#238636] py-[6cqw]"><Qr name="github" icon={FaGithub} tint="#0d1117" /></div>
  </div>
);

const WhatsApp = () => (
  <div className="card-page items-center bg-[#103529] text-white">
    <p className="flex w-full items-center gap-[2.4cqw] bg-[#1daa61] px-[7cqw] py-[5.5cqw] text-[7.4cqw] font-semibold"><FaWhatsapp className="text-[10cqw]" />WhatsApp</p>
    <span className="mt-[6cqw] rounded-full bg-[#1f4d3d] px-[5cqw] py-[2cqw] text-[5cqw]">Hey there! 😁😁</span>
    <img src="/images/socials/whatsapp-picture.webp" alt="" className="mt-[3cqw] w-[31cqw] aspect-square rounded-full" />
    <b className="mt-[3cqw] text-[8.4cqw] leading-tight">Roseline</b>
    <span className="text-[4.8cqw] text-white/75">WhatsApp contact</span>
    <Qr name="whatsapp" icon={FaWhatsapp} tint="#1daa61" className="mt-auto mb-[7cqw] w-[62cqw]" />
  </div>
);

// ── The fan, left to right. Names must match SOCIALS in App.tsx ──
export const SOCIAL_CARDS: { opens: string; Page: React.ComponentType }[] = [
  { opens: "LinkedIn", Page: LinkedIn },
  { opens: "Instagram", Page: Instagram },
  { opens: "YouTube", Page: YouTube },
  { opens: "TikTok", Page: TikTok },
  { opens: "Snapchat", Page: Snapchat },
  { opens: "GitHub", Page: GitHub },
  { opens: "WhatsApp", Page: WhatsApp },
];
