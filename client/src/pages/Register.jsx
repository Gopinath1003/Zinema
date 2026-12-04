import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import logo from "../assets/zinema_logo.png";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const navigate = useNavigate();
  const { register } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !password) {
      setError("Please fill in your name, email, and password.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }
    setError("");
    setSubmitting(true);
    try {
      await register({ name, email, password });
      navigate("/home");
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to create your account. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 py-12 relative">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 theme-accent-glow rounded-full blur-[120px] pointer-events-none"></div>

      <div className="w-full max-w-md relative z-10">
        <div className="rounded-3xl p-8 sm:p-10 shadow-2xl border glass-panel transition-colors">
          {/* Header */}
          <div className="text-center space-y-3 mb-8">
            <Link to="/" className="inline-block group">
              <div className="w-14 h-14 mx-auto rounded-2xl border theme-accent-badge flex items-center justify-center shadow-lg group-hover:scale-105 transition duration-300">
                <img className="w-8 h-8 object-contain" src={logo} alt="Zinema" />
              </div>
            </Link>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight theme-text-strong">
              Create Your Account
            </h2>
            <p className="text-xs sm:text-sm theme-text-muted">
              Join thousands of film buffs building their personal cinema log.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="rounded-xl border theme-danger-badge p-3 text-xs flex items-center gap-2">
                <i className="fa-solid fa-circle-exclamation theme-danger-text"></i>
                <span>{error}</span>
              </div>
            )}

            {/* Name Field */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider theme-text">
                Full Name
              </label>
              <div className="relative">
                <i className="fa-regular fa-user absolute left-4 top-1/2 -translate-y-1/2 theme-text-dim text-xs"></i>
                <input
                  type="text"
                  placeholder="Christopher Nolan"
                  className="w-full pl-10 pr-4 py-3 rounded-xl border theme-input text-sm transition"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  autoComplete="name"
                />
              </div>
            </div>

            {/* Email Field */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider theme-text">
                Email Address
              </label>
              <div className="relative">
                <i className="fa-regular fa-envelope absolute left-4 top-1/2 -translate-y-1/2 theme-text-dim text-xs"></i>
                <input
                  type="email"
                  placeholder="name@example.com"
                  className="w-full pl-10 pr-4 py-3 rounded-xl border theme-input text-sm transition"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider theme-text">
                Password
              </label>
              <div className="relative">
                <i className="fa-solid fa-lock absolute left-4 top-1/2 -translate-y-1/2 theme-text-dim text-xs"></i>
                <input
                  type={show ? "text" : "password"}
                  placeholder="At least 6 characters"
                  className="w-full pl-10 pr-10 py-3 rounded-xl border theme-input text-sm transition"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="new-password"
                />
                <button
                  type="button"
                  onClick={() => setShow(!show)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs p-1 theme-btn-ghost transition"
                >
                  <i className={show ? "fa-regular fa-eye-slash" : "fa-regular fa-eye"}></i>
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3.5 mt-2 rounded-xl theme-btn-primary font-bold text-sm transition transform hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {submitting ? (
                <>
                  <i className="fa-solid fa-spinner animate-spin text-xs"></i>
                  <span>Creating Account...</span>
                </>
              ) : (
                <span>Create Account</span>
              )}
            </button>
          </form>

          {/* Switch to Login */}
          <div className="mt-6 pt-6 border-t theme-border text-center">
            <p className="text-xs theme-text-muted">
              Already have an account?{" "}
              <Link to="/login" className="font-semibold theme-accent-text hover:opacity-80 transition">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
