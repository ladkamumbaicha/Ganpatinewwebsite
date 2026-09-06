import React, {useEffect, useRef, useState} from "react";
import "./styles.css";

const C = {
  name: "Your Family / Mandal Name",
  marathi: "आपले कुटुंब / मंडळ",
  date: "14 September 2026",
  time: "10:00 AM onwards",
  venue: "Your Ganpati Venue",
  address: "Mira Road, Maharashtra",
  maps: "https://www.google.com/maps/search/?api=1&query=Mira+Road+Maharashtra",
  whatsapp: "919082504631",
  start: "2026-09-14T10:00:00+05:30",
  intro: "With the blessings of Lord Ganesha, we invite you and your family to celebrate the joy, devotion and togetherness of Ganeshotsav with us.",
  introMr: "श्री गणरायाच्या मंगलमय आगमनानिमित्त आपण सहकुटुंब बाप्पाच्या दर्शनासाठी उपस्थित राहावे, ही नम्र विनंती."
};

export default function App(){
  const audio=useRef(null);
  const [entered,setEntered]=useState(false);
  const [playing,setPlaying]=useState(false);
  const [time,setTime]=useState(Date.now());
  const [toast,setToast]=useState("");

  useEffect(()=>{const id=setInterval(()=>setTime(Date.now()),1000);return()=>clearInterval(id)},[]);
  useEffect(()=>{
    const obs=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add("visible")}),{threshold:.12});
    document.querySelectorAll(".reveal").forEach(x=>obs.observe(x));
    return()=>obs.disconnect()
  },[entered]);

  const ms=Math.max(0,new Date(C.start).getTime()-time);
  const d=Math.floor(ms/86400000),h=Math.floor(ms%86400000/3600000),m=Math.floor(ms%3600000/60000),s=Math.floor(ms%60000/1000);
  const pad=n=>String(n).padStart(2,"0");
  const notify=x=>{setToast(x);setTimeout(()=>setToast(""),2200)};
  const enter=async()=>{setEntered(true);setTimeout(async()=>{try{await audio.current?.play();setPlaying(true)}catch{}},450)};
  const music=async()=>{if(!audio.current)return;if(audio.current.paused){try{await audio.current.play();setPlaying(true)}catch{}}else{audio.current.pause();setPlaying(false)}};
  const share=async()=>{
    try{if(navigator.share)await navigator.share({title:`${C.name} • Ganpati Invitation`,text:`🙏 You are invited for Ganpati Darshan at ${C.name}`,url:location.href});else{await navigator.clipboard.writeText(location.href);notify("Invitation link copied")}}catch{}
  };
  const shareMap=async()=>{
    try{if(navigator.share)await navigator.share({title:"Ganpati Location",text:`📍 ${C.venue}\n${C.address}`,url:C.maps});else{await navigator.clipboard.writeText(C.maps);notify("Maps link copied")}}catch{}
  };
  const wa=`https://wa.me/${C.whatsapp}?text=${encodeURIComponent(`🙏 Namaste! Thank you for inviting me to ${C.name} Ganpati Darshan. Ganpati Bappa Morya!`)}`;

  return <div className="app">
    <audio ref={audio} src="/ganpati-song.mp3" loop preload="auto"/>

    {!entered && <div className="entry">
      <div className="entry-pattern"/>
      <div className="entry-ring r1"/><div className="entry-ring r2"/>
      <div className="entry-content">
        <div className="ganesh-symbol">ॐ</div>
        <div className="mr">॥ श्री गणेशाय नमः ॥</div>
        <div className="tiny">A DIGITAL INVITATION</div>
        <h1>The<br/><i>Ganpati</i><br/>Invitation</h1>
        <div className="gold-rule"><b>✦</b></div>
        <p>One beautiful invitation.<br/>For every celebration of Bappa.</p>
        <button onClick={enter} className="enter">ENTER THE CELEBRATION <span>↗</span></button>
        <small>Tap to enter with music</small>
      </div>
    </div>}

    <button className={`sound ${entered?"show":""}`} onClick={music}>
      <span className={playing?"equalizer on":"equalizer"}><i/><i/><i/><i/></span>{playing?"Sound On":"Sound Off"}
    </button>

    <div className={entered?"site entered":"site"}>
      <header className="nav">
        <div className="brand"><span>ॐ</span><b>GANPATI</b><em>INVITATION</em></div>
        <div className="navlinks"><a href="#story">Invitation</a><a href="#details">Details</a><a href="#location">Location</a></div>
        <button onClick={share}>Share ↗</button>
      </header>

      <section className="hero2">
        <div className="hero-number">01</div>
        <div className="hero-copy reveal">
          <div className="overline">॥ श्री गणेशाय नमः ॥</div>
          <div className="marathi-name">{C.marathi}</div>
          <h2>Where<br/><i>devotion</i><br/>becomes a celebration.</h2>
          <p>{C.date} &nbsp;•&nbsp; {C.time}</p>
        </div>
        <div className="hero-art">
          <div className="sun-disc"/>
          <div className="arch"/>
          <div className="arch-line"/>
          <div className="hero-om">ॐ</div>
          <div className="vertical">GANPATI BAPPA MORYA</div>
        </div>
        <a className="hero-scroll" href="#story">SCROLL <span>↓</span></a>
      </section>

      <section id="story" className="story section">
        <div className="side-label">THE INVITATION</div>
        <div className="story-grid">
          <div className="big-word reveal">MORYA</div>
          <div className="story-copy reveal">
            <div className="section-no">02 <span>INVITATION</span></div>
            <h3>You are<br/><i>invited.</i></h3>
            <p>{C.intro}</p>
            <p className="mrtext">{C.introMr}</p>
            <div className="signature"><small>WITH LOVE & BLESSINGS</small><strong>{C.name}</strong></div>
          </div>
        </div>
      </section>

      <section className="quote">
        <div className="quote-symbol">“</div>
        <p className="reveal">A home filled with devotion,<br/>a heart filled with Bappa.</p>
        <span>GANPATI BAPPA MORYA</span>
      </section>

      <section id="details" className="details section">
        <div className="section-no reveal">03 <span>THE DETAILS</span></div>
        <div className="details-title reveal"><h3>Mark the<br/><i>moment.</i></h3><p>Save the date and join us for an evening of prayers, aarti, darshan and celebration.</p></div>
        <div className="detail-line">
          <div className="detail reveal"><small>WHEN</small><b>{C.date}</b><span>{C.time}</span></div>
          <div className="detail reveal"><small>WHERE</small><b>{C.venue}</b><span>{C.address}</span></div>
          <div className="detail reveal"><small>AARTI</small><b>Evening Aarti</b><span>7:30 PM onwards</span></div>
        </div>
      </section>

      <section className="countdown-section">
        <div className="count-head reveal"><span>THE WAIT</span><h3>Until Bappa arrives.</h3></div>
        <div className="counter reveal">
          <div><b>{pad(d)}</b><span>DAYS</span></div><i>:</i><div><b>{pad(h)}</b><span>HOURS</span></div><i>:</i><div><b>{pad(m)}</b><span>MINUTES</span></div><i>:</i><div><b>{pad(s)}</b><span>SECONDS</span></div>
        </div>
      </section>

      <section className="ritual section">
        <div className="section-no reveal">04 <span>THE RITUAL</span></div>
        <div className="ritual-grid">
          <div className="ritual-title reveal"><h3>A day<br/><i>with Bappa.</i></h3></div>
          <div className="ritual-list">
            {[["09:00","Morning Aarti","🪔"],["12:30","Maha Prasad","✦"],["19:30","Evening Aarti","🙏"],["20:30","Darshan & Bhajan","♪"]].map((x,i)=><div className="ritual-row reveal" key={i}><span>{x[2]}</span><small>{x[0]}</small><b>{x[1]}</b></div>)}
          </div>
        </div>
      </section>

      <section id="location" className="location2">
        <div className="map-visual">
          <div className="map-top">05 / GOOGLE MAPS</div>
          <div className="roads road1"/><div className="roads road2"/><div className="roads road3"/><div className="roads road4"/>
          <div className="map-dot"><span>ॐ</span></div>
          <div className="map-caption">YOU ARE HERE<br/><b>BAPPA'S DARSHAN</b></div>
        </div>
        <div className="location-copy reveal">
          <div className="section-no">05 <span>FIND BAPPA</span></div>
          <h3>Come<br/><i>home.</i></h3>
          <p><b>{C.venue}</b><br/>{C.address}</p>
          <div className="location-actions"><a href={C.maps} target="_blank" rel="noreferrer" className="enter gold">OPEN GOOGLE MAPS ↗</a><button onClick={shareMap}>SHARE LOCATION</button></div>
        </div>
      </section>

      <section className="final">
        <div className="final-circle"/>
        <div className="final-content reveal">
          <div className="ganesh-symbol">ॐ</div>
          <span>GANPATI BAPPA MORYA</span>
          <h3>Until we meet<br/><i>at Bappa's feet.</i></h3>
          <p>Your presence will make this celebration complete.</p>
          <div className="final-actions"><button className="enter" onClick={share}>SHARE INVITATION ↗</button><a className="wa" href={wa} target="_blank" rel="noreferrer">WHATSAPP RSVP</a></div>
        </div>
      </section>
      <footer><span>ॐ GANPATI INVITATION</span><span>MADE WITH DEVOTION • 2026</span></footer>
    </div>
    {toast&&<div className="toast">{toast}</div>}
  </div>
}
