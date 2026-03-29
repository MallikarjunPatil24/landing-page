import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Input from "../components/Input";
import Button from "../components/Button";
import "./Signup.css";

export default function Signup() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    company: "",
    agency: "yes",
  });

  return (
    <div className="container">
      <div className="card signup-card">
        <h2>Create your PopX account</h2>

        <Input placeholder="Full Name*" value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} />
        <Input placeholder="Phone number*" value={form.phone} onChange={(e) => setForm({...form, phone: e.target.value})} />
        <Input placeholder="Email address*" type="email" value={form.email} onChange={(e) => setForm({...form, email: e.target.value})} />
        <Input placeholder="Password*" type="password" value={form.password} onChange={(e) => setForm({...form, password: e.target.value})} />
        <Input placeholder="Company name" value={form.company} onChange={(e) => setForm({...form, company: e.target.value})} />

        <div className="radio-group">
          <p>Are you an Agency?</p>
          <label>
            <input type="radio" name="agency" checked={form.agency === "yes"} onChange={() => setForm({...form, agency: "yes"})} /> Yes
          </label>
          <label>
            <input type="radio" name="agency" checked={form.agency === "no"} onChange={() => setForm({...form, agency: "no"})} /> No
          </label>
        </div>

        <Button
          className="primary"
          onClick={() => navigate("/profile", { state: { name: form.name, email: form.email } })}
        >
          Create Account
        </Button>
      </div>
    </div>
  );
}
