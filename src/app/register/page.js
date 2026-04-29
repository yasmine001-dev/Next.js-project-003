"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (form.password !== form.confirm) {
      setError("Passwords do not match");
      return;
    }
    if (form.password.length < 8) {
      setError("Password must be at least 8 characters");
      return;
    }

    setLoading(true);

    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: form.name,
        email: form.email,
        password: form.password,
      }),
    });

    const data = await res.json();
    setLoading(false);

    if (!res.ok) {
      setError(data.error || "Something went wrong");
    } else {
      setSuccess(true);
    }
  };

  // password strength
  const strength = (() => {
    const p = form.password;
    if (!p) return 0;
    let s = 0;
    if (p.length >= 8) s++;
    if (/[A-Z]/.test(p)) s++;
    if (/[0-9]/.test(p)) s++;
    if (/[^a-zA-Z0-9]/.test(p)) s++;
    return s;
  })();

  const strengthLabel = ["", "Weak", "Fair", "Good", "Strong"][strength];
  const strengthColor = ["", "#ef4444", "#f97316", "#eab308", "#22c55e"][strength];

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
        .auth-form-panel {
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem;
          background: #100a0c;
          border-right: 1px solid rgba(180,40,60,0.1);
          order: 1;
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
          margin-bottom: 2rem;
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
          margin-bottom: 1.1rem;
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
        .field input.valid {
          border-color: rgba(34,197,94,0.4);
        }

        .strength-bar {
          display: flex;
          gap: 4px;
          margin-top: 0.5rem;
          align-items: center;
        }
        .strength-seg {
          flex: 1;
          height: 3px;
          border-radius: 2px;
          background: rgba(255,255,255,0.08);
          transition: background 0.3s;
        }
        .strength-label {
          font-size: 0.7rem;
          margin-left: 0.5rem;
          transition: color 0.3s;
        }

        .submit-btn {
          width: 100%;
          padding: 0.95rem;
          margin-top: 0.75rem;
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

        /* ── RIGHT PANEL ── */
        .auth-visual {
          position: relative;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: flex-start;
          padding: 3rem;
          order: 2;
        }

        .auth-visual::before {
          content: '';
          position: absolute;
          inset: 0;
          background:
            radial-gradient(ellipse 80% 60% at 30% 50%, rgba(180,20,40,0.15) 0%, transparent 70%),
            radial-gradient(ellipse 50% 50% at 80% 20%, rgba(120,10,30,0.12) 0%, transparent 60%);
        }

        .steps-list {
          position: relative;
          z-index: 2;
          list-style: none;
          width: 100%;
          max-width: 340px;
        }

        .steps-heading {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.8rem;
          font-weight: 300;
          color: rgba(255,255,255,0.8);
          margin-bottom: 2rem;
          letter-spacing: 0.02em;
        }
        .steps-heading em { color: #c41e3a; font-style: italic; }

        .step-item {
          display: flex;
          align-items: flex-start;
          gap: 1rem;
          padding: 1rem 0;
          border-bottom: 1px solid rgba(255,255,255,0.05);
          animation: fadeUp 0.6s ease both;
        }
        .step-item:nth-child(2) { animation-delay: 0.1s; }
        .step-item:nth-child(3) { animation-delay: 0.2s; }
        .step-item:nth-child(4) { animation-delay: 0.3s; }

        .step-num {
          flex-shrink: 0;
          width: 28px; height: 28px;
          border-radius: 50%;
          border: 1px solid rgba(196,30,58,0.4);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.7rem;
          color: #c41e3a;
          font-weight: 500;
          letter-spacing: 0;
        }
        .step-text strong {
          display: block;
          font-size: 0.85rem;
          color: rgba(255,255,255,0.8);
          font-weight: 400;
          margin-bottom: 0.15rem;
        }
        .step-text span {
          font-size: 0.75rem;
          color: rgba(255,255,255,0.3);
        }

        /* success screen */
        .success-screen {
          text-align: center;
          animation: fadeUp 0.6s ease both;
        }
        .success-icon {
          width: 64px; height: 64px;
          border-radius: 50%;
          background: rgba(34,197,94,0.1);
          border: 1px solid rgba(34,197,94,0.3);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.6rem;
          margin: 0 auto 1.5rem;
        }
        .success-screen h2 {
          font-family: 'Cormorant Garamond', serif;
          font-size: 2rem;
          color: #fff;
          margin-bottom: 0.75rem;
        }
        .success-screen p {
          font-size: 0.85rem;
          color: rgba(255,255,255,0.4);
          line-height: 1.6;
          margin-bottom: 2rem;
        }

        @media (max-width: 768px) {
          .auth-root { grid-template-columns: 1fr; }
          .auth-visual { display: none; }
          .auth-form-panel { background: #0a0608; border: none; order: 1; }
        }
      `}</style>

      <div className="auth-root">
        {/* ── FORM PANEL ── */}
        <div className="auth-form-panel">
          <div className="auth-card">
            {success ? (
              <div className="success-screen">
                <div className="success-icon">✓</div>
                <h2>Check your inbox</h2>
                <p>
                  We sent a verification link to<br />
                  <strong style={{ color: "#c41e3a" }}>{form.email}</strong>
                  <br /><br />
                  Click the link to activate your account.
                </p>
                <Link
                  href="/login"
                  style={{
                    display: "inline-block",
                    padding: "0.85rem 2rem",
                    background: "#c41e3a",
                    color: "#fff",
                    borderRadius: "4px",
                    textDecoration: "none",
                    fontSize: "0.8rem",
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                  }}
                >
                  Go to Sign In
                </Link>
              </div>
            ) : (
              <>
                <div className="auth-heading">
                  <h1>Join the<br /><em>club</em></h1>
                  <p>Create your free account in seconds</p>
                </div>

                {error && <div className="alert alert-error">{error}</div>}

                <form onSubmit={handleSubmit}>
                  <div className="field">
                    <label>Full name</label>
                    <input
                      type="text"
                      placeholder="Your name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      required
                      autoComplete="name"
                    />
                  </div>

                  <div className="field">
                    <label>Email address</label>
                    <input
                      type="email"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      required
                      autoComplete="email"
                      className={form.email.includes("@") ? "valid" : ""}
                    />
                  </div>

                  <div className="field">
                    <label>Password</label>
                    <input
                      type="password"
                      placeholder="Min 8 characters"
                      value={form.password}
                      onChange={(e) => setForm({ ...form, password: e.target.value })}
                      required
                      autoComplete="new-password"
                    />
                    {form.password && (
                      <div className="strength-bar">
                        {[1, 2, 3, 4].map((i) => (
                          <div
                            key={i}
                            className="strength-seg"
                            style={{
                              background: i <= strength ? strengthColor : undefined,
                            }}
                          />
                        ))}
                        <span className="strength-label" style={{ color: strengthColor }}>
                          {strengthLabel}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="field">
                    <label>Confirm password</label>
                    <input
                      type="password"
                      placeholder="Repeat password"
                      value={form.confirm}
                      onChange={(e) => setForm({ ...form, confirm: e.target.value })}
                      required
                      autoComplete="new-password"
                      className={
                        form.confirm && form.confirm === form.password ? "valid" : ""
                      }
                    />
                  </div>

                  <button type="submit" className="submit-btn" disabled={loading}>
                    {loading ? "Creating account…" : "Create Account"}
                  </button>
                </form>

                <div className="divider">or</div>

                <div className="auth-footer">
                  Already have an account?{" "}
                  <Link href="/login">Sign in</Link>
                </div>
              </>
            )}
          </div>
        </div>

        {/* ── VISUAL PANEL ── */}
        <div className="auth-visual">
          <h2 className="steps-heading">
            Your beauty<br /><em>journey</em> starts here
          </h2>
          <ul className="steps-list">
            {[
              { n: "01", title: "Create your account", sub: "Free & takes 30 seconds" },
              { n: "02", title: "Verify your email", sub: "Check your inbox for a link" },
              { n: "03", title: "Browse 100+ products", sub: "Eyes, lips, face & more" },
              { n: "04", title: "Enjoy exclusive offers", sub: "50% off your first order" },
            ].map((s) => (
              <li key={s.n} className="step-item">
                <div className="step-num">{s.n}</div>
                <div className="step-text">
                  <strong>{s.title}</strong>
                  <span>{s.sub}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}