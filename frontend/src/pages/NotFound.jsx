import { Link } from "react-router-dom";
import EmptyState from "../components/ui/EmptyState.jsx";

export default function NotFound() {
  return (
    <div className="text-center">
      <h1>404: Page not found</h1>
      <EmptyState>The page you are looking for does not exist.</EmptyState>
      <Link className="button" to="/">Back to home</Link>
    </div>
  );
}
