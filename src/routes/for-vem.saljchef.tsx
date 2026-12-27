import { createFileRoute } from "@tanstack/react-router";
import { RolePage, roleHead } from "@/components/role-page";

export const Route = createFileRoute("/for-vem/saljchef")({
  head: () => roleHead("sv", "sales"),
  component: () => <RolePage lang="sv" role="sales" />,
});
