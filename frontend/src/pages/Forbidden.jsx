import { Link } from "react-router-dom";
import EmptyState from "../components/ui/EmptyState.jsx";

export default function Forbidden() {
  return (
    <div className="text-center">
      <h1>403: Access denied</h1>
      <EmptyState>Your account does not have permission to open this page.</EmptyState>
      <Link className="button" to="/dashboard">Back to dashboard</Link>
    </div>
  );
}
