import React, { useEffect, useState } from "react";
import './Friendship.css'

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
      const t = setTimeout(() => setVisibleCount((c) => c + 1), 3000);
      return () => clearTimeout(t);
    }
  }, [visibleCount]);

  return (
    <div className="page">
      <section className="section full">
        <h1 className="title">Hello Fay, I made this for you.</h1>
        <p className="subtitle">Just something simple.</p>
      </section>

      <section className="section">
        <img src="/image1.png" alt="memory" className="image" />
        <p className="caption">Can't stop looking at this.</p>
      </section>

      <section className="section message">
        {lines.slice(0, visibleCount).map((text, idx) => (
          <p key={idx} className="line typewriter">
            {text}
          </p>
        ))}
      </section>

      <section className="section">
        <img src="/image2.jpeg" alt="memory" className="image" />
        <p className="caption">What a smile.</p>
      </section>

      <section className="section">
        <p className="music-title">This felt right here</p>
        <audio controls autoPlay loop className="audio">
          <source src="/song.mp3" type="audio/mpeg" />
        </audio>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>@special dedication for you.</p>
        <span>— Abisai</span>
      </footer>
    </div>
  );
}
