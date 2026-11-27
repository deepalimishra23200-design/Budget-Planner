import { Routes, Route, Navigate } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Budget from "./pages/Budget";
import Expenses from "./pages/Expenses";
import Dashboard from "./pages/Dashboard";
import AllExpenses from "./pages/AllExpenses";
import AllBudgets from "./pages/AllBudgets";
import WeeklyReport from "./pages/WeeklyReport";
import Products from "./pages/Products";
import ThemeSelector from "./components/ThemeSelector";
import Admin from "./pages/Admin";

function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token");

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

function AdminRoute({ children }) {
  const token = localStorage.getItem("token");
  let user;

  try {
    user = JSON.parse(localStorage.getItem("user"));
  } catch {
    user = null;
  }

  if (!token) return <Navigate to="/login" replace />;
  if (user?.role !== "admin") return <Navigate to="/" replace />;

  return children;
}

function App() {
  return (
    <>
      <ThemeSelector />
      <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/products" element={<Products />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route
        path="/admin"
        element={
          <AdminRoute>
            <Admin />
          </AdminRoute>
        }
      />

      <Route
        path="/budget"
        element={
          <ProtectedRoute>
            <Budget />
          </ProtectedRoute>
        }
      />

      <Route
        path="/expenses"
        element={
          <ProtectedRoute>
            <Expenses />
          </ProtectedRoute>
        }
      />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard key="dashboard" />
          </ProtectedRoute>
        }
      />

      <Route
        path="/all-expenses"
        element={
          <ProtectedRoute>
            <AllExpenses />
          </ProtectedRoute>
        }
      />

      <Route
        path="/all-budgets"
        element={
          <ProtectedRoute>
            <AllBudgets />
          </ProtectedRoute>
        }
      />

      <Route
        path="/weekly-report"
        element={
          <ProtectedRoute>
            <WeeklyReport />
          </ProtectedRoute>
        }
      />

      <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default App;
