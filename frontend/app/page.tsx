"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type Role = "USER" | "ADMIN";

type FormState = {
  name: string;
  email: string;
  password: string;
};

export default function Page() {
  const router = useRouter();
  const [isLogin, setIsLogin] = useState<boolean>(true);

  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    password: "",
  });

  /* ---------- Handlers ---------- */
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const submitForm = async () => {
    if (!form.name || !form.password || (!isLogin && !form.email)) {
      alert("Please fill all required fields");
      return;
    }

    const url = isLogin
      ? "http://localhost:5000/api/auth/login"
      : "http://localhost:5000/api/auth/register";

    const body = isLogin
      ? { name: form.name, password: form.password }
      : form;

    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const data: {
        message: string;
        role?: Role;
        token?: string;
      } = await res.json();

      if (!res.ok) {
        alert(data.message || "Operation failed");
        return;
      }

      alert(data.message);

      // ✅ Save JWT & redirect
      if (isLogin && data.token && data.role) {
        localStorage.setItem("token", data.token);
        router.push(data.role === "ADMIN" ? "/admin" : "/user");

      }

    } catch (error) {
      console.error(error);
      alert("Server error. Please try again.");
    }
  };

  /* ---------- UI ---------- */
  return (
    <div className="card">
      <h2>{isLogin ? "Login" : "Register"}</h2>

      {/* Username */}
      <label htmlFor="name">Username</label>
      <input
        id="name"
        name="name"
        value={form.name}
        onChange={handleChange}
      />

      {/* Email (only in register) */}
      {!isLogin && (
        <>
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            value={form.email}
            onChange={handleChange}
          />
        </>
      )}

      {/* Password */}
      <label htmlFor="password">Password</label>
      <input
        type="password"
        id="password"
        name="password"
        value={form.password}
        onChange={handleChange}
      />

      <button onClick={submitForm}>
        {isLogin ? "Login" : "Register"}
      </button>

      <p
        onClick={() => {
          setIsLogin(!isLogin);
          setForm({ name: "", email: "", password: "" });
        }}
        className="toggle"
      >
        {isLogin ? "Switch to Register" : "Switch to Login"}
      </p>


      <style jsx>{`
        .card {
          width: 380px;
          background: rgba(255, 255, 255, 0.12);
          backdrop-filter: blur(12px);
          padding: 30px;
          border-radius: 15px;
          box-shadow: 0 0 40px rgba(0, 0, 0, 0.5);
          text-align: center;
        }

        label {
          display: block;
          text-align: left;
          margin: 10px 0 5px 0;
          color: white;
          font-weight: 500;
        }

        input
        ,select {
          width: 100%;
          padding: 12px;
          margin-bottom: 10px;
          border-radius: 8px;
          border: none;
          background: rgba(255, 255, 255, 0.2);
          color: white;
        }

        button {
          width: 100%;
          padding: 12px;
          border-radius: 8px;
          border: none;
          background: #00c6ff;
          font-weight: bold;
          cursor: pointer;
        }

        button:hover {
          background: #0072ff;
        }

        .toggle {
          margin-top: 10px;
          cursor: pointer;
          color: #00c6ff;
        }
      `}</style>
    </div>
  );
}
