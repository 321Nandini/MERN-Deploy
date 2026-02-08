import { Routes, Route, Navigate, Outlet } from "react-router-dom";
import { Suspense, lazy } from "react";

import Navbar from "./components/layout/Navbar";
import Sidebar from "./components/layout/Sidebar";
import Feed from "./components/post/Feed";
import Card from "./components/ui/Card";
import ChatPage from "./pages/ChatPage";
import ProfileSection from "./pages/ProfileSection";
import Auth from "./pages/Auth";
import Landing from "./pages/Landing";
import PrivateRoute from "./components/auth/PrivateRoute";
import PublicRoute from "./components/auth/PublicRoute";
import { PostsProvider } from "./contexts/PostsContext";
import { AuthProvider } from "./contexts/AuthContext";

const CreatePost = lazy(() => import("./pages/CreatePost"));

const Layout = () => (
  <div className="app">
    <Navbar />
    <Outlet />
  </div>
);

const App = () => {
  return (
    <PostsProvider>
      <Routes>
        {/* Default
        <Route path="/" element={<Navigate to="/feed" replace />} /> */}

        {/* Default */}
        <Route path="/" element={<Landing/>} />

        {/* 🔓 Public */}
       
          <Route path="/auth" element={<Auth />} />


       

        {/* 🔐 Private */}
        <Route element={<PrivateRoute />}>
          <Route element={<Layout />}>
            <Route
              path="/feed"
              element={
                <div className="main-container">
                  <Sidebar />
                  <main className="content">
                    <Feed />
                  </main>
                  <aside className="right-sidebar">
                    <Card variant="small" />
                  </aside>
                </div>
              }
            />
            <Route
              path="/create"
              element={
                <Suspense fallback={<div>Loading...</div>}>
                  <CreatePost />
                </Suspense>
              }
            />
            <Route path="/chat" element={<ChatPage />} />
            <Route path="/profile" element={<ProfileSection />} />
          </Route>
        </Route>
      </Routes>
    </PostsProvider>
  );
};

export default App;
