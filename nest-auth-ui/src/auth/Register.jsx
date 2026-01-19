import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { registerUser } from "./authService";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(""); // 👈 error state

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const submit = async () => {
    setError(""); // reset error

    try {
      const res = await registerUser({ email, password });

      // success
      login(res.data);
      navigate("/dashboard");

    } catch (err) {
      // backend error handling
      if (err.response) {
        setError(err.response.data.message);
      } else {
        setError("Something went wrong. Please try again.");
      }
    }
  };

  const loginHandler = () => {
    navigate("/login");
  };

  return (
    <>
      <button onClick={loginHandler}>Login</button>

      <h2>Register</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <input
        placeholder="Email"
        value={email}
        onChange={e => setEmail(e.target.value)}
      />

      <input
        placeholder="Password"
        type="password"
        value={password}
        onChange={e => setPassword(e.target.value)}
      />

      <button onClick={submit}>Register</button>
    </>
  );
}
