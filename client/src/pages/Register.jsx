import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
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
  const { isDark } = useTheme();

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
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-amber-500/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="w-full max-w-md relative z-10">
        <div
          className={`rounded-3xl p-8 sm:p-10 shadow-2xl border transition-colors ${
            isDark
              ? "glass-panel border-slate-800"
              : "bg-white border-slate-200 shadow-xl"
          }`}
        >
          {/* Header */}
          <div className="text-center space-y-3 mb-8">
            <Link to="/" className="inline-block group">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-tr from-amber-500/20 to-amber-500/5 border border-amber-500/30 flex items-center justify-center shadow-lg group-hover:scale-105 transition duration-300">
                <img className="w-8 h-8 object-contain" src={logo} alt="Zinema" />
              </div>
            </Link>
            <h2
              className={`text-2xl sm:text-3xl font-extrabold tracking-tight ${
                isDark ? "text-white" : "text-slate-900"
              }`}
            >
              Create Your Account
            </h2>
            <p
              className={`text-xs sm:text-sm ${
                isDark ? "text-slate-400" : "text-slate-600"
              }`}
            >
              Join thousands of film buffs building their personal cinema log.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="rounded-xl bg-rose-500/15 border border-rose-500/30 p-3 text-xs text-rose-500 flex items-center gap-2">
                <i className="fa-solid fa-circle-exclamation text-rose-500"></i>
                <span>{error}</span>
              </div>
            )}

            {/* Name Field */}
            <div className="space-y-1.5">
              <label
                className={`text-xs font-semibold uppercase tracking-wider ${
                  isDark ? "text-slate-300" : "text-slate-700"
                }`}
              >
                Full Name
              </label>
              <div className="relative">
                <i className="fa-regular fa-user absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-xs"></i>
                <input
                  type="text"
                  placeholder="Christopher Nolan"
                  className={`w-full pl-10 pr-4 py-3 rounded-xl border text-sm focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-500/20 transition ${
                    isDark
                      ? "bg-slate-950/80 border-slate-700/80 text-white placeholder-slate-500"
                      : "bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400"
                  }`}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  autoComplete="name"
                />
              </div>
            </div>

            {/* Email Field */}
            <div className="space-y-1.5">
              <label
                className={`text-xs font-semibold uppercase tracking-wider ${
                  isDark ? "text-slate-300" : "text-slate-700"
                }`}
              >
                Email Address
              </label>
              <div className="relative">
                <i className="fa-regular fa-envelope absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-xs"></i>
                <input
                  type="email"
                  placeholder="name@example.com"
                  className={`w-full pl-10 pr-4 py-3 rounded-xl border text-sm focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-500/20 transition ${
                    isDark
                      ? "bg-slate-950/80 border-slate-700/80 text-white placeholder-slate-500"
                      : "bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400"
                  }`}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-1.5">
              <label
                className={`text-xs font-semibold uppercase tracking-wider ${
                  isDark ? "text-slate-300" : "text-slate-700"
                }`}
              >
                Password
              </label>
              <div className="relative">
                <i className="fa-solid fa-lock absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-xs"></i>
                <input
                  type={show ? "text" : "password"}
                  placeholder="At least 6 characters"
                  className={`w-full pl-10 pr-10 py-3 rounded-xl border text-sm focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-500/20 transition ${
                    isDark
                      ? "bg-slate-950/80 border-slate-700/80 text-white placeholder-slate-500"
                      : "bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400"
                  }`}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="new-password"
                />
                <button
                  type="button"
                  onClick={() => setShow(!show)}
                  className={`absolute right-3.5 top-1/2 -translate-y-1/2 text-xs p-1 ${
                    isDark ? "text-slate-400 hover:text-white" : "text-slate-400 hover:text-slate-700"
                  }`}
                >
                  <i className={show ? "fa-regular fa-eye-slash" : "fa-regular fa-eye"}></i>
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3.5 mt-2 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-bold text-sm shadow-xl shadow-amber-500/20 transition transform hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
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
          <div
            className={`mt-6 pt-6 border-t text-center ${
              isDark ? "border-slate-800" : "border-slate-200"
            }`}
          >
            <p className={`text-xs ${isDark ? "text-slate-400" : "text-slate-600"}`}>
              Already have an account?{" "}
              <Link to="/login" className="font-semibold text-amber-500 hover:text-amber-600 transition">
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
