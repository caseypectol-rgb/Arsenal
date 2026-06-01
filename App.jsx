import { useState } from "react";

const ACCENT = "#E8FF47";
const DARK = "#1A1A1A";
const CARD = "#222222";
const BORDER = "#2E2E2E";
const MUTED = "#666666";
const TEXT = "#F0F0F0";

const styles = {
  app: { minHeight: "100vh", background: DARK, color: TEXT, fontFamily: "'Georgia', 'Times New Roman', serif" },
  header: { borderBottom: `1px solid ${BORDER}`, padding: "28px 32px", display: "flex", alignItems: "baseline", gap: "12px" },
  logo: { fontSize: "22px", fontFamily: "'Georgia', serif", fontWeight: "bold", color: ACCENT, letterSpacing: "0.04em", textTransform: "uppercase" },
  logoSub: { fontSize: "12px", color: MUTED, letterSpacing: "0.12em", textTransform: "uppercase", fontFamily: "'Courier New', monospace" },
  container: { maxWidth: "720px", margin: "0 auto", padding: "48px 24px" },
  hero: { marginBottom: "48px" },
  heroTag: { display: "inline-block", background: ACCENT, color: DARK, fontSize: "10px", fontFamily: "'Courier New', monospace", letterSpacing: "0.15em", textTransform: "uppercase", padding: "4px 10px", marginBottom: "20px", fontWeight: "bold" },
  heroTitle: { fontSize: "clamp(28px, 5vw, 42px)", fontWeight: "bold", lineHeight: "1.15", marginBottom: "14px", fontFamily: "'Georgia', serif" },
  heroAccent: { color: ACCENT },
  heroSub: { fontSize: "15px", color: "#888", lineHeight: "1.6", fontFamily: "'Courier New', monospace", maxWidth: "520px" },
  card: { background: CARD, border: `1px solid ${BORDER}`, padding: "32px", marginBottom: "16px" },
  cardTitle: { fontSize: "11px", letterSpacing: "0.18em", textTransform: "uppercase", color: ACCENT, fontFamily: "'Courier New', monospace", marginBottom: "20px", fontWeight: "bold" },
  fieldGroup: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px" },
  label: { display: "block", fontSize: "11px", letterSpacing: "0.1em", textTransform: "uppercase", color: "#888", fontFamily: "'Courier New', monospace", marginBottom: "8px" },
  input: { width: "100%", background: "#1E1E1E", border: `1px solid ${BORDER}`, color: TEXT, padding: "11px 14px", fontSize: "14px", fontFamily: "'Courier New', monospace", outline: "none", boxSizing: "border-box" },
  select: { width: "100%", background: "#1E1E1E", border: `1px solid ${BORDER}`, color: TEXT, padding: "11px 14px", fontSize: "14px", fontFamily: "'Courier New', monospace", outline: "none", boxSizing: "border-box", appearance: "none", cursor: "pointer" },
  checkGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" },
  checkItem: (checked) => ({ display: "flex", alignItems: "center", gap: "10px", padding: "10px 14px", border: `1px solid ${checked ? ACCENT : BORDER}`, background: checked ? "rgba(232,255,71,0.05)" : "transparent", cursor: "pointer", transition: "all 0.15s" }),
  checkBox: (checked) => ({ width: "14px", height: "14px", border: `1px solid ${checked ? ACCENT : MUTED}`, background: checked ? ACCENT : "transparent", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }),
  checkLabel: { fontSize: "12px", fontFamily: "'Courier New', monospace", letterSpacing: "0.05em" },
  submitBtn: (loading) => ({ width: "100%", background: loading ? MUTED : ACCENT, color: DARK, border: "none", padding: "16px", fontSize: "13px", fontFamily: "'Courier New', monospace", letterSpacing: "0.15em", textTransform: "uppercase", fontWeight: "bold", cursor: loading ? "not-allowed" : "pointer", marginTop: "8px" }),
  resultCard: { background: CARD, border: `1px solid ${ACCENT}`, padding: "32px", marginTop: "32px" },
  resultHeader: { display: "flex", alignItems: "center", gap: "12px", marginBottom: "28px", paddingBottom: "20px", borderBottom: `1px solid ${BORDER}` },
  resultDot: { width: "8px", height: "8px", background: ACCENT, borderRadius: "50%" },
  resultTitle: { fontSize: "12px", letterSpacing: "0.15em", textTransform: "uppercase", color: ACCENT, fontFamily: "'Courier New', monospace", fontWeight: "bold" },
  resultBody: { fontSize: "15px", lineHeight: "1.8", color: "#CCCCCC", fontFamily: "'Georgia', serif", whiteSpace: "pre-wrap" },
  loadingWrap: { display: "flex", alignItems: "center", gap: "14px", padding: "32px", background: CARD, border: `1px solid ${BORDER}`, marginTop: "32px" },
  loadingText: { fontSize: "12px", fontFamily: "'Courier New', monospace", color: "#888", letterSpacing: "0.1em" },
  errorCard: { background: "#1A0A0A", border: "1px solid #440000", padding: "20px 24px", marginTop: "24px", fontSize: "13px", fontFamily: "'Courier New', monospace", color: "#FF6B6B" },
  resetBtn: { background: "transparent", border: `1px solid ${BORDER}`, color: "#888", padding: "10px 20px", fontSize: "11px", fontFamily: "'Courier New', monospace", letterSpacing: "0.1em", textTransform: "uppercase", cursor: "pointer", marginTop: "24px", display: "block" },
  demoNote: { background: "rgba(232,255,71,0.05)", border: `1px solid rgba(232,255,71,0.2)`, padding: "12px 16px", marginBottom: "24px", fontSize: "11px", fontFamily: "'Courier New', monospace", color: "#AAB830", letterSpacing: "0.05em", lineHeight: "1.6" },
};

