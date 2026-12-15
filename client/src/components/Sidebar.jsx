import { NavLink, useNavigate } from "react-router-dom";
import { LayoutDashboard, Package, Bell, LogOut, ShoppingBag } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const links = [
  { to: "/", label: "Overview", icon: LayoutDashboard, end: true },
  { to: "/products", label: "My Products", icon: Package },
  { to: "/notifications", label: "Notifications", icon: Bell }
];

export default function Sidebar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/login", { replace: true });
    } catch {
      navigate("/login", { replace: true });
    }
  };

  return (
    <aside className="sidebar">
      <NavLink to="/" className="brand">
        <span className="brand-icon"><ShoppingBag size={21}/></span>
        <span>PriceTracker</span>
      </NavLink>
      <p className="sidebar-label">WORKSPACE</p>
      <nav className="sidebar-nav">
        {links.map(({to,label,icon:Icon,end}) => (
          <NavLink key={to} to={to} end={end} className={({isActive}) => `nav-item ${isActive ? "active" : ""}`}>
            <Icon size={18}/><span>{label}</span>
          </NavLink>
        ))}
      </nav>
      <div className="sidebar-bottom">
        <p className="sidebar-label">ACCOUNT</p>
        <div className="profile-card">
          <div className="profile-avatar">{user?.name?.[0]?.toUpperCase() || "U"}</div>
          <div className="profile-info"><strong>{user?.name || "Account"}</strong><span>{user?.email || ""}</span></div>
          <button className="logout-button" onClick={handleLogout} title="Log out"><LogOut size={17}/></button>
        </div>
      </div>
    </aside>
  );
}
