import { Suspense } from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar.jsx";
import Footer from "./Footer.jsx";

export default function Layout() {
  return (
    <>
      <Navbar />
      <main><Suspense fallback={<p>Loading page...</p>}><Outlet /></Suspense></main>
      <Footer />
    </>
  );
}
