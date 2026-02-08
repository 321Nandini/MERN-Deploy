// import { useEffect } from "react";
// import { useAuth } from "../contexts/AuthContext";
// import { Navigate } from "react-router-dom";
// import { Link } from "react-router-dom";
// import "../index.css";
// import "./Landing.css";

// const Landing = () => {
// const { user, loading } = useAuth();
//   if (loading) return null;
//   if (user) return <Navigate to="/feed" replace />;
//   useEffect(() => {
//     // Theme handling
//     const theme = localStorage.getItem("theme");
//     if (theme === "dark") {
//       document.documentElement.classList.add("dark");
//     }
//   }, []);

//   return (
//     <div className="bg-pink-100 dark:bg-gray-900 font-sans transition-colors duration-500">

//       {/* NAVBAR */}
//       <nav className="bg-pink-50/1 dark:bg-gray-800/40 shadow-lg py-4 sticky top-0 z-50 backdrop-blur-md">
//         <div className="max-w-7xl mx-auto flex justify-between items-center px-6">
//           <div className="flex items-center space-x-4">
//             <img src="/logo.png" alt="SuperX" className="h-8 w-8 rounded-full" />
//             <span className="font-bold text-xl text-pink-600">SuperX</span>
//           </div>

//           <div className="space-x-6 hidden md:flex">
//             <a href="#home" className="font-semibold">Home</a>
//             <a href="#features" className="font-semibold">Features</a>
//             <a href="#about" className="font-semibold">About</a>
//             <a href="#contact" className="font-semibold">Contact</a>
//           </div>
//         </div>
//       </nav>

//       {/* HERO */}
//       <section
//         id="home"
//         className="relative h-[80vh] flex items-center justify-center text-center text-white"
//         style={{
//           backgroundImage: "url('/homeImg.png')",
//           backgroundSize: "cover",
//           backgroundPosition: "center",
//         }}
//       >
//         <div className="absolute inset-0 bg-black/70" />
//         <div className="relative z-10 px-6">
//           <h1 className="text-5xl md:text-7xl font-extrabold mb-6">
//             SuperX
//           </h1>

//           <p className="text-xl md:text-2xl mb-10 max-w-2xl mx-auto">
//             Discover connections that matter. Real-time. Real people.
//           </p>

//           <div className="flex flex-col sm:flex-row gap-6 justify-center">
//             <Link to="/auth">
//               <button className="bg-gradient-to-r from-purple-500 to-pink-500 px-8 py-4 rounded-full text-lg font-bold hover:scale-105 transition">
//                 Get Started
//               </button>
//             </Link>

//             <Link to="/auth">
//               <button className="border-2 border-white px-8 py-4 rounded-full text-lg font-bold hover:bg-white hover:text-pink-600 transition">
//                 Sign In
//               </button>
//             </Link>
//           </div>
//         </div>
//       </section>

//       {/* FEATURES */}
//       <section id="features" className="py-20 bg-gradient-to-br from-blue-50 to-pink-50 dark:bg-gray-800">
//         <h2 className="text-4xl font-bold text-center mb-16">
//           Features
//         </h2>

//         <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10 px-6">
//           {[
//             { title: "Connect", text: "Meet people in real time." },
//             { title: "Share", text: "Post thoughts instantly." },
//             { title: "Discover", text: "Find what matters to you." },
//           ].map((f) => (
//             <div
//               key={f.title}
//               className="bg-white dark:bg-gray-700 p-8 rounded-xl shadow-xl text-center hover:scale-105 transition"
//             >
//               <h3 className="text-2xl font-bold mb-4">{f.title}</h3>
//               <p className="text-gray-600 dark:text-gray-300">{f.text}</p>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* ABOUT */}
//       <section id="about" className="py-20 bg-white dark:bg-gray-900">
//         <div className="max-w-4xl mx-auto text-center px-6">
//           <h2 className="text-4xl font-bold mb-6">About SuperX</h2>
//           <p className="text-xl text-gray-600 dark:text-gray-300">
//             SuperX blends social networking and dating into one powerful
//             real-time platform.
//           </p>
//         </div>
//       </section>

//       {/* FOOTER */}
//       <footer className="py-8 text-center text-gray-500 dark:text-gray-400 border-t">
//         © {new Date().getFullYear()} SuperX. All rights reserved.
//       </footer>
//     </div>
//   );
// };

// export default Landing;


import { useEffect } from "react";
import { useAuth } from "../contexts/AuthContext";
import { Navigate, Link } from "react-router-dom";
import "../index.css";
import "./Landing.css";

const Landing = () => {
  const { user, loading } = useAuth();

  if (loading) return null;
  if (user) return <Navigate to="/feed" replace />;

  useEffect(() => {
    const theme = localStorage.getItem("theme");
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    }
  }, []);

  return (
    <div className="landing-root">

      {/* NAVBAR */}
      <nav className="landing-navbar">
        <div className="navbar-container">
          <div className="navbar-brand">
            <img src="/logo.png" alt="SuperX" />
            <span>SuperX</span>
          </div>

          <div className="navbar-links">
            <a href="#home">Home</a>
            <a href="#features">Features</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section id="home" className="hero-section">
        <div className="hero-overlay" />

        <div className="hero-content">
          <h1 className="hero-title">SuperX</h1>

          <p className="hero-subtitle">
            Discover connections that matter. Real-time. Real people.
          </p>

          <div className="hero-buttons">
            <Link to="/auth">
              <button className="btn-primary">Get Started</button>
            </Link>

            <Link to="/auth">
              <button className="btn-secondary">Sign In</button>
            </Link>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="features-section">
        <h2 className="section-title">Features</h2>

        <div className="features-grid">
          {[
            { title: "Connect", text: "Meet people in real time." },
            { title: "Share", text: "Post thoughts instantly." },
            { title: "Discover", text: "Find what matters to you." },
          ].map(f => (
            <div key={f.title} className="feature-card">
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="about-section">
        <h2 className="section-title">About SuperX</h2>
        <p>
          SuperX blends social networking and dating into one powerful
          real-time platform.
        </p>
      </section>

      {/* FOOTER */}
      <footer className="landing-footer">
        © {new Date().getFullYear()} SuperX. All rights reserved.
      </footer>
    </div>
  );
};

export default Landing;
