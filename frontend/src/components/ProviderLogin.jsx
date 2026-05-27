import { useState } from "react";

function ProviderLogin() {

  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const handleSubmit = (e) => {

    e.preventDefault();

    alert("Provider Login Successful");
  };

  return (

    <form
      className="form"
      onSubmit={handleSubmit}
    >

      <h2>Provider Login</h2>

      <input
        type="email"
        placeholder="Provider Email"
        value={email}
        onChange={(e)=>setEmail(e.target.value)}
        required
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e)=>setPassword(e.target.value)}
        required
      />

      <button type="submit">
        Login
      </button>

    </form>
  );
}

export default ProviderLogin;
