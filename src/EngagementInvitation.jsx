// npm i gsap
import { useLayoutEffect, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* ✏️ EDIT YOUR DETAILS HERE */
const INFO = {
  groom: "Ahmed",
  bride: "Safa",
  dateISO: "2026-12-18T19:00:00+02:00",
  dateText: "Friday, 18 December 2026",
  timeText: "7:00 PM",
  venue: "EL-BOSTAGE HALL",
  dress: "Elegant, in soft pastel tones",
  mapUrl: "https://maps.app.goo.gl/bst4dt2PmQ7badFt6",
  phone: "201004737257",
  story: [
    ["How it began", "Two paths crossed, and an ordinary day quietly became the one we keep coming back to."],
    ["The yes", "A simple question, a long pause, and the easiest answer either of us has ever given."],
    ["Our next chapter", "With our families beside us, we start the journey that will carry us into forever."],
  ],
};

const css = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500;1,600&family=Tenor+Sans&display=swap');
.inv{--ivory:#FDF9F4;--blush:#F7E1DC;--pearl:#EEF1EC;--gold:#C8A464;--gold2:#E9D3A1;--rose:#B9806F;--ink:#5E4A3F;
  font-family:'Tenor Sans',sans-serif;color:var(--ink);background:var(--ivory);overflow-x:hidden;position:relative;line-height:1.7}
.inv *{box-sizing:border-box;margin:0}
.inv section{min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;
  padding:clamp(90px,14vw,190px) 6vw;text-align:center;position:relative;overflow:hidden}
.d{font-family:'Cormorant Garamond',serif}
.gold{background:linear-gradient(100deg,#B58B45,#F3E0AE 40%,#C8A464 60%,#8F6A2C);background-size:200% 100%;
  -webkit-background-clip:text;background-clip:text;color:transparent}
.glow{position:absolute;border-radius:50%;filter:blur(80px);opacity:.65;pointer-events:none}
.lbl{letter-spacing:.38em;font-size:clamp(11px,2.6vw,14px);text-transform:uppercase;color:var(--rose)}
.h2{font-family:'Cormorant Garamond',serif;font-style:italic;font-weight:500;font-size:clamp(50px,10vw,130px);line-height:1.2;
  margin:14px 0 clamp(40px,6vw,80px);overflow:hidden;padding:.05em .1em .18em;font-weight:500}
.h2 .c{display:inline-block;padding:0 .12em}
.bar{position:fixed;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,var(--gold),var(--rose));transform-origin:left;transform:scaleX(0);z-index:90}
.btn{font-family:'Tenor Sans',sans-serif;letter-spacing:.25em;text-transform:uppercase;font-size:13px;padding:19px 44px;border-radius:60px;
  border:1px solid var(--gold);background:linear-gradient(120deg,#fff,#F8EBD0);color:#8F6A2C;cursor:pointer;text-decoration:none;
  display:inline-block;box-shadow:0 12px 34px -14px rgba(200,164,100,.9);transition:box-shadow .3s}
.btn:hover{box-shadow:0 16px 44px -8px rgba(200,164,100,1)}
.btn:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible{outline:3px solid var(--gold);outline-offset:3px}
.actions{display:flex;gap:18px;flex-wrap:wrap;justify-content:center}

/* intro envelope */
.intro{position:fixed;inset:0;z-index:100;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:52px;
  background:radial-gradient(ellipse at 50% 35%,#fff,var(--blush) 120%);perspective:1400px}
.env{position:relative;width:min(88vw,500px);aspect-ratio:3/2;filter:drop-shadow(0 40px 50px rgba(160,110,90,.35))}
.env>div{position:absolute}
.e-back{inset:0;background:#EBCFC8;border-radius:6px}
.e-card{left:6%;right:6%;top:8%;bottom:6%;background:linear-gradient(#fff,#FBF3E6);border:1px solid var(--gold2);z-index:2;
  display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;border-radius:4px}
.e-front{inset:0;z-index:3;background:#F6E1DB;border-radius:6px;clip-path:polygon(0 0,50% 55%,100% 0,100% 100%,0 100%)}
.e-front::after{content:"";position:absolute;inset:0;background:linear-gradient(135deg,rgba(255,255,255,.5),transparent 55%)}
.e-flap{left:0;right:0;top:0;height:62%;z-index:4;transform-origin:top;background:linear-gradient(#F9E9E4,#EDCDC5);clip-path:polygon(0 0,100% 0,50% 100%)}
.seal{left:50%;top:62%;width:76px;height:76px;z-index:6;border-radius:50%;display:flex;align-items:center;justify-content:center;
  background:radial-gradient(circle at 35% 30%,#F1DDA9,#C8A464 55%,#8F6A2C);color:#fff;font-style:italic;font-size:22px;box-shadow:0 6px 16px rgba(120,80,30,.45)}

/* intro decor */
.env{z-index:2}.open-btn{position:relative;z-index:2}
.halo{position:absolute;left:50%;top:46%;width:min(130vw,840px);aspect-ratio:1;border:1px dashed var(--gold2);border-radius:50%;pointer-events:none}
.halo.h2r{width:min(100vw,640px);border-style:solid;opacity:.5}
.fl{position:absolute;pointer-events:none;z-index:1;filter:drop-shadow(0 18px 22px rgba(185,128,111,.28))}
.fl svg{width:100%;height:auto;overflow:visible}
.fl.a{left:-60px;bottom:-50px;width:min(60vw,360px)}
.fl.b{right:-60px;top:-50px;width:min(56vw,330px);transform-origin:center}
.fl.c{left:3%;top:5%;width:min(30vw,170px)}
.fl.d{right:4%;bottom:7%;width:min(32vw,190px)}
.tw{position:absolute;width:10px;height:10px;background:var(--gold);clip-path:polygon(50% 0,62% 38%,100% 50%,62% 62%,50% 100%,38% 62%,0 50%,38% 38%);pointer-events:none}
.intro .petal{z-index:1}
.bp{position:fixed;width:14px;height:20px;border-radius:80% 0 80% 0;pointer-events:none;z-index:200}

/* hero */
.hero{background:radial-gradient(ellipse at 50% 15%,#fff 0%,var(--ivory) 45%,var(--blush) 140%)}
.rings{width:170px;height:100px}
.rings path,.rings circle{fill:none;stroke:var(--gold);stroke-width:2;stroke-linecap:round}
.names{font-family:'Cormorant Garamond',serif;font-style:italic;font-weight:600;font-size:clamp(78px,21vw,300px);line-height:1.1;
  display:flex;flex-direction:column;align-items:center;margin:26px 0}
.names span{display:block;padding:.06em .2em .14em}
.names .amp{font-size:.3em;font-style:normal;line-height:1.3;letter-spacing:.1em}
.sub{font-size:clamp(15px,3vw,20px);letter-spacing:.2em;max-width:620px}
.scroll{width:1px;height:100px;background:linear-gradient(var(--gold),transparent);margin-top:46px;transform-origin:top}
.petal{position:absolute;top:-40px;width:14px;height:20px;border-radius:80% 0 80% 0;pointer-events:none;z-index:1}
.spark{position:fixed;width:8px;height:8px;border-radius:50%;pointer-events:none;z-index:200}

/* marquee */
.mq{background:var(--ink);color:var(--gold2);padding:30px 0;overflow:hidden;white-space:nowrap}
.mq-t{display:inline-flex;gap:60px;font-family:'Cormorant Garamond',serif;font-style:italic;font-size:clamp(28px,5vw,56px)}

/* story */
.story{background:var(--ivory)}
.tl{position:relative;width:min(1000px,100%);display:flex;flex-direction:column;gap:clamp(60px,9vw,120px);text-align:left}
.tl-line{position:absolute;left:14px;top:0;bottom:0;width:2px;background:linear-gradient(var(--gold),var(--rose));transform-origin:top}
.tl-i{position:relative;padding-left:56px}
.tl-i::before{content:"";position:absolute;left:5px;top:12px;width:20px;height:20px;border-radius:50%;background:#fff;border:2px solid var(--gold)}
.tl-i h3{font-family:'Cormorant Garamond',serif;font-style:italic;font-weight:400;font-size:clamp(30px,5vw,52px);color:var(--rose);line-height:1.2}
.tl-i p{font-size:clamp(16px,2.4vw,20px);max-width:480px;margin-top:10px}
@media(min-width:800px){.tl-line{left:50%}.tl-i{width:50%;padding:0 60px 0 0;text-align:right}
 .tl-i:nth-child(odd){margin-left:0}.tl-i:nth-child(even){margin-left:50%;padding:0 0 0 60px;text-align:left}
 .tl-i::before{left:auto;right:-10px}.tl-i:nth-child(even)::before{right:auto;left:-10px}.tl-i p{margin-left:auto}.tl-i:nth-child(even) p{margin-left:0}}

/* calendar */
.cal{background:var(--ivory)}
.cal-box{width:min(620px,100%);background:#fff;border:1px solid var(--gold2);padding:clamp(28px,5vw,60px);border-radius:30px;
  box-shadow:0 40px 90px -40px rgba(200,164,100,.7)}
.cal-g{display:grid;grid-template-columns:repeat(7,1fr);gap:6px;margin-top:26px}
.cal-g i{font-style:normal;font-size:12px;letter-spacing:.2em;color:var(--rose)}
.cal-g span{aspect-ratio:1;display:flex;align-items:center;justify-content:center;font-size:clamp(14px,3vw,20px);border-radius:50%}
.cal-g .on{background:linear-gradient(135deg,#F1DDA9,#C8A464);color:#fff;font-weight:600;position:relative;box-shadow:0 8px 24px -6px rgba(185,128,111,.8)}

/* countdown */
.count{background:linear-gradient(180deg,var(--ivory),var(--pearl))}
.timer{display:flex;gap:clamp(12px,3vw,34px);flex-wrap:wrap;justify-content:center}
.unit{width:clamp(80px,21vw,170px);aspect-ratio:1;border-radius:50%;border:1.5px solid var(--gold);display:flex;flex-direction:column;
  align-items:center;justify-content:center;background:#fff9}
.unit b{font-family:'Cormorant Garamond',serif;font-weight:600;font-size:clamp(34px,8vw,80px);line-height:1.1}
.unit i{font-style:normal;font-size:11px;letter-spacing:.25em;text-transform:uppercase;color:var(--rose)}

/* venue */
.venue{background:linear-gradient(180deg,var(--pearl),var(--blush))}
.vgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:24px;width:min(1000px,100%);margin-bottom:56px}
.vc{background:rgba(255,255,255,.75);border:1px solid var(--gold2);border-radius:26px;padding:40px 26px}
.vc h3{font-weight:400;letter-spacing:.3em;text-transform:uppercase;font-size:13px;color:var(--rose);margin-bottom:12px}
.vc p{font-family:'Cormorant Garamond',serif;font-style:italic;font-size:clamp(22px,3vw,30px);line-height:1.35}

.inv .love{background:linear-gradient(180deg,var(--blush),var(--ivory) 70%);padding:5vh 6vw;gap:6px}
.lsvg{width:min(88vw,50vh);height:auto;overflow:visible;filter:drop-shadow(0 20px 30px rgba(185,128,111,.25))}
footer.ft{background:var(--ink);color:var(--gold2);text-align:center;padding:90px 6vw}
footer.ft p:first-child{font-family:'Cormorant Garamond',serif;font-style:italic;font-size:clamp(44px,9vw,110px);line-height:1.1}
@media (prefers-reduced-motion:reduce){.petal{display:none}}
`;

const HEART = "M300 520 C80 380 40 220 140 150 C210 100 280 140 300 200 C320 140 390 100 460 150 C560 220 520 380 300 520Z";
const MH = "M0 8 C-14 -2 -12 -14 -4 -12 C-1 -11 0 -8 0 -8 C0 -8 1 -11 4 -12 C12 -14 14 -2 0 8Z";
const star = (x, y) => `M${x} ${y - 8}L${x + 2} ${y - 2}L${x + 8} ${y}L${x + 2} ${y + 2}L${x} ${y + 8}L${x - 2} ${y + 2}L${x - 8} ${y}L${x - 2} ${y - 2}Z`;
const Pop = ({ cx, cy, children }) => <g className="pop" data-cx={cx} data-cy={cy}>{children}</g>;

const Chars = ({ text, className = "" }) => (
  <h2 className={`h2 ${className}`}>
    {text.split(" ").map((w, i) => (
      <span key={i} className="c" style={{ marginRight: ".25em" }}>{w}</span>
    ))}
  </h2>
);
const Icon = ({ d }) => <svg viewBox="0 0 48 48">{d}</svg>;

const PAL = {
  pink: { a: "#F2B8B5", b: "#E99AA0", c: "#D87C86", s: "#C46A75" },
  blush: { a: "#FBE0DC", b: "#F4C6C3", c: "#E8A9AB", s: "#D58E94" },
  champ: { a: "#F6E7C4", b: "#EBCF93", c: "#D9B46A", s: "#B98F45" },
};
const Rose = ({ x, y, s = 1, p = "pink" }) => {
  const { a, b, c, s: st } = PAL[p];
  return (
    <g className="rose" transform={`translate(${x - 50 * s} ${y - 50 * s}) scale(${s})`}>
      {[0, 72, 144, 216, 288].map((r) => (
        <ellipse key={r} cx="50" cy="27" rx="21" ry="25" fill={a} stroke={st} strokeWidth=".8" transform={`rotate(${r} 50 50)`} />
      ))}
      {[36, 108, 180, 252, 324].map((r) => (
        <ellipse key={r} cx="50" cy="35" rx="15" ry="19" fill={b} stroke={st} strokeWidth=".8" transform={`rotate(${r} 50 50)`} />
      ))}
      <circle cx="50" cy="50" r="15" fill={c} stroke={st} strokeWidth=".8" />
      <path d="M50 50 m-6 0 a6 6 0 1 1 6 6 a10 10 0 1 1 -10 -10" fill="none" stroke={st} strokeWidth="1.4" strokeLinecap="round" />
    </g>
  );
};
const Leaf = ({ x, y, r, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M0 0 C20 -22 60 -22 84 0 C60 22 20 22 0 0Z" fill="#A9BFA8" stroke="#8FA88E" strokeWidth="1" />
    <path d="M4 0 H76" stroke="#8FA88E" strokeWidth="1" />
  </g>
);
/* ---------- realistic rose (intro bouquets) ---------- */
const RP = {
  pink: ["#B73B5A", "#EE8FA0", "#F9C9CF"],
  blush: ["#D98893", "#F6C9C6", "#FFF1EC"],
  champ: ["#C48F45", "#EFCB8E", "#FBEFD3"],
};
const LAYERS = [[1, 1, 2], [0, 1, 2], [0, 0, 1]];
const RoseDefs = ({ u }) => (
  <defs>
    {Object.entries(RP).map(([k, c]) =>
      LAYERS.map((L, i) => (
        <radialGradient key={k + i} id={`g${u}${k}${i}`} gradientUnits="userSpaceOnUse" cx="50" cy="54" r="46">
          <stop offset="0" stopColor={c[L[0]]} /><stop offset=".5" stopColor={c[L[1]]} /><stop offset="1" stopColor={c[L[2]]} />
        </radialGradient>
      ))
    )}
    <linearGradient id={`lf${u}`} x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stopColor="#6F946E" /><stop offset="1" stopColor="#B7D0B1" />
    </linearGradient>
    <filter id={`sh${u}`} x="-30%" y="-30%" width="160%" height="160%">
      <feDropShadow dx="0" dy="1.6" stdDeviation="1.6" floodColor="#5a2330" floodOpacity=".35" />
    </filter>
  </defs>
);
const PETAL = "M50 52C28 46 10 30 20 14C27 3 40 5 50 9C60 5 73 3 80 14C90 30 72 46 50 52Z";
const Petal = ({ u, p, i, r, k = 1 }) => (
  <g transform={`translate(50 50) rotate(${r}) scale(${k}) translate(-50 -50)`}>
    <path d={PETAL} fill={`url(#g${u}${p}${i})`} stroke={RP[p][0]} strokeWidth=".7" strokeOpacity=".55" />
    <path d="M50 50C46 38 47 24 50 14M50 50C40 42 33 30 32 20M50 50C60 42 67 30 68 20" fill="none" stroke={RP[p][0]} strokeOpacity=".22" strokeWidth=".8" />
    <path d="M23 12C31 5 41 6 50 10C59 6 69 5 77 12" fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="1.3" strokeLinecap="round" />
  </g>
);
const RealRose = ({ x, y, s = 1, p = "pink", u }) => (
  <g transform={`translate(${x - 50 * s} ${y - 50 * s}) scale(${s})`}>
    <g filter={`url(#sh${u})`}>{[0, 72, 144, 216, 288].map((r) => <Petal key={r} u={u} p={p} i={0} r={r} />)}</g>
    <g filter={`url(#sh${u})`}>{[36, 108, 180, 252, 324].map((r) => <Petal key={r} u={u} p={p} i={1} r={r} k={0.74} />)}</g>
    <g filter={`url(#sh${u})`}>{[18, 108, 198, 288].map((r) => <Petal key={r} u={u} p={p} i={2} r={r} k={0.5} />)}</g>
    <circle cx="50" cy="50" r="7" fill={`url(#g${u}${p}2)`} opacity=".7" />
    <path d="M50 50C44 44 46 36 53 37C60 38 61 48 54 53C46 58 38 50 40 42" fill="none" stroke={RP[p][0]} strokeWidth="1.4" strokeLinecap="round" strokeOpacity=".8" />
    <ellipse cx="38" cy="34" rx="14" ry="8" fill="#fff" opacity=".16" transform="rotate(-30 38 34)" />
  </g>
);
const RealLeaf = ({ x, y, r, s = 1, u }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M0 0C20 -26 64 -22 96 0C64 22 20 26 0 0Z" fill={`url(#lf${u})`} stroke="#6F946E" strokeWidth="1" />
    <path d="M4 0H92M28 0L46 -11M28 0L46 11M50 0L68 -9M50 0L68 9M68 0L82 -5M68 0L82 5" fill="none" stroke="#5E8260" strokeOpacity=".6" strokeWidth=".9" />
  </g>
);
const Sprig = ({ x, y, r }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <path d="M0 0C6 -18 10 -34 8 -52" stroke="#9DB59B" strokeWidth="1.4" fill="none" />
    {[[8, -52], [0, -40], [14, -42], [4, -28], [12, -30], [-2, -50]].map(([a, b], i) => (
      <circle key={i} cx={a} cy={b} r="3.4" fill="#fff" stroke="#E5D7C3" strokeWidth=".6" />
    ))}
  </g>
);
const Bouquet = ({ mini, flip, uid = "a" }) => (
  <svg viewBox="0 0 300 300" style={flip ? { transform: "scaleX(-1)" } : null}>
    <RoseDefs u={uid} />
    <Sprig x="150" y="170" r="-115" /><Sprig x="150" y="170" r="15" /><Sprig x="150" y="170" r="-60" />
    <RealLeaf x="150" y="170" r="-150" s="1.3" u={uid} /><RealLeaf x="150" y="170" r="-30" s="1.3" u={uid} />
    <RealLeaf x="120" y="190" r="120" s="1.1" u={uid} /><RealLeaf x="170" y="120" r="-80" s="1.1" u={uid} />
    {!mini && <><RealRose x="225" y="95" s="1.05" p="champ" u={uid} /><RealRose x="70" y="225" s="1" p="blush" u={uid} /></>}
    <RealRose x="150" y="160" s={mini ? 1.7 : 1.5} p="pink" u={uid} />
    {mini && <RealRose x="215" y="95" s="1" p="blush" u={uid} />}
  </svg>
);

export default function EngagementInvitation() {
  const root = useRef(null);
  const heroTl = useRef(null);
  const [opened, setOpened] = useState(false);
  const [gone, setGone] = useState(false);
  const [t, setT] = useState({ d: 0, h: 0, m: 0, s: 0 });
  const q = gsap.utils.selector(root);

  useEffect(() => {
    document.body.style.overflow = gone ? "" : "hidden";
    return () => (document.body.style.overflow = "");
  }, [gone]);

  useEffect(() => {
    const tick = () => {
      const x = Math.max(0, new Date(INFO.dateISO) - new Date());
      setT({ d: Math.floor(x / 864e5), h: Math.floor(x / 36e5) % 24, m: Math.floor(x / 6e4) % 60, s: Math.floor(x / 1e3) % 60 });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      /* envelope idle */
      gsap.set(".seal", { xPercent: -50, yPercent: -50 });
      gsap.fromTo(".env", { y: 140, opacity: 0, rotate: -6 }, { y: 0, opacity: 1, rotate: 0, duration: 1.6, ease: "power4.out" });
      gsap.to(".env", { y: -10, repeat: -1, yoyo: true, duration: 2, ease: "sine.inOut", delay: 1.6 });
      gsap.to(".seal", { scale: 1.12, repeat: -1, yoyo: true, duration: 0.9, ease: "sine.inOut" });
      gsap.fromTo(".open-btn", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1, delay: 1 });
      gsap.set(".halo", { xPercent: -50, yPercent: -50 });
      gsap.to(".halo", { rotation: 360, duration: 60, repeat: -1, ease: "none" });
      gsap.to(".h2r", { rotation: -360, duration: 45, repeat: -1, ease: "none" });
      gsap.fromTo(".fl", { scale: 0, opacity: 0, rotate: -50 },
        { scale: 1, opacity: 1, rotate: 0, duration: 1.8, stagger: 0.18, delay: 0.3, ease: "back.out(1.5)" });
      gsap.to(".fl", { y: "+=10", rotate: "+=3", repeat: -1, yoyo: true, duration: "random(2.5,4)", ease: "sine.inOut", delay: 2.4 });
      gsap.fromTo(".tw", { opacity: 0.1, scale: 0.3 },
        { opacity: 1, scale: 1, repeat: -1, yoyo: true, duration: "random(1,2.2)", stagger: { each: 0.12, from: "random" }, ease: "sine.inOut" });
      gsap.from(".intro .lbl", { opacity: 0, letterSpacing: "1em", duration: 2, delay: 0.5 });
      const ip = ["#F4C7C3", "#F9DCD8", "#E9D3A1", "#fff", "#E99AA0"];
      for (let i = 0; i < 24; i++) {
        const p = document.createElement("div");
        p.className = "petal";
        p.style.background = ip[i % 5];
        p.style.left = Math.random() * 100 + "%";
        root.current.querySelector(".intro").appendChild(p);
        gsap.to(p, { y: window.innerHeight + 80, x: "+=" + gsap.utils.random(-140, 140), rotation: gsap.utils.random(180, 720),
          duration: gsap.utils.random(6, 11), delay: gsap.utils.random(0, 7), repeat: -1, ease: "none" });
        gsap.to(p, { rotationX: 360, duration: 3, repeat: -1, ease: "none" });
      }

      /* hero (waits for envelope) */
      gsap.set(".hero .fx", { opacity: 0 });
      heroTl.current = gsap.timeline({ paused: true, defaults: { ease: "power3.out" } })
        .fromTo(".rings path", { strokeDasharray: 400, strokeDashoffset: 400 }, { strokeDashoffset: 0, duration: 2, stagger: 0.3 })
        .fromTo(".rings", { rotate: -25, scale: 0.5 }, { rotate: 0, scale: 1, duration: 1.8, ease: "elastic.out(1,.6)" }, 0)
        .fromTo(".hero .lbl", { opacity: 0, letterSpacing: "1em" }, { opacity: 1, letterSpacing: ".38em", duration: 1.6 }, 0.3)
        .fromTo(".names .fx", { opacity: 0, yPercent: 60, rotateX: -90, filter: "blur(16px)" },
          { opacity: 1, yPercent: 0, rotateX: 0, filter: "blur(0px)", duration: 1.6, stagger: 0.3 }, 0.7)
        .fromTo(".hero .sub", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 1.2 }, 2.1)
        .fromTo(".scroll", { scaleY: 0, opacity: 1 }, { scaleY: 1, duration: 1.2 }, 2.5);
      gsap.to(".gold", { backgroundPosition: "200% 0", duration: 5, repeat: -1, ease: "none" });
      gsap.to(".scroll", { y: 14, repeat: -1, yoyo: true, duration: 1.2, ease: "sine.inOut" });
      gsap.utils.toArray(".glow").forEach((g, i) =>
        gsap.to(g, { x: "random(-80,80)", y: "random(-80,80)", duration: 6 + i, repeat: -1, yoyo: true, ease: "sine.inOut" }));

      /* petals */
      const cols = ["#F4C7C3", "#F9DCD8", "#E9D3A1", "#fff"];
      for (let i = 0; i < 26; i++) {
        const p = document.createElement("div");
        p.className = "petal";
        p.style.background = cols[i % 4];
        p.style.left = Math.random() * 100 + "%";
        root.current.querySelector(".hero").appendChild(p);
        gsap.to(p, { y: window.innerHeight + 80, x: "+=" + gsap.utils.random(-140, 140), rotation: gsap.utils.random(180, 720),
          duration: gsap.utils.random(6, 12), delay: gsap.utils.random(0, 8), repeat: -1, ease: "none" });
        gsap.to(p, { rotationX: 360, duration: 3, repeat: -1, ease: "none" });
      }

      /* progress bar + hero parallax */
      gsap.to(".bar", { scaleX: 1, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: 0.3 } });
      gsap.to(".hero-inner", { yPercent: 22, opacity: 0.15, ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });

      /* marquee */
      gsap.to(".mq-t", { xPercent: -50, duration: 28, repeat: -1, ease: "none" });
      gsap.to(".mq-t", { skewX: -8, scrollTrigger: { trigger: ".mq", scrub: 1, start: "top bottom", end: "bottom top" } });

      /* headings: masked word reveal */
      gsap.utils.toArray(".h2").forEach((h) =>
        gsap.fromTo(h.querySelectorAll(".c"), { yPercent: 120, rotate: 6 },
          { yPercent: 0, rotate: 0, duration: 1.3, stagger: 0.12, ease: "power4.out", scrollTrigger: { trigger: h, start: "top 88%" } }));
      gsap.utils.toArray(".lbl").forEach((l) =>
        gsap.from(l, { opacity: 0, y: 20, duration: 1, scrollTrigger: { trigger: l, start: "top 92%" } }));

      /* story timeline */
      gsap.fromTo(".tl-line", { scaleY: 0 }, { scaleY: 1, ease: "none",
        scrollTrigger: { trigger: ".tl", start: "top 70%", end: "bottom 70%", scrub: true } });
      gsap.utils.toArray(".tl-i").forEach((el, i) =>
        gsap.from(el, { opacity: 0, x: i % 2 ? 120 : -120, filter: "blur(10px)", duration: 1.4, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 82%" } }));

      /* calendar */
      gsap.from(".cal-box", { scale: 0.85, opacity: 0, y: 80, duration: 1.4, ease: "power4.out", scrollTrigger: { trigger: ".cal-box", start: "top 85%" } });
      gsap.from(".cal-g span", { opacity: 0, scale: 0, duration: 0.5, stagger: { each: 0.02, from: "start" },
        scrollTrigger: { trigger: ".cal-g", start: "top 85%" } });
      gsap.to(".cal-g .on", { scale: 1.2, repeat: -1, yoyo: true, duration: 0.9, ease: "sine.inOut" });

      /* countdown / venue */
      gsap.from(".unit", { opacity: 0, scale: 0, rotate: -180, duration: 1.1, stagger: 0.15, ease: "back.out(1.8)",
        scrollTrigger: { trigger: ".timer", start: "top 88%" } });
      gsap.from(".vc", { opacity: 0, y: 100, rotate: (i) => (i - 1) * 6, duration: 1.2, stagger: 0.2, ease: "power4.out",
        scrollTrigger: { trigger: ".vgrid", start: "top 85%" } });
      gsap.from(".venue .btn", { opacity: 0, y: 30, stagger: 0.2, scrollTrigger: { trigger: ".venue .actions", start: "top 95%" } });
      /* animated SVG: pinned + scrubbed */
      root.current.querySelectorAll(".dp").forEach((p) => {
        const L = p.getTotalLength();
        gsap.set(p, { strokeDasharray: L, strokeDashoffset: L });
      });
      const pops = gsap.utils.toArray(".love .pop");
      gsap.set(pops, { opacity: 0 });
      gsap.set(".lt", { opacity: 0 });
      const lt = gsap.timeline({ scrollTrigger: { trigger: ".love", start: "top top", end: "+=2600", pin: true, scrub: 1, anticipatePin: 1 } });
      lt.to(".dp", { strokeDashoffset: 0, duration: 3, stagger: 0.5, ease: "none" })
        .to(".hf", { opacity: 0.55, duration: 1 })
        .fromTo(".rg1", { x: -280, opacity: 0 }, { x: 0, opacity: 1, duration: 2, ease: "power2.out" }, "rings")
        .fromTo(".rg2", { x: 280, opacity: 0 }, { x: 0, opacity: 1, duration: 2, ease: "power2.out" }, "rings");
      pops.forEach((el) =>
        lt.fromTo(el, { scale: 0, rotate: -140, opacity: 0, svgOrigin: `${el.dataset.cx} ${el.dataset.cy}` },
          { scale: 1, rotate: 0, opacity: 1, duration: 0.9, ease: "back.out(1.7)" }, ">-0.6"));
      lt.fromTo(".fh", { y: 0 }, { y: -320, duration: 2.5, stagger: 0.25, ease: "none" }, "hearts")
        .to(".fh", { keyframes: [{ opacity: 1, duration: 0.5 }, { opacity: 0, duration: 2 }], stagger: 0.25 }, "hearts")
        .fromTo(".lt", { opacity: 0, y: 60, filter: "blur(12px)" }, { opacity: 1, y: 0, filter: "blur(0px)", duration: 1.5 }, ">-1.2")
        .to({}, { duration: 1 });
      gsap.to(".beat", { scale: 1.025, svgOrigin: "300 300", repeat: -1, yoyo: true, duration: 0.8, ease: "sine.inOut" });
      gsap.to(".st", { opacity: 0.15, repeat: -1, yoyo: true, duration: "random(.8,1.8)", stagger: { each: 0.2, from: "random" } });

      gsap.from("footer.ft p", { opacity: 0, y: 60, filter: "blur(12px)", stagger: 0.2, duration: 1.4, scrollTrigger: { trigger: "footer.ft", start: "top 85%" } });
    }, root);
    return () => ctx.revert();
  }, []);

  const sparks = (x, y, n = 26) => {
    for (let i = 0; i < n; i++) {
      const s = document.createElement("div");
      s.className = "spark";
      s.style.left = x + "px";
      s.style.top = y + "px";
      s.style.background = ["#C8A464", "#F4C7C3", "#E9D3A1", "#fff"][i % 4];
      document.body.appendChild(s);
      gsap.to(s, { x: gsap.utils.random(-180, 180), y: gsap.utils.random(-180, 120), scale: 0, opacity: 0,
        duration: gsap.utils.random(0.8, 1.6), ease: "power2.out", onComplete: () => s.remove() });
    }
  };

  const petalsBurst = (x, y) => {
    const cs = ["#F4C7C3", "#F9DCD8", "#E99AA0", "#E9D3A1", "#fff"];
    for (let i = 0; i < 46; i++) {
      const p = document.createElement("div");
      p.className = "bp";
      p.style.cssText += `left:${x}px;top:${y}px;background:${cs[i % 5]}`;
      document.body.appendChild(p);
      gsap.timeline({ onComplete: () => p.remove() })
        .to(p, { x: gsap.utils.random(-280, 280), y: gsap.utils.random(-240, -40), rotation: gsap.utils.random(-360, 360),
          duration: gsap.utils.random(0.7, 1.1), ease: "power2.out" })
        .to(p, { y: "+=" + window.innerHeight, x: "+=" + gsap.utils.random(-90, 90), rotation: "+=360", opacity: 0,
          duration: gsap.utils.random(2, 3), ease: "power1.in" });
    }
  };

  const openEnvelope = () => {
    if (opened) return;
    setOpened(true);
    const r = q(".seal")[0].getBoundingClientRect();
    gsap.killTweensOf([".env", ".seal", ".fl"]);
    gsap.timeline()
      .to(".open-btn", { opacity: 0, y: 20, duration: 0.4 })
      .to(".seal", { scale: 1.5, duration: 0.25 }, 0)
      .add(() => { const x = r.left + r.width / 2, y = r.top + r.height / 2; sparks(x, y, 44); petalsBurst(x, y); }, 0.2)
      .to(".seal", { scale: 0, rotate: 200, opacity: 0, duration: 0.5, ease: "back.in(2)" }, 0.25)
      .to(".e-flap", { rotateX: 180, duration: 1.1, ease: "power3.inOut" }, 0.7)
      .set(".e-flap", { zIndex: 1 }, 1.25)
      .to(".e-card", { y: "-62%", duration: 1.1, ease: "power3.out" }, 1.5)
      .to(".e-card", { scale: 1.12, duration: 0.8, ease: "sine.inOut" }, 2.2)
      .to(".env", { y: "120vh", rotate: 8, duration: 1.1, ease: "power3.in" }, 3.1)
      .to(".fl", { scale: 1.35, opacity: 0, duration: 1.1, stagger: 0.1, ease: "power2.in" }, 2.6)
      .to(".halo", { scale: 1.6, opacity: 0, duration: 1.2 }, 2.8)
      .to(".intro", { opacity: 0, duration: 0.8 }, 3.5)
      .add(() => {
        setGone(true);
        document.body.style.overflow = "";
        heroTl.current.play();
        ScrollTrigger.refresh();
      }, 4.3);
  };

  const burst = (e) => sparks(e.clientX, e.clientY);

  /* calendar data */
  const first = new Date(2026, 11, 1).getDay();
  const cells = [...Array(first).fill(null), ...Array.from({ length: 31 }, (_, i) => i + 1)];
  const mq = `${INFO.groom} & ${INFO.bride}   ✦   18 December 2026   ✦   `.repeat(2);

  return (
    <div className="inv" ref={root}>
      <style>{css}</style>
      <div className="bar" />

      {!gone && (
        <div className="intro">
          <div className="halo" />
          <div className="halo h2r" />
          {Array.from({ length: 18 }, (_, i) => (
            <i className="tw" key={i} style={{ left: `${(i * 37 + 11) % 96}%`, top: `${(i * 53 + 7) % 94}%`, transform: `scale(${0.6 + (i % 4) * 0.25})` }} />
          ))}
          <div className="fl a"><Bouquet uid="a" /></div>
          <div className="fl b"><Bouquet flip uid="b" /></div>
          <div className="fl c"><Bouquet mini uid="c" /></div>
          <div className="fl d"><Bouquet mini flip uid="d" /></div>
          <p className="lbl" style={{ position: "relative", zIndex: 2, marginBottom: -20 }}>A special invitation</p>
          <div className="env">
            <div className="e-back" />
            <div className="e-card">
              <span className="lbl" style={{ fontSize: 11 }}>You are invited</span>
              <span className="d gold" style={{ fontStyle: "italic", fontSize: "clamp(28px,7vw,46px)" }}>{INFO.groom} & {INFO.bride}</span>
            </div>
            <div className="e-front" />
            <div className="e-flap" />
            <div className="seal d">A&S</div>
          </div>
          <button className="btn open-btn" onClick={openEnvelope}>Open Invitation</button>
        </div>
      )}

      {/* HERO */}
      <section className="hero">
        <div className="glow" style={{ width: 420, height: 420, background: "#F7D5D0", top: "4%", right: "-10%" }} />
        <div className="glow" style={{ width: 360, height: 360, background: "#F3E4BE", bottom: "6%", left: "-10%" }} />
        <div className="hero-inner" style={{ position: "relative", zIndex: 2 }}>
          <svg className="rings" viewBox="0 0 150 90">
            <path d="M75 15 L82 8 L75 2 L68 8 Z" />
            <circle cx="55" cy="55" r="28" />
            <circle cx="95" cy="55" r="28" />
          </svg>
          <p className="lbl fx" style={{ marginTop: 22 }}>Together with their families</p>
          <h1 className="names">
            <span className="fx gold">{INFO.groom}</span>
            <span className="fx amp gold">&</span>
            <span className="fx gold">{INFO.bride}</span>
          </h1>
          <p className="sub fx">invite you to celebrate their engagement on {INFO.dateText}</p>
          <div className="scroll" style={{ margin: "46px auto 0" }} />
        </div>
      </section>

      <div className="mq"><div className="mq-t"><span>{mq}</span><span>{mq}</span></div></div>

      {/* STORY */}
      <section className="story">
        <p className="lbl">Our story</p>
        <Chars text="Two hearts, one beginning" />
        <div className="tl">
          <div className="tl-line" />
          {INFO.story.map(([h, p]) => (
            <div className="tl-i" key={h}><h3>{h}</h3><p>{p}</p></div>
          ))}
        </div>
      </section>

      {/* CALENDAR */}
      <section className="cal">
        <p className="lbl">Save the date</p>
        <Chars text="December 2026" />
        <div className="cal-box">
          <div className="cal-g">
            {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => <i key={i}>{d}</i>)}
            {cells.map((c, i) => <span key={i} className={c === 18 ? "on" : ""}>{c}</span>)}
          </div>
          <p className="d" style={{ fontStyle: "italic", fontSize: 28, marginTop: 30 }}>{INFO.dateText}, {INFO.timeText}</p>
        </div>
      </section>

      {/* COUNTDOWN */}
      <section className="count">
        <p className="lbl">Until we celebrate</p>
        <Chars text="The countdown begins" />
        <div className="timer">
          {[["d", "Days"], ["h", "Hours"], ["m", "Minutes"], ["s", "Seconds"]].map(([k, l]) => (
            <div className="unit" key={k}><b>{String(t[k]).padStart(2, "0")}</b><i>{l}</i></div>
          ))}
        </div>
      </section>

      {/* VENUE */}
      <section className="venue">
        <p className="lbl">Where & what to wear</p>
        <Chars text="Find us here" />
        <div className="vgrid">
          <div className="vc"><h3>Hall</h3><p>{INFO.venue}</p></div>
          <div className="vc"><h3>Dress code</h3><p>{INFO.dress}</p></div>
        </div>
        <div className="actions">
          <a className="btn" href={INFO.mapUrl} target="_blank" rel="noreferrer" onClick={burst}>Open in Maps</a>
        </div>
      </section>

      {/* LOVE (animated SVG) */}
      <section className="love">
        <p className="lbl">Forever starts here</p>
        <svg className="lsvg" viewBox="0 0 600 600">
          {[[70, 90], [530, 70], [40, 330], [560, 360], [120, 560], [490, 540], [300, 40]].map(([x, y], i) => (
            <path className="st" key={i} d={star(x, y)} fill="#C8A464" />
          ))}
          <g className="beat">
            <path className="hf" d={HEART} fill="#F7D5D0" opacity="0" />
            <path className="dp" d={HEART} fill="none" stroke="#C8A464" strokeWidth="3" strokeLinejoin="round" />
            <path className="dp" d={HEART} fill="none" stroke="#E9D3A1" strokeWidth="1.5"
              transform="translate(300 300) scale(.88) translate(-300 -300)" />
          </g>
          <path className="dp" d="M300 520C200 565 90 525 55 430" fill="none" stroke="#9DB59B" strokeWidth="3" strokeLinecap="round" />
          <path className="dp" d="M300 520C400 565 510 525 545 430" fill="none" stroke="#9DB59B" strokeWidth="3" strokeLinecap="round" />
          {[[215, 548, 200], [140, 528, 215], [85, 480, 235], [385, 548, -20], [460, 528, -35], [515, 480, -55]].map(([x, y, r], i) => (
            <Pop key={i} cx={x} cy={y}><Leaf x={x} y={y} r={r} s={0.55} /></Pop>
          ))}
          <g className="rg1"><circle cx="255" cy="300" r="62" fill="none" stroke="#C8A464" strokeWidth="8" />
            <circle cx="255" cy="300" r="62" fill="none" stroke="#F6E7C4" strokeWidth="2" /></g>
          <g className="rg2"><circle cx="345" cy="300" r="62" fill="none" stroke="#C8A464" strokeWidth="8" />
            <circle cx="345" cy="300" r="62" fill="none" stroke="#F6E7C4" strokeWidth="2" />
            <Pop cx={345} cy={226}><path d="M345 206L359 226L345 246L331 226Z" fill="#fff" stroke="#C8A464" strokeWidth="2" /></Pop></g>
          <Pop cx={300} cy={100}><Rose x={300} y={100} s={0.85} p="pink" /></Pop>
          <Pop cx={140} cy={118}><Rose x={140} y={118} s={0.65} p="blush" /></Pop>
          <Pop cx={460} cy={118}><Rose x={460} y={118} s={0.65} p="champ" /></Pop>
          <Pop cx={300} cy={540}><Rose x={300} y={540} s={0.6} p="pink" /></Pop>
          {[160, 215, 270, 330, 385, 440, 245].map((x, i) => (
            <g className="fh" key={i} opacity="0"><path d={MH} transform={`translate(${x} ${470 - (i % 3) * 20}) scale(${0.7 + (i % 3) * 0.25})`} fill="#E99AA0" /></g>
          ))}
        </svg>
        <p className="lt d gold" style={{ fontStyle: "italic", fontSize: "clamp(40px,8vw,96px)", lineHeight: 1.15 }}>
          {INFO.groom} & {INFO.bride}
        </p>
      </section>

      <footer className="ft">
        <p>{INFO.groom} & {INFO.bride}</p>
        <p className="lbl" style={{ color: "var(--gold2)", marginTop: 20 }}>#{INFO.groom}And{INFO.bride} · 18.12.2026</p>
      </footer>
    </div>
  );
}
