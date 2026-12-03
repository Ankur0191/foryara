"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";

type Heart = { id: number; x: number; y: number; dx: number; dy: number; rotate: number; size: number; delay: number };
const pages = [
  { tag: "البداية", title: <>يا يارا…<br/><em>هذي لك من قلبي</em></>, body: <>قبل لا تبدين، أبيك تعرفين إنّي مبسوط مرّة إن طرقنا تقاطعت، وإنّي عرفتك من بين هالعالم كلّه.</>, note: "رسالة صغيرة، بس شعورها كبير" },
  { tag: "صدفة حلوة", title: <>من بين هالناس كلّهم،<br/><em>جمعتنا الصدفة</em></>, body: <>تدرين وش أحلى شيء؟ إن الدنيا مليانة وجيه وحكايات، ومع ذلك صار بيننا هاللقاء. ما أدري وش يسمّونه، بس أنا أسميه شيء أحمد ربّي عليه.</>, note: "يا زين هالصدفة ويا زينك" },
  { tag: "أشياء بسيطة", title: <>وجودك يخلّي<br/><em>اليوم ألطف</em></>, body: <>رسالة منك، سوالفنا، ضحكتك، وحتى التفاصيل الصغيرة اللي تحكينها… أشياء بسيطة، بس تترك بقلبي شعور حلو وتخلّيني أبتسم من غير ما أحس.</>, note: "بعض الناس حضورهم لحاله هدية" },
  { tag: "أشياء أحبّها", title: <>ثلاثة أشياء<br/><em>تخلّيني أبتسم</em></>, body: <>مو لازم يكون فيه سبب كبير عشان أكون مبسوط. أحيانًا يكفيني إنّي أسمع منك، أو أعرف إن يومك كان زين.</>, note: "اضغطي على القلوب الصغيرة" },
  { tag: "من قلبي", title: <>أبي أقول لك<br/><em>شيء بصدق</em></>, body: <>أنا ممتن إنك دخلتي حياتي. أحب سوالفنا، وأقدّر إنك تشاركينني من عالمك وتفاصيلك. ما أبي الكلام يكون أكبر من إحساسه؛ بس فعلًا، معرفتك أسعدتني، وأنا فرحان إنّي قابلتك.</>, note: "شكرًا لأنك يارا، مثل ما أنتِ" },
  { tag: "آخر الرسالة", title: <>يا حظ هالدنيا<br/><em>يوم جمعتني فيك</em></>, body: <>ما أدري وش تخبّي الأيام الجاية، بس أعرف إن هاللحظة تستاهل تنحفظ. وإذا ابتسمتي وأنتِ تقرين هالكلام، فهذا لحاله يسوى عندي كثير.</>, note: "اضغطي القلب وخلي الرسالة تكمل" },
];

const reasons = [
  { icon: "☾", title: "وجودك", text: "حتى لو بيننا مسافة، لك طريقة تخلّين اليوم أهدى وأحلى." },
  { icon: "✧", title: "سوالفنا", text: "أحب كيف السوالف العادية تصير لحظات ما ودي تخلص." },
  { icon: "♡", title: "عالمك", text: "تفاصيلك وأفكارك والأشياء اللي تخلّيك أنتِ… كلها غالية عندي." },
];

