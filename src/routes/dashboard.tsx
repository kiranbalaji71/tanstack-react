import { getStats } from "@/server/api";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/dashboard")({
  loader: async () => {
    return await getStats();
  },
  component: Dashboard,
});

function Dashboard() {
  const data = Route.useLoaderData();

  return (
    <div className="p-4">
      <h2>Stats</h2>
      <p>Users: {data.users}</p>
      <p>Revenue: ₹{data.revenue}</p>
    </div>
  );
}
