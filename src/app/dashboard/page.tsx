import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Application dashboard with key metrics and recent activity.",
};

const stats = [
  { label: "Total Users", value: "12,847", change: "+14.2%", up: true },
  { label: "Revenue", value: "$48,290", change: "+8.1%", up: true },
  { label: "Active Sessions", value: "1,429", change: "-2.4%", up: false },
  { label: "Conversion Rate", value: "3.24%", change: "+0.8%", up: true },
];

const recentActivity = [
  { id: 1, action: "New user registered", user: "alice@example.com", time: "2 minutes ago" },
  { id: 2, action: "Payment received", user: "bob@example.com", time: "15 minutes ago" },
  { id: 3, action: "Support ticket opened", user: "charlie@example.com", time: "1 hour ago" },
  { id: 4, action: "Feature flag toggled", user: "admin@example.com", time: "3 hours ago" },
  { id: 5, action: "Deployment completed", user: "ci@github.com", time: "5 hours ago" },
];

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-10">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-[var(--muted-foreground)] text-sm mt-1">
          Overview of key metrics and recent activity.
        </p>
      </div>

      {/* Stats grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {stats.map((stat) => (
          <div key={stat.label} className="p-5 rounded-xl border">
            <p className="text-sm text-[var(--muted-foreground)]">{stat.label}</p>
            <p className="text-2xl font-bold mt-1">{stat.value}</p>
            <p
              className={`text-sm mt-1 ${
                stat.up ? "text-green-500" : "text-red-500"
              }`}
            >
              {stat.change} vs last month
            </p>
          </div>
        ))}
      </div>

      {/* Recent activity */}
      <div className="rounded-xl border">
        <div className="p-5 border-b">
          <h2 className="font-semibold">Recent Activity</h2>
        </div>
        <div className="divide-y">
          {recentActivity.map((item) => (
            <div key={item.id} className="p-4 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">{item.action}</p>
                <p className="text-xs text-[var(--muted-foreground)]">{item.user}</p>
              </div>
              <span className="text-xs text-[var(--muted-foreground)] whitespace-nowrap ml-4">
                {item.time}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
