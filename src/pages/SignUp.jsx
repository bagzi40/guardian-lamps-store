import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const [formData, setFormData] = useState({
    firstName: "", lastName:"", phone:"", email:"", password:"", confirmPassword:""
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if(formData.password !== formData.confirmPassword){
      setError("Passwords do not match!");
      return;
    }
    localStorage.setItem("guardianUser", JSON.stringify(formData));
    navigate("/login");
  };

  return (
    <div style={{padding:"20px"}}>
      <h2>Signup</h2>
      {error && <p style={{color:"red"}}>{error}</p>}
      <form onSubmit={handleSubmit} style={{display:"flex", flexDirection:"column", maxWidth:"400px", gap:"8px"}}>
        <input placeholder="First Name" name="firstName" value={formData.firstName} onChange={handleChange} required />
        <input placeholder="Last Name" name="lastName" value={formData.lastName} onChange={handleChange} required />
        <input placeholder="Phone" name="phone" value={formData.phone} onChange={handleChange} required />
        <input placeholder="Email" name="email" type="email" value={formData.email} onChange={handleChange} required />
        <input placeholder="Password" name="password" type="password" value={formData.password} onChange={handleChange} required />
        <input placeholder="Confirm Password" name="confirmPassword" type="password" value={formData.confirmPassword} onChange={handleChange} required />
        <button type="submit">Sign Up</button>
      </form>
    </div>
  );
}
