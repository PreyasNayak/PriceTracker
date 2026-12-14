
import {
  LayoutDashboard,
  Package,
  TrendingUp,
  Bell,
  Settings,
  LogOut,
  ShoppingBag
} from "lucide-react";

const menuItems = [
  { name: "Overview", icon: LayoutDashboard },
  { name: "My Products", icon: Package },
  { name: "Price History", icon: TrendingUp },
  { name: "Notifications", icon: Bell }
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon">
          <ShoppingBag size={22} />
        </div>
        <span>PriceTracker</span>
      </div>

      <div className="sidebar-label">WORKSPACE</div>

      <nav className="sidebar-nav">
        {menuItems.map((item, index) => {
          const Icon = item.icon;

          return (
            <button
              key={item.name}
              className={`nav-item ${index === 0 ? "active" : ""}`}
            >
              <Icon size={19} />
              <span>{item.name}</span>
              {item.name === "Notifications" && (
                <span className="notification-count">2</span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <div className="sidebar-label">PREFERENCES</div>

        <button className="nav-item">
          <Settings size={19} />
          <span>Settings</span>
        </button>

        <div className="profile-card">
          <div className="profile-avatar">P</div>
          <div className="profile-info">
            <strong>Preyas</strong>
            <span>Free Account</span>
          </div>
          <button className="logout-button" title="Logout">
            <LogOut size={17} />
          </button>
        </div>
      </div>
    </aside>
  );
}
