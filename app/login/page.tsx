"use client";
import { useState } from "react";
import { useInput } from "../../input";

export default function Login() {
  const [email, Email] = useInput("text");
  const [password, Password] = useInput("text");
  const [res, setRes] = useState("");

  const login = async (e: any) => {
    e.preventDefault();
    try {
      const response = await fetch("https://pastey.paas.juke.fr/auth/login", {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      if (response.status !== 200) return setRes(await response.text());

      const { access_token } = await response.json();
      localStorage.setItem("access_token", access_token);
      if (access_token) return setRes("Success");
    } catch (err: any) {
      setRes(err.message);
    }
  };
  return (
    <div>
      <h1>Login</h1>
      <hr />
      <form>
        email: {Email}
        <br />
        password: {Password}
        <br />
        <button onClick={login}>Go</button>
      </form>
      <h3>{res}</h3>
    </div>
  );
}
