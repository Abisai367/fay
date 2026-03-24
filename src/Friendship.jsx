import React, { useEffect, useState } from "react";
import image1 from "./assets/image1.png";
import image2 from "./assets/image2.jpeg";
import song from "./assets/song.mp3";
import "./Friendship.css";

const lines = [
  "I wasn’t always good at saying things when they mattered,",
  "but I’ve always noticed the kind of person you are.",
  "",
  "There are moments we shared that stayed longer than I expected,",
  "not because they were big, but because they were real.",
  "",
  "Your presence had a way of making ordinary days feel lighter,",
  "and that’s something I never took for granted.",
  "",
  "I don’t need to turn this into something complicated,",
  "I just wanted you to know you mattered more than I ever said."
];

export default function Friendship() {
  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    if (visibleCount < lines.length) {
      const timer = setTimeout(() => {
        setVisibleCount((prev) => prev + 1);
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [visibleCount]);

  return (
    <div className="page">
      
      {/* Intro */}
      <section className="section full">
        <h1 className="title">Hello Fay, I made this for you.</h1>
        <p className="subtitle">Just something simple.</p>
      </section>

      {/* First Image */}
      <section className="section">
        <img src={image1} alt="memory 1" className="image" />
        <p className="caption">Can't stop looking at this.</p>
      </section>

      {/* Message */}
      <section className="section message">
        {lines.slice(0, visibleCount).map((text, idx) => (
          <p key={idx} className="line typewriter">
            {text || "\u00A0"}
          </p>
        ))}
      </section>

      {/* Second Image */}
      <section className="section">
        <img src={image2} alt="memory 2" className="image" />
        <p className="caption">What a smile.</p>
      </section>

      {/* Audio */}
      <section className="section">
        <p className="music-title">This felt right here</p>
        <audio controls autoPlay loop className="audio">
          <source src={song} type="audio/mpeg" />
          Your browser does not support the audio element.
        </audio>
      </section>

      <footer className="footer">
        <p>@special dedication for you.</p>
        <span>— Abisai</span>
      </footer>

    </div>
  );
}