const PITCHES = ["4-Seam Fastball","2-Seam / Sinker","Cutter","Curveball","Slurve","Slider","Sweeper","Changeup","Splitter","Knuckleball"];
const GOALS = ["Add velocity","Develop new pitch","Improve command","Build offseason strength","Increase spin/movement","Extend career / arm health"];

function Spinner() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="10" stroke="#333" strokeWidth="2" />
      <path d="M12 2a10 10 0 0 1 10 10" stroke={ACCENT} strokeWidth="2" strokeLinecap="round">
        <animateTransform attributeName="transform" type="rotate" from="0 12 12" to="360 12 12" dur="0.8s" repeatCount="indefinite" />
      </path>
    </svg>
  );
}

function generateDemoPlan(form) {
  const velo = parseInt(form.velocity) || 82;
  const slot = form.armSlot;
  const pitches = form.currentPitches;
  const weeks = form.weeksAvailable || "12";

  const hasSinker = pitches.includes("2-Seam / Sinker");
  const hasCutter = pitches.includes("Cutter");
  const hasChangeup = pitches.includes("Changeup");
  const hasSlurve = pitches.includes("Slurve");

  const recommendNewPitch = !hasCutter ? "Cutter" : !hasSlurve ? "Slurve" : "Sweeper";
  const slotNote = slot === "Sidearm" || slot === "Low 3/4"
    ? "Your lower arm slot is a natural weapon — it creates deceptive angles that right-handed batters struggle with, and your sinker and cut fastball will have exceptional run and fade."
    : slot === "Over the top"
    ? "Your over-the-top slot gives your breaking balls sharp 12-to-6 action. The key is using your fastball shape to set up your offspeed, not overpower hitters."
    : "Your 3/4 arm slot is the most versatile in the game. You can generate late horizontal movement on your sinker and get sharp tilt on a slurve or cutter.";

  return `1. ARSENAL ASSESSMENT

At ${velo} mph you're not going to blow anyone away — and that's actually your edge. Pitchers who learn to pitch early develop the craftiness, sequencing, and pitch design skills that hard throwers never have to. ${slotNote}

Your current arsenal (${pitches.join(", ")}) gives you a foundation to work with. ${hasSinker ? "The sinker is your anchor — it generates weak contact and ground balls, which is exactly what a finesse pitcher needs." : "Adding a sinker should be your first priority — at your velocity, generating ground balls is more valuable than strikeouts."} ${hasCutter ? "The cutter is excellent — it plays off your fastball and disrupts timing against same-handed hitters." : "You're missing a cutter, which is arguably the most important pitch for a finesse arm."}

The gap in your arsenal right now: ${!hasCutter ? "a tight cutter that tunnels off your fastball" : !hasSlurve ? "a slurve or sweeper to give you a true swing-and-miss offering" : "a changeup to neutralize opposite-handed hitters"}.

---

2. RECOMMENDED ARSENAL

Your ideal 4-pitch mix based on your profile:

→ SINKER (primary) — Your bread and butter. Heavy sink, ground balls, weak contact. Throw this 40% of the time.

→ CUTTER (secondary) — Plays directly off the sinker. Batters see the same release, same arm speed, late cut in the opposite direction. Throw this 25% of the time.

→ ${hasSlurve ? "SLURVE" : "CURVEBALL"} (putaway) — Your swing-and-miss pitch. Use it selectively in two-strike counts. Throw this 20% of the time.

→ CHANGEUP (neutralizer) — Essential against opposite-handed hitters. Same arm speed as your fastball, 8-10 mph slower. Throw this 15% of the time.

These four pitches tunnel beautifully — batters will see the same release point on every pitch, and the late movement will do the work for you.

---

3. PRIORITY PITCH TO DEVELOP THIS OFFSEASON

PRIORITY: ${recommendNewPitch}

${recommendNewPitch === "Cutter" ? `Grip: Move your index and middle finger slightly off-center toward the outside of the ball. Think of it as a fastball with a slight twist at release — you're not snapping it, you're cutting through it. Start throwing it at 80% effort until the shape is consistent, then let it ramp up. Target: 2-4 mph below your fastball with 2-3 inches of glove-side cut.` : recommendNewPitch === "Slurve" ? `Grip: Start with your curveball grip but shift your wrist angle slightly — more like a football spiral release. The goal is a pitch that breaks both down AND sideways, giving it that looping slurve shape. It should look like a hanging breaking ball coming out of your hand but sweep sharply at the plate. Target: 10-15% whiff rate in the zone.` : `Grip: Offset your index and middle fingers slightly to the outer half of the ball. Throw it like a fastball with a flat wrist — let the grip do the work, not your hand action. The sweeping horizontal break will be your best friend against opposite-handed hitters.`}

---

4. ${weeks}-WEEK OFFSEASON STRUCTURE

WEEKS 1-3 — ARM CARE & FOUNDATION
Focus entirely on rebuilding your arm from the season. Light throwing program (no more than 75 feet), band work daily, mobility and hip flexibility. No bullpen sessions. This phase is non-negotiable — skipping it is how arms get hurt.

WEEKS 4-7 — VELOCITY & STRENGTH
Begin a lower-body strength program (squats, deadlifts, single-leg work). Start ramping up throwing distance. Introduce your new pitch grip in flat-ground work only — no mound. 3x per week lifting, 4x per week throwing.

WEEKS 8-11 — PITCH DEVELOPMENT & REFINEMENT
This is your lab. Bullpen sessions 2x per week focused purely on your new pitch and arsenal sequencing. Film every bullpen if possible. Focus on: consistent release point, spin direction, and tunneling your pitches off each other. Start mixing pitches in sequence — sinker then cutter, cutter then slurve.

WEEK 12 — GAME-READY PREP
Live BP against a real hitter if possible. Focus on execution under pressure. Run through your full arsenal. Evaluate what's ready and what needs more work in-season.

---

5. MENTAL APPROACH

You are not a thrower — you are a pitcher, and that's a higher calling. The best finesse arms in history didn't win with velocity; they won with deception, sequencing, and the ability to make hitters uncomfortable. Own your identity: your job is to get outs, not to impress radar guns. Every time you step on the mound, you have an arsenal designed to make hitters look foolish — trust it, attack the zone, and let your pitches work.`;
}

