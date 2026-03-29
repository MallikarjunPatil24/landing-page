import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/Button";
import Input from "../components/Input";
import "./Login.css";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="container">
      <div className="card">
        <h2>Signin to your PopX account</h2>
        <p>Lorem ipsum dolor sit amet</p>

        <Input
          type="email"
          placeholder="Enter email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <Input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <Button className="primary" disabled={!email || !password} onClick={() => navigate("/profile", { state: { name: "PopX User", email: email } })}>
          Login
        </Button>
      </div>
    </div>
  );
}
