import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/lunch-learn")({
  component: () => <Outlet />,
});
