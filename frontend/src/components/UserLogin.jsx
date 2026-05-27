
import { useState } from "react";

function UserLogin() {

  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const handleSubmit = (e) => {

    e.preventDefault();

    alert("User Login Successful");
  };

  return (

    <form
      className="form"
      onSubmit={handleSubmit}
    >

      <h2>User Login</h2>

      <input
        type="email"
        placeholder="User Email"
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

export default UserLogin;

