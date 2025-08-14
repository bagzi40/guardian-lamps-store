import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    const storedUser = JSON.parse(localStorage.getItem("guardianUser"));
    if(storedUser && storedUser.email === email && storedUser.password === password){
      navigate("/products");
    } else {
      setError("Invalid credentials");
    }
  };

  return (
    <div style={{padding:"20px"}}>
      <h2>Login</h2>
      {error && <p style={{color:"red"}}>{error}</p>}
      <form onSubmit={handleLogin} style={{display:"flex", flexDirection:"column", maxWidth:"400px", gap:"8px"}}>
        <input placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} required />
        <input placeholder="Password" type="password" value={password} onChange={(e)=>setPassword(e.target.value)} required />
        <button type="submit">Login</button>
      </form>
    </div>
  );
}
