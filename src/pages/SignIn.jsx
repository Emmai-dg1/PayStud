import { useState } from "react";

export default function SignIn({ initialMode = "signin", onEnterDemo, onBackToPreview }) {
  const [mode, setMode] = useState(initialMode);
  const [role, setRole] = useState("student");
  const [message, setMessage] = useState("");

  const submit = (event) => {
    event.preventDefault();
    setMessage(mode === "register"
      ? "Account creation is not connected yet. Your details have not been saved."
      : "Sign-in is not connected yet. No account was accessed.");
  };

  const changeMode = (nextMode) => {
    setMode(nextMode);
    setMessage("");
  };

  return (
    <div className="auth-layout">
      <aside className="auth-intro">
        <button className="auth-back" type="button" onClick={onBackToPreview}>← Back to preview</button>
        <span className="brand-mark" aria-hidden="true">P</span>
        <p className="eyebrow">YOUR PAYSTUD ACCOUNT</p>
        <h1>Learn together.<br />Grow together.</h1>
        <p>Join a peer-learning community built for students and tutors.</p>
      </aside>

      <section className="auth-panel panel" aria-labelledby="auth-title">
        <div className="auth-tabs" role="group" aria-label="Account access">
          <button className={mode === "signin" ? "selected" : ""} type="button" aria-pressed={mode === "signin"} onClick={() => changeMode("signin")}>Sign in</button>
          <button className={mode === "register" ? "selected" : ""} type="button" aria-pressed={mode === "register"} onClick={() => changeMode("register")}>Create account</button>
        </div>

        <div className="auth-heading">
          <p className="eyebrow">{mode === "register" ? "GET STARTED" : "WELCOME BACK"}</p>
          <h2 id="auth-title">{mode === "register" ? "Create your account" : "Sign in to PayStud"}</h2>
          <p>{mode === "register" ? "Choose how you want to take part." : "Use your account details to continue."}</p>
        </div>

        {mode === "register" && (
          <fieldset className="role-selector">
            <legend>I want to join as</legend>
            <label className={role === "student" ? "role-option selected" : "role-option"}>
              <input type="radio" name="role" value="student" checked={role === "student"} onChange={() => setRole("student")} />
              <span><strong>Student</strong><small>I want to learn and get support</small></span>
            </label>
            <label className={role === "tutor" ? "role-option selected" : "role-option"}>
              <input type="radio" name="role" value="tutor" checked={role === "tutor"} onChange={() => setRole("tutor")} />
              <span><strong>Tutor</strong><small>I want to teach and help learners</small></span>
            </label>
          </fieldset>
        )}

        <form className="auth-form" onSubmit={submit}>
          {mode === "register" && (
            <label>Full name<input name="name" autoComplete="name" required /></label>
          )}
          <label>Email address<input name="email" type="email" autoComplete="email" required /></label>
          <label>Password<input name="password" type="password" autoComplete={mode === "register" ? "new-password" : "current-password"} required minLength="8" /></label>
          <button className="auth-submit" type="submit">{mode === "register" ? "Create account" : "Sign in"}</button>
        </form>

        <p className="auth-notice" role="status">
          {message || "Account access is a preview; authentication has not been connected yet."}
        </p>
        {mode === "signin" && (
          <div className="demo-access">
            <p>Want to look around before account access is connected?</p>
            <button className="demo-entry" type="button" onClick={onEnterDemo}>Enter demo app</button>
            <small>Demo only. This does not sign you in or create an account.</small>
          </div>
        )}
      </section>
    </div>
  );
}
