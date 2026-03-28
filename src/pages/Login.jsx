import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { validateLogin } from "../utils/validation";
import { useNavigate } from "react-router-dom";
import "../App.css";

export default function Login() {
  const [register, setRegister] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validateLogin(register, password);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      login({ register });
      navigate("/dashboard");
    }
  };

  return (
    <div className="login-container">
      <h2>Login</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Register Number"
          value={register}
          maxLength="10"
          onChange={(e) => {
            const value = e.target.value;
            if (/^\d*$/.test(value)) {   // allow only numbers
              setRegister(value);
            }
          }}
        />
        {errors.register && <p className="error">{errors.register}</p>}

        <input
          type="password"
          placeholder="Password"
          value={password}
          maxLength="10"
          onChange={(e) => setPassword(e.target.value)}
        />
        {errors.password && <p className="error">{errors.password}</p>}

        <button type="submit">Login</button>

      </form>
    </div>
  );
}