export default function Home() {
  const [opened, setOpened] = useState(false);
  const [page, setPage] = useState(0);
  const [reason, setReason] = useState<number | null>(null);
  const [finalOpen, setFinalOpen] = useState(false);
  const [musicState, setMusicState] = useState<"off" | "on" | "unavailable">("off");
  const [hearts, setHearts] = useState<Heart[]>([]);
  const musicRef = useRef<HTMLAudioElement>(null);
  const idRef = useRef(0);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest("[data-no-heart-burst]")) return;
      const burst = Array.from({ length: 6 }, () => {
        const angle = Math.random() * Math.PI * 2;
        const distance = 30 + Math.random() * 65;
        return {
          id: ++idRef.current, x: event.clientX, y: event.clientY,
          dx: Math.cos(angle) * distance, dy: Math.sin(angle) * distance - 20,
          rotate: Math.random() * 60 - 30, size: 12 + Math.random() * 12, delay: Math.random() * 80,
        };
      });
      setHearts((current) => [...current.slice(-45), ...burst]);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  function next() {
    setPage((current) => Math.min(pages.length - 1, current + 1));
    setReason(null);
    setFinalOpen(false);
  }
  function previous() {
    setPage((current) => Math.max(0, current - 1));
    setReason(null);
    setFinalOpen(false);
  }
  async function toggleMusic() {
    const audio = musicRef.current;
    if (!audio) return;
    if (musicState === "on") { audio.pause(); setMusicState("off"); return; }
    try { await audio.play(); setMusicState("on"); }
    catch { setMusicState("unavailable"); }
  }

  return (
    <main className="letterExperience" dir="rtl" lang="ar">
      <div className="ambient" aria-hidden="true"><div className="orb orbOne"/><div className="orb orbTwo"/>
        {Array.from({length:7},(_,i)=><span className="ambientHeart" key={i} style={{left:`${8+i*13}%`,top:`${12+(i%3)*29}%`,animationDelay:`${-i*3}s`}}>♡</span>)}
      </div>
      <div className="clickHeartLayer" aria-hidden="true">
        {hearts.map((h)=><span key={h.id} className="clickHeart" onAnimationEnd={()=>setHearts(v=>v.filter(x=>x.id!==h.id))}
          style={{left:h.x,top:h.y,"--heart-dx":`${h.dx}px`,"--heart-dy":`${h.dy}px`,"--heart-rotate":`${h.rotate}deg`,"--heart-delay":`${h.delay}ms`,fontSize:h.size} as CSSProperties}>♥</span>)}
      </div>
      <header className="letterTopbar">
        <span className="brandArabic">إلى يارا، بكل حبّ ♡</span>
        <button className="sound" onClick={toggleMusic} type="button"><span className="dot"/>{musicState==="on"?"الموسيقى شغّالة":musicState==="unavailable"?"أضيفي ملف الموسيقى":"شغّلي الموسيقى"}</button>
      </header>
      <audio ref={musicRef} loop preload="none"><source src="/arabic-oud.mp3" type="audio/mpeg"/></audio>

      {!opened ? (
        <section className="envelopeScreen">
          <div className="envelopeIntro">
            <div className="tinyKicker">رسالة ما تشبه أي رسالة</div>
            <h1>فيه كلام<br/><em>ودي يوصل لقلبك</em></h1>
            <p>لك أنتِ يا يارا…</p>
            <button className="envelopeButton" type="button" onClick={()=>setOpened(true)} aria-label="افتحي الرسالة">
              <span className="envelopeBack"/><span className="letterPeek">إلى يارا ♡</span>
              <span className="envelopeFlap"/><span className="waxSeal">♥</span>
            </button>
            <div className="openPrompt">اضغطي على الختم وافتحي رسالتك</div>
          </div>
        </section>
      ) : (
        <section className="bookScreen" aria-live="polite">
          <div className="bookFrame">
            <div className="bookMeta"><span>رسالة إلى يارا</span><span>{String(page+1).padStart(2,"0")} / {String(pages.length).padStart(2,"0")}</span></div>
            <div className="progressTrack"><span style={{width:`${((page+1)/pages.length)*100}%`}}/></div>
            <div className="pageStage" key={page}>
              <div className="pageOrnament">❦</div>
              <div className="pageTag">{pages[page].tag}</div>
              <h2>{pages[page].title}</h2>
              <p className="pageBody">{pages[page].body}</p>
              {page===3 && (
                <div className="reasonNest">
                  {reasons.map((item,i)=><button type="button" className={`reasonTile ${reason===i?"selected":""}`} key={item.title} onClick={()=>setReason(reason===i?null:i)}>
                    <span>{item.icon}</span><strong>{item.title}</strong><small>{reason===i?item.text:"اضغطي واكتشفي"}</small>
                  </button>)}
                </div>
              )}
              {page===5 && <button className={`finalHeart ${finalOpen?"opened":""}`} onClick={()=>setFinalOpen(v=>!v)} type="button">{finalOpen?"♥":"♡"}</button>}
              {page===5 && finalOpen && <p className="finalWhisper">شكرًا إنك قابلتيني يا يارا… والله إنّي مرّة سعيد بهالشي. ♥</p>}
              <div className="pageNote">{pages[page].note}</div>
            </div>
            <nav className="pageControls" aria-label="التنقل بين صفحات الرسالة">
              <button type="button" onClick={previous} disabled={page===0}>السابق</button>
              <div className="pageDots">{pages.map((_,i)=><button key={i} type="button" aria-label={`الصفحة ${i+1}`} className={i===page?"active":""} onClick={()=>{setPage(i);setReason(null);setFinalOpen(false);}}/>)}</div>
              {page<pages.length-1 ? <button type="button" className="nextPage" onClick={next}>اللي بعدها <span>←</span></button> : <button type="button" className="nextPage" onClick={()=>{setOpened(false);setPage(0);}}>اقرئيها من جديد ↻</button>}
            </nav>
            <div className="swipeHint">تقدرين تتنقّلين بين الصفحات من الأزرار</div>
          </div>
        </section>
      )}
      <footer className="arabicFooter">انكتبت لك بمحبة… يا يارا ♡</footer>
    </main>
  );
}
