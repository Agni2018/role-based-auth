"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function AdminDashboard() {
  const router = useRouter();

  // 🔐 Protect admin route
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      router.replace("/"); // not logged in → login page
      return;
    }

    // (Optional but recommended) Role check
    try {
      const payload = JSON.parse(atob(token.split(".")[1]));
      if (payload.role !== "ADMIN") {
        router.replace("/"); // non-admin blocked
      }
    } catch {
      router.replace("/");
    }
  }, [router]);

  // 🚪 Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    router.replace("/");
  };

  return (
    <div className="dash">
      <h1>Admin Dashboard</h1>
      <p>Welcome, Admin</p>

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
