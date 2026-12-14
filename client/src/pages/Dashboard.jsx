
import {
  Package,
  TrendingDown,
  Bell,
  Wallet,
  Plus,
  ArrowDownRight,
  ArrowUpRight,
  Search,
  MoreHorizontal
} from "lucide-react";

const stats = [
  {
    title: "Tracked Products",
    value: "24",
    change: "+3 this month",
    icon: Package
  },
  {
    title: "Price Drops",
    value: "08",
    change: "Across your products",
    icon: TrendingDown
  },
  {
    title: "Active Alerts",
    value: "05",
    change: "2 new notifications",
    icon: Bell
  },
  {
    title: "Potential Savings",
    value: "₹4,250",
    change: "If targets are reached",
    icon: Wallet
  }
];

const products = [
  {
    name: "Sony WH-1000XM5",
    store: "Amazon",
    current: "₹24,990",
    target: "₹21,000",
    change: "-12.5%",
    status: "Price dropped"
  },
  {
    name: "Apple AirPods Pro 2",
    store: "Amazon",
    current: "₹19,900",
    target: "₹17,000",
    change: "-5.2%",
    status: "Tracking"
  },
  {
    name: "Samsung Galaxy Watch",
    store: "Flipkart",
    current: "₹18,499",
    target: "₹15,000",
    change: "+2.1%",
    status: "Price increased"
  }
];

export default function Dashboard() {
  return (
    <div className="dashboard">
      <header className="topbar">
        <div>
          <p className="eyebrow">OVERVIEW</p>
          <h1>Dashboard</h1>
          <p className="muted">Track prices. Save smarter.</p>
        </div>

        <div className="topbar-actions">
          <button className="icon-button">
            <Bell size={19} />
          </button>
          <div className="avatar">P</div>
        </div>
      </header>

      <section className="welcome-row">
        <div>
          <h2>Welcome back!</h2>
          <p>Here's what's happening with your tracked products.</p>
        </div>

        <button className="primary-button">
          <Plus size={18} />
          Add Product
        </button>
      </section>

      <section className="stats-grid">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <article className="stat-card" key={stat.title}>
              <div className="stat-top">
                <span>{stat.title}</span>
                <Icon size={20} />
              </div>
              <h2>{stat.value}</h2>
              <p>{stat.change}</p>
            </article>
          );
        })}
      </section>

      <section className="products-section">
        <div className="section-heading">
          <div>
            <h2>Tracked Products</h2>
            <p>Monitor your favourite products.</p>
          </div>

          <button className="secondary-button">
            View all
          </button>
        </div>

        <div className="table-toolbar">
          <div className="search-box">
            <Search size={17} />
            <input placeholder="Search products..." />
          </div>
        </div>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>PRODUCT</th>
                <th>STORE</th>
                <th>CURRENT PRICE</th>
                <th>TARGET PRICE</th>
                <th>CHANGE</th>
                <th>STATUS</th>
                <th></th>
              </tr>
            </thead>

            <tbody>
              {products.map((product) => (
                <tr key={product.name}>
                  <td className="product-name">
                    {product.name}
                  </td>
                  <td>{product.store}</td>
                  <td>{product.current}</td>
                  <td>{product.target}</td>
                  <td className={
                    product.change.startsWith("-")
                      ? "positive"
                      : "negative"
                  }>
                    {product.change.startsWith("-")
                      ? <ArrowDownRight size={15} />
                      : <ArrowUpRight size={15} />}
                    {product.change}
                  </td>
                  <td>
                    <span className="status-pill">
                      {product.status}
                    </span>
                  </td>
                  <td>
                    <button className="icon-button">
                      <MoreHorizontal size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
