"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function UserDashboard() {
  const router = useRouter();

  // 🔐 Protect route
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.replace("/"); // redirect to login
    }
  }, [router]);

  // 🚪 Logout handler
  const handleLogout = () => {
    localStorage.removeItem("token"); // ❗ remove JWT
    router.replace("/");              // replace prevents back navigation
  };

  return (
    <div className="dash">
      <h1>User Dashboard</h1>
      <p>Welcome, User</p>

      <button onClick={handleLogout} className="logout">
        Logout
      </button>

      <style jsx>{`
        .dash {
          text-align: center;
        }

        .logout {
          margin-top: 20px;
          padding: 10px 20px;
          border: none;
          border-radius: 8px;
          background: #ff4d4f;
          color: white;
          font-weight: bold;
          cursor: pointer;
        }

        .logout:hover {
          background: #d9363e;
        }
      `}</style>
    </div>
  );
}
