import { Link } from "react-router-dom";
import "./Welcome.css";

function Welcome() {
  return (
    <div className="welcome-page">
      <h1 className="welcome-title">Welcome to PopX</h1>

      <p className="welcome-text">
        Lorem ipsum dolor sit amet,
        <br />
        consectetur adipiscing elit,
      </p>

      <Link to="/signup" className="btn btn-primary">
        Create Account
      </Link>

      <Link to="/login" className="btn btn-secondary">
        Already Registered? Login
      </Link>
    </div>
  );
}

export default Welcome;