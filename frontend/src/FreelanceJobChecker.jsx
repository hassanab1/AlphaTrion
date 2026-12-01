import { useState, useEffect, useRef } from "react";

const SAMPLES = [
  {
    label: "Real Job",
    text: `We are seeking a skilled React Developer to join our engineering team. The ideal candidate has 3+ years of experience with JavaScript, React, and modern frontend tooling. Responsibilities include building user interfaces, collaborating via GitHub, and participating in agile sprints. A bachelor's degree in Computer Science or equivalent experience is required. Competitive salary and benefits package offered. Please submit your resume and portfolio to apply. Equal opportunity employer.`,
  },
  {
    label: "Fake Job",
    text: `URGENT HIRING WORLDWIDE!!! Make $500 per day working from home! No experience needed, no resume required. Just send us your bank details and pay a small advance deposit of $50 to get started. Limited slots available. Contact us on WhatsApp now for easy money. Guaranteed income, click this link today!!!`,
  },
  {
    label: "Ambiguous",
    text: `Looking for a freelance content writer to produce blog posts on health and wellness topics. Must be fluent in English. We pay $20 per article. Flexible schedule. Send a writing sample to get started. No formal experience needed but passion for writing is a must.`,
  },
];
import AlphaTrionLogo from "./assets/alphatrion_Dark.svg";
export default function App() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [dark, setDark] = useState(false); // Default to your aesthetic dark mode
  const [charCount, setCharCount] = useState(0);
  const [modelType, setModelType] = useState("distilbert"); // Model Selection State Engine
  const textRef = useRef(null);

  // Synchronize document window frames with active dark mode context
  useEffect(() => {
    const currentBg = dark ? "#090F0F" : "#F8FAFC";
    document.body.style.backgroundColor = currentBg;
    document.documentElement.style.backgroundColor = currentBg;
  }, [dark]);

  useEffect(() => {
    setCharCount(input.length);
  }, [input]);

  const handleAnalyze = async () => {
    if (!input.trim()) {
      setError("Please enter a job description before checking.");
      return;
    }
    if (input.trim().length < 20) {
      setError("Job description is too short. Please paste the full listing.");
      return;
    }
    setError("");
    setResult(null);
    setLoading(true);
    
    try {
      const response = await fetch("http://127.0.0.1:8000/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          text: input,
          model_type: modelType // Send dynamic selection payload to FastAPI
        }),
      });

      if (!response.ok) {
        throw new Error("Local backend server request failed");
      }

      const data = await response.json();
      setResult(data);
    } catch (e) {
      setError("Analysis failed. Check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setInput("");
    setResult(null);
    setError("");
    textRef.current?.focus();
  };

  const isReal = result ? (result.is_fake === false || String(result.result).includes("REAL")) : false;

  const theme = {
    bg: dark ? "#090F0F" : "#F8FAFC",       
    surface: dark ? "#111A1A" : "#FFFFFF",  
    border: dark ? "#1E2A2A" : "#E2E8F0",   
    text: dark ? "#F1F5F9" : "#090F0F",     
    muted: dark ? "#64748B" : "#64748B",    
    accent: "#2641B2",                      
    realBg: dark ? "#061F14" : "#F0FDF4",   
    realBorder: dark ? "#156534" : "#BBF7D0",
    realText: dark ? "#4ADE80" : "#166534",
    fakeBg: dark ? "#2A0E0E" : "#FEF2FE",   
    fakeBorder: dark ? "#991B1B" : "#FEE2E2",
    fakeText: dark ? "#F87171" : "#991B1B",
    pill: dark ? "#1E293B" : "#E2E8F0",     
    pillText: dark ? "#94A3B8" : "#475569", 
  };

  return (
    <div style={{
      height: "max-content",
      width: "100vw",
      margin: 0,
      padding: 0,
      background: theme.bg,
      color: theme.text,
      fontFamily: "'Georgia', 'Times New Roman', serif",
      transition: "background 0.3s ease",
    }}>

      {/* Topbar */}
      <div style={{
        borderBottom: `1px solid ${theme.border}`,
        background: theme.surface,
        padding: "0 2rem",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        height: "90px",
        position: "sticky",
        top: 0,
        zIndex: 10,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{
            display: "flex", alignItems: "center",
            justifyContent: "center", flexShrink: 0,
            overflow: "hidden", // Ensures the SVG doesn't bleed past the borders
          }}>
            {/* 2. SWAP OUT YOUR OLD SVG PATH FOR THIS IMAGE TAG */}
            <img 
              src={AlphaTrionLogo} 
              alt="Alpha Pax Logo" 
              style={{ 
                width: "auto", 
                height: "5em", 
                objectFit: "contain" 
              }} 
            />
          </div>
          <span style={{ fontSize: "14px", fontWeight: "600", color: theme.text, fontFamily: "system-ui, sans-serif", letterSpacing: "-0.01em" }}>
            AlphaTrion Scanner
          </span>
        </div>
        <button onClick={() => setDark(!dark)} style={{
          background: "none", border: `1px solid ${theme.border}`, borderRadius: "6px",
          padding: "5px 12px", cursor: "pointer", color: theme.muted,
          fontSize: "12px", fontFamily: "system-ui, sans-serif",
          transition: "all 0.2s",
        }}>
          {dark ? "☀ Light" : "◑ Dark"}
        </button>
      </div>

      {/* Hero */}
      <div style={{ textAlign: "center", padding: "4rem 2rem 2rem" }}>
        <div style={{
          display: "inline-block",
          background: dark ? "rgba(38, 65, 178, 0.15)" : "rgba(38, 65, 178, 0.08)",
          border: `1px solid ${theme.accent}`,
          borderRadius: "20px", padding: "4px 16px", marginBottom: "1.5rem",
          fontSize: "12px", color: theme.accent, fontFamily: "system-ui, sans-serif",
          letterSpacing: "0.05em", textTransform: "uppercase", fontWeight: "600",
        }}>
          MULTI-MODEL INFERENCE PARADIGM v2.0
        </div>
        <h1 style={{
          fontSize: "clamp(2rem, 5vw, 3.2rem)",
          color: theme.text, fontWeight: "400",
          margin: "0 0 1rem", lineHeight: "1.2",
          letterSpacing: "-0.02em",
        }}>
          Job Authenticity
          <br />
          <em style={{ color: theme.accent, fontStyle: "italic" }}>Verification Engine</em>
        </h1>
        <p style={{
          color: theme.muted, fontSize: "16px", maxWidth: "520px",
          margin: "0 auto", lineHeight: "1.6", fontFamily: "system-ui, sans-serif",
        }}>
          Advanced natural language processing designed to authenticate contract scopes and protect freelance developers from deceptive listings.
        </p>
      </div>

      {/* Main Card */}
      <div style={{
        maxWidth: "720px", margin: "2rem auto 4rem",
        padding: "0 1.5rem",
        paddingBottom: "1.5rem",
      }}>
        <div style={{
          background: theme.surface, borderRadius: "16px",
          border: `1px solid ${theme.border}`,
          overflow: "hidden",
          boxShadow: dark ? "0 4px 24px rgba(0,0,0,0.6)" : "0 4px 24px rgba(0,0,0,0.06)",
        }}>
          
          {/* Model Selection Selector Configuration */}
          <div style={{ padding: "1.5rem 1.5rem 0rem" }}>
            <label style={{
              display: "block", fontSize: "12px", fontWeight: "600",
              color: theme.muted, letterSpacing: "0.08em", textTransform: "uppercase",
              marginBottom: "8px", fontFamily: "system-ui, sans-serif",
            }}>
              Select NLP Architecture Model
            </label>
            <select
              value={modelType}
              onChange={(e) => { setModelType(e.target.value); setResult(null); }}
              style={{
                width: "100%", padding: "10px 14px",
                background: dark ? "#0a0d0d" : "#fafaf8",
                border: `1px solid ${theme.border}`,
                borderRadius: "8px", color: theme.text,
                fontSize: "14px", fontFamily: "system-ui, sans-serif",
                outline: "none", cursor: "pointer",
                transition: "border-color 0.2s",
              }}
              onFocus={(e) => e.target.style.borderColor = theme.accent}
              onBlur={(e) => e.target.style.borderColor = theme.border}
            >
              <option value="distilbert">Archivist-Core [DistilBERT] (Highly Accurate &amp; Reliable)</option>
              <option value="roberta">Covenant-Core [RoBERTa] (Experimental / Standard Accuracy)</option>
            </select>
          </div>

          {/* Input area */}
          <div style={{ padding: "1.5rem 1.5rem 1rem" }}>
            <label style={{
              display: "block", fontSize: "12px", fontWeight: "600",
              color: theme.muted, letterSpacing: "0.08em", textTransform: "uppercase",
              marginBottom: "10px", fontFamily: "system-ui, sans-serif",
            }}>
              Job Description
            </label>
            <textarea
              ref={textRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Paste the full job description here…"
              rows={9}
              style={{
                width: "100%", boxSizing: "border-box",
                background: dark ? "#0a0d0d" : "#fafaf8",
                border: `1px solid ${theme.border}`,
                borderRadius: "10px", padding: "14px 16px",
                color: theme.text, fontSize: "15px", lineHeight: "1.65",
                resize: "vertical", outline: "none",
                fontFamily: "system-ui, -apple-system, sans-serif",
                transition: "border-color 0.2s",
              }}
              onFocus={(e) => e.target.style.borderColor = theme.accent}
              onBlur={(e) => e.target.style.borderColor = theme.border}
            />
            <div style={{
              display: "flex", justifyContent: "space-between",
              alignItems: "center", marginTop: "8px",
            }}>
              <span style={{ fontSize: "12px", color: theme.muted, fontFamily: "system-ui, sans-serif" }}>
                {charCount} characters
              </span>
              {input && (
                <button onClick={handleReset} style={{
                  background: "none", border: "none", cursor: "pointer",
                  color: theme.muted, fontSize: "12px", padding: "0",
                  fontFamily: "system-ui, sans-serif",
                  textDecoration: "underline",
                }}>
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* Sample buttons */}
          <div style={{ padding: "0 1.5rem 1rem" }}>
            <div style={{
              fontSize: "12px", color: theme.muted, marginBottom: "8px",
              fontFamily: "system-ui, sans-serif", letterSpacing: "0.04em",
            }}>
              Try a sample:
            </div>
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
              {SAMPLES.map((s, i) => (
                <button key={i} onClick={() => { setInput(s.text); setResult(null); setError(""); }} style={{
                  background: theme.pill, border: `1px solid ${theme.border}`,
                  borderRadius: "20px", padding: "5px 14px",
                  fontSize: "12px", color: theme.pillText, cursor: "pointer",
                  fontFamily: "system-ui, sans-serif", transition: "all 0.2s",
                  whiteSpace: "nowrap",
                }}
                  onMouseOver={(e) => { e.target.style.borderColor = theme.accent; e.target.style.color = theme.accent; }}
                  onMouseOut={(e) => { e.target.style.borderColor = theme.border; e.target.style.color = theme.pillText; }}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          {/* Error */}
          {error && (
            <div style={{
              margin: "0 1.5rem 1rem",
              background: dark ? "#200f0f" : "#fef2f2",
              border: `1px solid ${dark ? "#7a1f1f" : "#fca5a5"}`,
              borderRadius: "8px", padding: "10px 14px",
              color: dark ? "#f89090" : "#7f1d1d",
              fontSize: "13px", fontFamily: "system-ui, sans-serif",
            }}>
              ⚠ {error}
            </div>
          )}

          {/* CTA button */}
          <div style={{ padding: "0 1.5rem 1.5rem" }}>
            <button
              onClick={handleAnalyze}
              disabled={loading}
              style={{
                width: "100%", padding: "14px",
                background: loading ? (dark ? "#1E2A2A" : "#e2e8f0") : theme.accent,
                color: "#ffffff",
                border: "none", borderRadius: "10px",
                fontSize: "15px", fontWeight: "600", cursor: loading ? "not-allowed" : "pointer",
                fontFamily: "system-ui, sans-serif", letterSpacing: "-0.01em",
                transition: "all 0.25s", display: "flex", alignItems: "center",
                justifyContent: "center", gap: "10px",
              }}
              onMouseOver={(e) => { if (!loading) e.currentTarget.style.opacity = "0.9"; }}
              onMouseOut={(e) => { e.currentTarget.style.opacity = "1"; }}
            >
              {loading ? (
                <>
                  <Spinner />
                  Computing Model Inference…
                </>
              ) : "Check Authenticity →"}
            </button>
          </div>
        </div>

        {/* Result Card */}
        {result && (
          <div style={{
            marginTop: "1.5rem",
            background: isReal ? theme.realBg : theme.fakeBg,
            border: `1.5px solid ${isReal ? theme.realBorder : theme.fakeBorder}`,
            borderRadius: "16px", padding: "1.5rem",
            animation: "fadeSlideIn 0.4s ease",
          }}>
            <style>{`@keyframes fadeSlideIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}`}</style>

            {/* Verdict header */}
            <div style={{ display: "flex", alignItems: "flex-start", gap: "14px", marginBottom: "1.25rem" }}>
              <div style={{
                width: "44px", height: "44px", borderRadius: "12px", flexShrink: 0,
                background: isReal ? (dark ? "#156534" : "#dcfce7") : (dark ? "#991B1B" : "#fee2e2"),
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "22px", color: "#ffffff"
              }}>
                {isReal ? "✓" : "✕"}
              </div>
              <div>
                <div style={{
                  fontSize: "20px", fontWeight: "700",
                  color: isReal ? theme.realText : theme.fakeText,
                  fontFamily: "system-ui, sans-serif", marginBottom: "2px",
                }}>
                  {isReal ? "This job appears to be REAL" : "Warning: This job looks FAKE"}
                </div>
                <div style={{
                  fontSize: "13px", color: isReal ? theme.realText : theme.fakeText,
                  fontFamily: "system-ui, sans-serif", opacity: 0.8,
                }}>
                  {result.result.includes("[Analyzed via") ? result.result.split(".").pop().trim() : "Analysis evaluation complete."}
                </div>
              </div>
            </div>

            {/* Confidence bar */}
            <div>
              <div style={{
                display: "flex", justifyContent: "space-between",
                fontSize: "12px", color: isReal ? theme.realText : theme.fakeText,
                fontFamily: "system-ui, sans-serif", marginBottom: "6px",
                opacity: 0.85,
              }}>
                <span>Confidence Metric</span>
                <span style={{ fontWeight: "600" }}>{result.confidence}%</span>
              </div>
              <div style={{
                height: "6px", borderRadius: "3px",
                background: dark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.08)",
              }}>
                <div style={{
                  height: "100%", borderRadius: "3px",
                  width: `${result.confidence}%`,
                  background: isReal ? "#4ADE80" : "#F87171",
                  transition: "width 1s ease",
                }} />
              </div>
            </div>
          </div>
        )}

        {/* Footer note */}
        <p style={{
          textAlign: "center", marginTop: "2rem",
          fontSize: "12px", color: theme.muted,
          fontFamily: "system-ui, sans-serif", lineHeight: "1.6",
        }}>
          Multi-model evaluations powered by custom fine-tuned DistilBERT and RoBERTa NLP transformer architectures. Always cross-verify project tokens before binding contracts.
        </p>
      </div>
    </div>
  );
}

function Spinner() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" style={{ animation: "spin 0.8s linear infinite" }}>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" strokeOpacity="0.25"/>
      <path d="M12 2a10 10 0 0 1 10 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  );
}