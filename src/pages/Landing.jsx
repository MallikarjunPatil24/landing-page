import { useNavigate } from "react-router-dom";
import Button from "../components/Button";
import "./Landing.css";

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <div className="card">
        <h2>Welcome to PopX</h2>
        <p>Lorem ipsum dolor sit amet</p>

        <Button className="primary" onClick={() => navigate("/signup")}>
          Create Account
        </Button>

        <Button
          className="secondary"
          onClick={() => navigate("/login")}
        >
          Already Registered? Login
        </Button>
      </div>
    </div>
  );
}
