import { Link } from "react-router-dom";
import logo from "../assets/zinema_logo.png";

function Footer() {
  return (
    <footer className="mt-24 border-t theme-footer transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <img className="w-8 h-8 object-contain" src={logo} alt="Zinema" />
              <span className="font-poppins text-xl font-bold theme-accent-gradient-text">
                Zinema
              </span>
            </div>
            <p className="text-sm max-w-sm leading-relaxed theme-text-muted">
              Your personal cinema haven. Track your watch journey, bookmark upcoming masterpieces, and save your favourite movies — synced securely to the cloud.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider theme-accent-text mb-4">
              Explore
            </h4>
            <ul className="space-y-2 text-sm theme-text-muted">
              <li>
                <Link to="/home" className="theme-accent-hover transition">
                  Browse Popular
                </Link>
              </li>
              <li>
                <Link to="/watchlist" className="theme-accent-hover transition">
                  My Watchlist
                </Link>
              </li>
              <li>
                <Link to="/watched" className="theme-accent-hover transition">
                  Watched History
                </Link>
              </li>
              <li>
                <Link to="/favs" className="theme-accent-hover transition">
                  All-time Favourites
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider theme-accent-text mb-4">
              Community
            </h4>
            <div className="flex gap-3">
              {["fa-github", "fa-twitter", "fa-discord"].map((icon) => (
                <span
                  key={icon}
                  className="w-9 h-9 rounded-lg border theme-surface theme-text-muted flex items-center justify-center cursor-pointer transition theme-accent-hover theme-card-hover shadow-sm"
                >
                  <i className={`fa-brands ${icon}`}></i>
                </span>
              ))}
            </div>
            <p className="mt-4 text-xs theme-text-dim">
              Powered by TMDB API &amp; MongoDB Atlas.
            </p>
          </div>
        </div>

        <div className="pt-8 border-t theme-border-muted flex flex-col sm:flex-row justify-between items-center text-xs gap-4 theme-text-dim">
          <p>&copy; {new Date().getFullYear()} Zinema. All rights reserved.</p>
          <div className="flex gap-6">
            <span className="theme-accent-hover cursor-pointer transition">Privacy Policy</span>
            <span className="theme-accent-hover cursor-pointer transition">Terms of Service</span>
            <span className="theme-accent-hover cursor-pointer transition">API Attribution</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
