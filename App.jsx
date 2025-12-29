import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./Layout";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import Gallery from "./pages/Gallery";
import About from "./pages/About";
import Location from "./pages/Location";
import Reservations from "./pages/Reservations";

function AppRoutes() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <Layout currentPageName="Home">
            <Home />
          </Layout>
        }
      />
      <Route
        path="/menu"
        element={
          <Layout currentPageName="Menu">
            <Menu />
          </Layout>
        }
      />
      <Route
        path="/reservations"
        element={
          <Layout currentPageName="Reservations">
            <Reservations />
          </Layout>
        }
      />
      <Route
        path="/gallery"
        element={
          <Layout currentPageName="Gallery">
            <Gallery />
          </Layout>
        }
      />
      <Route
        path="/about"
        element={
          <Layout currentPageName="About">
            <About />
          </Layout>
        }
      />
      <Route
        path="/location"
        element={
          <Layout currentPageName="Location">
            <Location />
          </Layout>
        }
      />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter
      future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true,
      }}
    >
      <AppRoutes />
    </BrowserRouter>
  );
}
