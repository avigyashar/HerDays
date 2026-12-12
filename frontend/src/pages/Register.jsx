import { Link } from "react-router-dom";
import AuthForm from "../components/AuthForm.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const fields = [
  { label: "Name", name: "name", maxLength: 80, autoComplete: "name" },
  { label: "Email", name: "email", type: "email", autoComplete: "email" },
  { label: "Password (8 characters or more)", name: "password", type: "password", minLength: 8, autoComplete: "new-password" },
];

export default function Register() {
  const { register } = useAuth();
  return (
    <>
      <AuthForm title="Create your account" action="Create account" fields={fields} submit={register}>
        <label className="check">
          <input type="checkbox" name="acceptedTerms" required />
          <span>I accept the <Link to="/terms" target="_blank">terms and conditions</Link></span>
        </label>
      </AuthForm>
      <p>Have an account? <Link to="/login">Log in</Link></p>
    </>
  );
}
