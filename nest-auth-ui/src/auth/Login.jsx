import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { loginUser } from "./authService";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const submit = async () => {
    const res = await loginUser({ email, password });
    login(res.data);
    navigate("/dashboard");
  };

  const RegisterHandler = () => {
    navigate("/register");
  };

  return (
    <>

          <button onClick={RegisterHandler}>Register</button>
      <h2>Login</h2>
      <input placeholder="Email" onChange={e => setEmail(e.target.value)} />
      <input placeholder="Password" type="password" onChange={e => setPassword(e.target.value)} />
      <button onClick={submit}>Login</button>
    </>
  );
}
