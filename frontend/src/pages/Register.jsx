import { Link } from "react-router-dom";
import AuthForm from "../components/auth/AuthForm.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const fields = [
  { label: "Name", name: "name", maxLength: 80, autoComplete: "name" },
  { label: "Email", name: "email", type: "email", autoComplete: "email" },
  { label: "Password (8+ characters, a letter and a number)", name: "password", type: "password", minLength: 8, pattern: "(?=.*[A-Za-z])(?=.*\\d).{8,}", title: "At least 8 characters with a letter and a number", autoComplete: "new-password" },
];

export default function Register() {
  const { register } = useAuth();
  return (
    <>
      <AuthForm title="Create your account" action="Create account" fields={fields} submit={register} picture>
        <label className="check">
          <input type="checkbox" name="acceptedTerms" required />
          <span>I accept the <Link to="/terms" target="_blank">terms and conditions</Link></span>
        </label>
      </AuthForm>
      <p>Have an account? <Link to="/login">Log in</Link></p>
    </>
  );
}
