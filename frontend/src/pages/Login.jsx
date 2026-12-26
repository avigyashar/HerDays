import { Link } from "react-router-dom";
import AuthForm from "../components/auth/AuthForm.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const fields = [
  { label: "Email", name: "email", type: "email", autoComplete: "email" },
  { label: "Password", name: "password", type: "password", autoComplete: "current-password" },
];

export default function Login() {
  const { login } = useAuth();
  return (
    <>
      <AuthForm title="Log in" action="Log in" fields={fields} submit={login} />
      <p>New here? <Link to="/register">Create an account</Link></p>
    </>
  );
}