export default function ArsenalBuilder() {
  const [form, setForm] = useState({ age: "", velocity: "", armSlot: "", experience: "", currentPitches: [], goals: [], weakness: "", weeksAvailable: "" });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const toggleArray = (field, value) => {
    setForm((f) => ({ ...f, [field]: f[field].includes(value) ? f[field].filter((v) => v !== value) : [...f[field], value] }));
  };

  const handleSubmit = async () => {
    if (!form.age || !form.velocity || !form.armSlot || form.currentPitches.length === 0) {
      setError("Please fill in age, velocity, arm slot, and select at least one current pitch.");
      return;
    }
    setError(null);
    setLoading(true);
    setResult(null);

    // Simulate realistic loading time
    await new Promise((r) => setTimeout(r, 2200));

    const plan = generateDemoPlan(form);
    setResult(plan);
    setLoading(false);
  };

  const reset = () => {
    setResult(null);
    setError(null);
    setForm({ age: "", velocity: "", armSlot: "", experience: "", currentPitches: [], goals: [], weakness: "", weeksAvailable: "" });
  };

  return (
    <div style={styles.app}>
      <div style={styles.header}>
        <span style={styles.logo}>Arsenal</span>
        <span style={styles.logoSub}>/ Pitcher Development System</span>
      </div>

      <div style={styles.container}>
        <div style={styles.hero}>
          <span style={styles.heroTag}>Demo Preview</span>
          <h1 style={styles.heroTitle}>Build your <span style={styles.heroAccent}>arsenal.</span><br />Pitch your way.</h1>
          <p style={styles.heroSub}>Fill in your profile and get a personalized offseason development plan — pitch recommendations, weekly programming, and a roadmap built around your arm.</p>
        </div>

        <div style={styles.demoNote}>
          ⚡ DEMO MODE — This prototype generates your plan locally so you can experience the full product flow. The live version will use AI to generate fully dynamic, personalized plans.
        </div>

        {!result && (
          <>
            <div style={styles.card}>
              <div style={styles.cardTitle}>01 — Your Profile</div>
              <div style={styles.fieldGroup}>
                <div>
                  <label style={styles.label}>Age</label>
                  <input style={styles.input} type="number" placeholder="e.g. 16" value={form.age} onChange={(e) => setForm((f) => ({ ...f, age: e.target.value }))} />
                </div>
                <div>
                  <label style={styles.label}>Fastball Velocity (mph)</label>
                  <input style={styles.input} type="number" placeholder="e.g. 82" value={form.velocity} onChange={(e) => setForm((f) => ({ ...f, velocity: e.target.value }))} />
                </div>
              </div>
              <div style={styles.fieldGroup}>
                <div>
                  <label style={styles.label}>Arm Slot</label>
                  <select style={styles.select} value={form.armSlot} onChange={(e) => setForm((f) => ({ ...f, armSlot: e.target.value }))}>
                    <option value="">Select slot...</option>
                    <option>Over the top</option>
                    <option>High 3/4</option>
                    <option>3/4</option>
                    <option>Low 3/4</option>
                    <option>Sidearm</option>
                    <option>Submarine</option>
                  </select>
                </div>
                <div>
                  <label style={styles.label}>Years Pitching</label>
                  <input style={styles.input} type="number" placeholder="e.g. 4" value={form.experience} onChange={(e) => setForm((f) => ({ ...f, experience: e.target.value }))} />
                </div>
              </div>
              <div style={styles.fieldGroup}>
                <div>
                  <label style={styles.label}>Offseason Weeks Available</label>
                  <input style={styles.input} type="number" placeholder="e.g. 12" value={form.weeksAvailable} onChange={(e) => setForm((f) => ({ ...f, weeksAvailable: e.target.value }))} />
                </div>
                <div>
                  <label style={styles.label}>Biggest Weakness</label>
                  <input style={styles.input} placeholder="e.g. command, 2nd pitch" value={form.weakness} onChange={(e) => setForm((f) => ({ ...f, weakness: e.target.value }))} />
                </div>
              </div>
            </div>

            <div style={styles.card}>
              <div style={styles.cardTitle}>02 — Current Arsenal</div>
              <div style={styles.checkGrid}>
                {PITCHES.map((p) => {
                  const checked = form.currentPitches.includes(p);
                  return (
                    <div key={p} style={styles.checkItem(checked)} onClick={() => toggleArray("currentPitches", p)}>
                      <div style={styles.checkBox(checked)}>
                        {checked && <svg width="8" height="8" viewBox="0 0 8 8"><path d="M1 4l2 2 4-4" stroke={DARK} strokeWidth="1.5" fill="none" strokeLinecap="round" /></svg>}
                      </div>
                      <span style={styles.checkLabel}>{p}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div style={styles.card}>
              <div style={styles.cardTitle}>03 — Offseason Goals</div>
              <div style={styles.checkGrid}>
                {GOALS.map((g) => {
                  const checked = form.goals.includes(g);
                  return (
                    <div key={g} style={styles.checkItem(checked)} onClick={() => toggleArray("goals", g)}>
                      <div style={styles.checkBox(checked)}>
                        {checked && <svg width="8" height="8" viewBox="0 0 8 8"><path d="M1 4l2 2 4-4" stroke={DARK} strokeWidth="1.5" fill="none" strokeLinecap="round" /></svg>}
                      </div>
                      <span style={styles.checkLabel}>{g}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {error && <div style={styles.errorCard}>⚠ {error}</div>}

            <button style={styles.submitBtn(loading)} onClick={handleSubmit} disabled={loading}>
              {loading ? "Analyzing your profile..." : "Generate my development plan →"}
            </button>
          </>
        )}

        {loading && (
          <div style={styles.loadingWrap}>
            <Spinner />
            <span style={styles.loadingText}>Building your personalized plan...</span>
          </div>
        )}

        {result && (
          <div style={styles.resultCard}>
            <div style={styles.resultHeader}>
              <div style={styles.resultDot} />
              <span style={styles.resultTitle}>Your Development Plan</span>
            </div>
            <div style={styles.resultBody}>{result}</div>
            <button style={styles.resetBtn} onClick={reset}>← Start over / new pitcher</button>
          </div>
        )}
      </div>
    </div>
  );
}
