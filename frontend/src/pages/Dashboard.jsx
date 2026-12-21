import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
  const { user } = useAuth();
  return (
    <div className="page">
      <h2>Hello, {user.name}</h2>
      <p className="muted">Email: {user.email} | Role: {user.role}</p>
      <p>Your roadmap and tasks will appear here.</p>
    </div>
  );
}