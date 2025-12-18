import { createFileRoute } from "@tanstack/react-router"

export const Route = createFileRoute("/")({
  component: Home,
})

function Home() {
  return (
    <div className="p-4">
      <h1>🚀 TanStack Start App</h1>
      <p>Production-ready React web app</p>
    </div>
  )
}
