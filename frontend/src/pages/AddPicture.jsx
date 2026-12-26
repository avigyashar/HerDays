import { Navigate } from "react-router-dom";
import AvatarUploader from "../components/profile/AvatarUploader.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export default function AddPicture() {
  const { user } = useAuth();
  if (user.avatar_path) return <Navigate to="/dashboard" replace />;
  return (
    <>
      <h1>Add your profile picture</h1>
      <p>Every account needs a picture. Add one to continue.</p>
      <AvatarUploader />
    </>
  );
}
