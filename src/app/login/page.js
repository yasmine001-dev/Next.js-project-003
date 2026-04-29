"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [verified, setVerified] = useState(false);
  const [errorParam, setErrorParam] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);

    setVerified(params.get("verified") === "true");
    setErrorParam(params.get("error") || "");
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: form.email,
        password: form.password,
      }),
    });

    const data = await res.json();

    setLoading(false);

    if (!res.ok) {
      setError(data.error || "Authentication failed. Please try again.");
    } else {
      router.push("/");
      router.refresh();
    }
  };
  const dots = [3.2, 5.1, 4.4, 7.2, 3.8, 6.1, 4.9, 5.5];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Jost:wght@300;400;500&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        .auth-root {
          min-height: 100vh;
          display: grid;
          grid-template-columns: 1fr 1fr;
          font-family: 'Jost', sans-serif;
          background: #0a0608;
        }

        /* ── LEFT PANEL ── */
        .auth-visual {
          position: relative;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: 3rem;
          background: #0a0608;
        }

        .auth-visual::before {
          content: '';
          position: absolute;
          inset: 0;
          background:
            radial-gradient(ellipse 70% 60% at 60% 30%, rgba(180,20,40,0.18) 0%, transparent 70%),
            radial-gradient(ellipse 50% 80% at 20% 80%, rgba(120,10,30,0.14) 0%, transparent 60%);
          pointer-events: none;
        }

        .visual-ornament {
          position: absolute;
          top: 2.5rem; left: 2.5rem;
          width: 280px; height: 280px;
          border: 1px solid rgba(180,40,60,0.15);
          border-radius: 50%;
          animation: rotateSlow 30s linear infinite;
        }
        .visual-ornament::after {
          content: '';
          position: absolute;
          inset: 18px;
          border: 1px solid rgba(180,40,60,0.08);
          border-radius: 50%;
        }

        @keyframes rotateSlow { to { transform: rotate(360deg); } }

        .brand-mark {
          position: absolute;
          top: 3rem; left: 3rem;
          display: flex;
          align-items: center;
          gap: 0.75rem;
          z-index: 2;
        }
        .brand-dot {
          width: 8px; height: 8px;
          border-radius: 50%;
          background: #c41e3a;
          box-shadow: 0 0 12px rgba(196,30,58,0.6);
        }
        .brand-name {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.1rem;
          font-weight: 300;
          letter-spacing: 0.3em;
          color: rgba(255,255,255,0.7);
          text-transform: uppercase;
        }

        .visual-quote {
          position: relative;
          z-index: 2;
        }
        .visual-quote blockquote {
          font-family: 'Cormorant Garamond', serif;
          font-size: 3rem;
          font-weight: 300;
          font-style: italic;
          line-height: 1.2;
          color: rgba(255,255,255,0.9);
          margin-bottom: 1.5rem;
        }
        .visual-quote blockquote span {
          color: #c41e3a;
        }
        .visual-quote p {
          font-size: 0.8rem;
          letter-spacing: 0.25em;
          color: rgba(255,255,255,0.35);
          text-transform: uppercase;
        }

        /* floating glam dots */
        .glam-dots {
          position: absolute;
          top: 0; left: 0; right: 0; bottom: 0;
          pointer-events: none;
          overflow: hidden;
        }
        .glam-dot {
          position: absolute;
          border-radius: 50%;
          background: rgba(196,30,58,0.4);
          animation: floatUp linear infinite;
        }

        @keyframes floatUp {
          0%   { transform: translateY(100vh) scale(0); opacity: 0; }
          10%  { opacity: 1; }
          90%  { opacity: 0.3; }
          100% { transform: translateY(-20vh) scale(1); opacity: 0; }
        }

        /* ── RIGHT PANEL ── */
        .auth-form-panel {
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem;
          background: #100a0c;
          border-left: 1px solid rgba(180,40,60,0.1);
        }

        .auth-card {
          width: 100%;
          max-width: 420px;
          animation: fadeUp 0.6s ease both;
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        .auth-heading {
          margin-bottom: 2.5rem;
        }
        .auth-heading h1 {
          font-family: 'Cormorant Garamond', serif;
          font-size: 2.6rem;
          font-weight: 400;
          color: #fff;
          line-height: 1.1;
          margin-bottom: 0.5rem;
        }
        .auth-heading h1 em {
          color: #c41e3a;
          font-style: italic;
        }
        .auth-heading p {
          font-size: 0.82rem;
          color: rgba(255,255,255,0.35);
          letter-spacing: 0.05em;
        }

        .alert {
          padding: 0.85rem 1rem;
          border-radius: 4px;
          font-size: 0.82rem;
          margin-bottom: 1.5rem;
          letter-spacing: 0.02em;
        }
        .alert-success {
          background: rgba(30,100,50,0.2);
          border: 1px solid rgba(30,160,80,0.3);
          color: #4ade80;
        }
        .alert-error {
          background: rgba(180,20,40,0.15);
          border: 1px solid rgba(196,30,58,0.3);
          color: #f87171;
        }

        .field {
          margin-bottom: 1.25rem;
        }
        .field label {
          display: block;
          font-size: 0.72rem;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.4);
          margin-bottom: 0.5rem;
        }
        .field input {
          width: 100%;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 4px;
          padding: 0.85rem 1rem;
          font-family: 'Jost', sans-serif;
          font-size: 0.9rem;
          color: #fff;
          outline: none;
          transition: border-color 0.2s, background 0.2s;
        }
        .field input:focus {
          border-color: rgba(196,30,58,0.5);
          background: rgba(255,255,255,0.07);
        }
        .field input::placeholder { color: rgba(255,255,255,0.2); }

        .submit-btn {
          width: 100%;
          padding: 0.95rem;
          margin-top: 0.5rem;
          background: #c41e3a;
          border: none;
          border-radius: 4px;
          font-family: 'Jost', sans-serif;
          font-size: 0.8rem;
          font-weight: 500;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #fff;
          cursor: pointer;
          transition: background 0.2s, transform 0.15s, box-shadow 0.2s;
          position: relative;
          overflow: hidden;
        }
        .submit-btn:hover:not(:disabled) {
          background: #a8172f;
          box-shadow: 0 4px 20px rgba(196,30,58,0.4);
          transform: translateY(-1px);
        }
        .submit-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .divider {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin: 1.75rem 0;
          color: rgba(255,255,255,0.15);
          font-size: 0.72rem;
          letter-spacing: 0.1em;
        }
        .divider::before, .divider::after {
          content: '';
          flex: 1;
          height: 1px;
          background: rgba(255,255,255,0.08);
        }

        .auth-footer {
          text-align: center;
          font-size: 0.82rem;
          color: rgba(255,255,255,0.3);
        }
        .auth-footer a {
          color: #c41e3a;
          text-decoration: none;
          transition: color 0.2s;
        }
        .auth-footer a:hover { color: #e8294a; }

        /* mobile */
        @media (max-width: 768px) {
          .auth-root { grid-template-columns: 1fr; }
          .auth-visual { display: none; }
          .auth-form-panel { background: #0a0608; border: none; }
        }
      `}</style>

      <div className="auth-root">
        {/* ── LEFT PANEL ── */}
        <div className="auth-visual">
          <div className="glam-dots" aria-hidden>
            {dots.map((size, i) => (
              <div
                key={i}
                className="glam-dot"
                style={{
                  width: `${size}px`,
                  height: `${size}px`,
                  left: `${10 + i * 11}%`,
                  animationDuration: `${8 + i * 2}s`,
                  animationDelay: `${i * 1.5}s`,
                }}
              />
            ))}
          </div>

          <div className="visual-ornament" aria-hidden />

          <div className="brand-mark">
            <div className="brand-dot" />
            <span className="brand-name">Glamour Palette</span>
          </div>

          <div className="visual-quote">
            <blockquote>
              Beauty is
              <br />
              your <span>secret</span>
              <br />
              weapon.
            </blockquote>
            <p>Discover 100+ curated beauty products</p>
          </div>
        </div>

        {/* ── RIGHT PANEL ── */}
        <div className="auth-form-panel">
          <div className="auth-card">
            <div className="auth-heading">
              <h1>
                Welcome
                <br />
                <em>back</em>
              </h1>
              <p>Sign in to your account to continue</p>
            </div>

            {verified && (
              <div className="alert alert-success">
                ✓ Email verified successfully — you can now sign in
              </div>
            )}
            {(error || errorParam) && (
              <div className="alert alert-error">
                {error || "Authentication failed. Please try again."}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="field">
                <label>Email address</label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                  autoComplete="email"
                />
              </div>

              <div className="field">
                <label>Password</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={form.password}
                  onChange={(e) =>
                    setForm({ ...form, password: e.target.value })
                  }
                  required
                  autoComplete="current-password"
                />
              </div>

              <button type="submit" className="submit-btn" disabled={loading}>
                {loading ? "Signing in…" : "Sign In"}
              </button>
            </form>

            <div className="divider">or</div>

            <div className="auth-footer">
              Don&apos;t have an account?{" "}
              <Link href="/register">Create one</Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
