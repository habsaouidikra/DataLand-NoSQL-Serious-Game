import React, { useState } from "react";
import heroImage from "./assets/dataland-landing-hero.png";

export default function LandingPage({ onWatchIntro }) {
  const [heroName, setHeroName] = useState(
    localStorage.getItem("dataquest-player-name") || "Nova"
  );

  function startIntro() {
    const finalName = heroName.trim() || "Nova";
    localStorage.setItem("dataquest-player-name", finalName);

    if (typeof onWatchIntro === "function") {
      onWatchIntro(finalName);
    }
  }

  const styles = {
    page: {
      position: "fixed",
      inset: 0,
      width: "100vw",
      height: "100vh",
      overflow: "hidden",
      backgroundImage: `url(${heroImage})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
      display: "grid",
      placeItems: "center",
      isolation: "isolate",
      zIndex: 99999,
      fontFamily:
        'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    },
    shade: {
      position: "absolute",
      inset: 0,
      zIndex: -1,
      background:
        "radial-gradient(circle at 52% 42%, rgba(134, 217, 255, 0.18), transparent 34%), linear-gradient(90deg, rgba(8, 23, 64, 0.55), rgba(7, 20, 58, 0.14) 45%, rgba(7, 19, 61, 0.46))",
    },
    card: {
      width: "min(640px, calc(100vw - 36px))",
      padding: "28px",
      borderRadius: "30px",
      color: "#eef8ff",
      background: "rgba(14, 28, 73, 0.34)",
      border: "1px solid rgba(139, 229, 255, 0.42)",
      boxShadow:
        "0 24px 70px rgba(13, 34, 92, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.18)",
      backdropFilter: "blur(18px)",
    },
    kicker: {
      margin: "0 0 10px",
      color: "#8ce8ff",
      fontSize: "0.82rem",
      fontWeight: 900,
      letterSpacing: "0.28em",
      textTransform: "uppercase",
    },
    title: {
      margin: 0,
      color: "#dff6ff",
      fontFamily: 'Orbitron, Audiowide, "Trebuchet MS", system-ui, sans-serif',
      fontSize: "clamp(3rem, 8vw, 5.8rem)",
      fontWeight: 950,
      lineHeight: 0.95,
      letterSpacing: "0.05em",
      textTransform: "uppercase",
      textShadow:
        "0 0 10px rgba(140, 233, 255, 0.95), 0 0 28px rgba(120, 170, 255, 0.78), 0 0 44px rgba(89, 102, 255, 0.58)",
    },
    text: {
      margin: "18px 0 0",
      maxWidth: "560px",
      color: "rgba(238, 248, 255, 0.94)",
      fontSize: "1.08rem",
      fontWeight: 700,
      lineHeight: 1.45,
    },
    actions: {
      display: "flex",
      flexWrap: "wrap",
      gap: "14px",
      alignItems: "end",
      marginTop: "24px",
    },
    label: {
      display: "flex",
      flexDirection: "column",
      gap: "8px",
      minWidth: "210px",
      color: "#eaf7ff",
      fontWeight: 850,
    },
    input: {
      borderRadius: "16px",
      border: "1px solid rgba(134, 227, 255, 0.35)",
      background: "rgba(255, 255, 255, 0.94)",
      padding: "12px 16px",
      color: "#11356f",
      font: "inherit",
      fontWeight: 800,
      outline: "none",
      boxShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.8)",
    },
    button: {
      position: "relative",
      border: 0,
      cursor: "pointer",
      padding: "14px 24px",
      borderRadius: "18px",
      background: "linear-gradient(135deg, #8ef6ff 0%, #78d5ff 34%, #6ca6ff 100%)",
      color: "#0f346e",
      font: "inherit",
      fontWeight: 950,
      textTransform: "uppercase",
      letterSpacing: "0.08em",
      boxShadow:
        "0 0 0 1px rgba(255, 255, 255, 0.7) inset, 0 12px 26px rgba(70, 160, 255, 0.28), 0 0 24px rgba(130, 229, 255, 0.46)",
    },
  };

  return (
    <main style={styles.page}>
      <div style={styles.shade} />

      <section style={styles.card}>
        <p style={styles.kicker}>Magical NoSQL Adventure</p>

        <h1 style={styles.title}>DATALAND</h1>

        <p style={styles.text}>
          A glowing kingdom of data towns is under attack. Follow Nova, defeat the bug,
          and restore the energy flow between Key-Value, Document, Wide-Column, and Graph.
        </p>

        <div style={styles.actions}>
          <label style={styles.label}>
            <span>Hero Name</span>
            <input
              style={styles.input}
              value={heroName}
              onChange={(event) => setHeroName(event.target.value)}
              placeholder="Nova"
            />
          </label>

          <button style={styles.button} type="button" onClick={startIntro}>
            Watch Intro
          </button>
        </div>
      </section>
    </main>
  );
}
