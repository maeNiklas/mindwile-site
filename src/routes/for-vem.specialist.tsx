import { createFileRoute } from "@tanstack/react-router";
import { RolePage, roleHead } from "@/components/role-page";

export const Route = createFileRoute("/for-vem/specialist")({
  head: () => roleHead("sv", "specialist"),
  component: () => <RolePage lang="sv" role="specialist" />,
});
