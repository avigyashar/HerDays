import { lazy } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/layout/Layout.jsx";
import ProtectedRoute from "./routes/ProtectedRoute.jsx";
import GuestRoute from "./routes/GuestRoute.jsx";
import RoleRoute from "./routes/RoleRoute.jsx";
import Landing from "./pages/Landing.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import NotFound from "./pages/NotFound.jsx";

const Dashboard = lazy(() => import("./pages/Dashboard.jsx"));
const Cycles = lazy(() => import("./pages/Cycles.jsx"));
const Symptoms = lazy(() => import("./pages/Symptoms.jsx"));
const Observances = lazy(() => import("./pages/Observances.jsx"));
const Articles = lazy(() => import("./pages/Articles.jsx"));
const Profile = lazy(() => import("./pages/Profile.jsx"));
const AddPicture = lazy(() => import("./pages/AddPicture.jsx"));
const Faq = lazy(() => import("./pages/Faq.jsx"));
const Terms = lazy(() => import("./pages/Terms.jsx"));
const Admin = lazy(() => import("./pages/Admin.jsx"));
const AdminUsers = lazy(() => import("./pages/AdminUsers.jsx"));
const AdminObservances = lazy(() => import("./pages/AdminObservances.jsx"));
const AdminSymptoms = lazy(() => import("./pages/AdminSymptoms.jsx"));
const AdminArticles = lazy(() => import("./pages/AdminArticles.jsx"));

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Landing />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/faq" element={<Faq />} />
        <Route element={<GuestRoute />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Route>
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/articles" element={<Articles />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/add-picture" element={<AddPicture />} />
          <Route path="/account" element={<Navigate to="/profile" replace />} />
          <Route element={<RoleRoute roles={["user"]} />}>
            <Route path="/cycles" element={<Cycles />} />
            <Route path="/symptoms" element={<Symptoms />} />
            <Route path="/observances" element={<Observances />} />
          </Route>
          <Route element={<RoleRoute roles={["admin"]} />}>
            <Route path="/admin" element={<Admin />} />
            <Route path="/admin/users" element={<AdminUsers />} />
            <Route path="/admin/observances" element={<AdminObservances />} />
            <Route path="/admin/symptoms" element={<AdminSymptoms />} />
            <Route path="/admin/articles" element={<AdminArticles />} />
          </Route>
        </Route>
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
