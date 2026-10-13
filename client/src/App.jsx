import { BrowserRouter, Navigate, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Landing from "./pages/Landing";
import Home from "./pages/Home";
import MovieDetails from "./pages/MovieDetails";
import { MovieProvider } from "./context/MovieContext";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ProtectedRoute from "./components/ProtectedRoute";
import Favs from "./pages/Favs";
import Watched from "./pages/Watched";
import Watchlist from "./pages/Watchlist";

function App() {
  return (
    <BrowserRouter>
      <MovieProvider>
        {/* theme-bg applies var(--bg) + var(--text) – adapts to dark/light automatically */}
        <div className="min-h-screen flex flex-col theme-bg transition-colors duration-300">
          <Header />
          <main className="flex-1">
            <Routes>
              {/* Landing Page */}
              <Route path="/" element={<Landing />} />

              {/* Public Catalog Routes */}
              <Route path="/home" element={<Home />} />
              <Route path="/movie/:id" element={<MovieDetails />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />

              {/* Protected Personal Lists (Stored in MongoDB) */}
              <Route
                path="/favs"
                element={
                  <ProtectedRoute>
                    <Favs />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/watched"
                element={
                  <ProtectedRoute>
                    <Watched />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/watchlist"
                element={
                  <ProtectedRoute>
                    <Watchlist />
                  </ProtectedRoute>
                }
              />

              {/* Fallback to Landing */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </MovieProvider>
    </BrowserRouter>
  );
}

export default App;
