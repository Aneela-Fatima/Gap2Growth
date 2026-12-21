import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="hero">
      <h1>Close your skill gap. Grow with a roadmap made for you.</h1>
      <p>Gap2Growth gives you the right task at the right time and checks that you really learned it.</p>
      <Link to="/signup" className="btn">Get started</Link>
    </div>
  );
}