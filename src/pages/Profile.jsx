import { useLocation } from "react-router-dom";
import "./Profile.css";

export default function Profile() {
  const { state } = useLocation();
  const userName = state?.name || "Marry Doe";
  const userEmail = state?.email || "marry@email.com";

  return (
    <div className="container">
      <div className="card profile-card">
        <h3>Account Settings</h3>

        <div className="profile-info">
          <img
            src="https://i.pravatar.cc/100"
            alt="profile"
          />

          <div>
            <h4>{userName}</h4>
            <p>{userEmail}</p>
          </div>
        </div>

        <p className="desc">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit,
          sed diam nonumy eirmod tempor invidunt ut labore et dolore magna.
        </p>
      </div>
    </div>
  );
}
