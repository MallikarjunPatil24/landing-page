import { useNavigate } from "react-router-dom";
import Button from "../components/Button";
import "./Landing.css";

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="landing-container">
      <div className="landing-card">
        <div className="logo-badge">PopX Free</div>
        <h1 className="landing-title">Create Without Limits</h1>
        <p className="landing-subtitle">
          Your ultimate workflow dashboard is now fully unlocked. No sign-up, no subscription, 100% free forever.
        </p>

        <Button className="primary-cta" onClick={() => navigate("/profile")}>
          Launch Workspace
        </Button>
        
        <div className="features-list">
          <span className="feature-item">✓ Instant Access</span>
          <span className="feature-item">✓ No Card Required</span>
          <span className="feature-item">✓ All Features Unlocked</span>
        </div>
      </div>
    </div>
  );
}
