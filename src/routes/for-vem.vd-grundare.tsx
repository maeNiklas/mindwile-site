import { createFileRoute } from "@tanstack/react-router";
import { RolePage, roleHead } from "@/components/role-page";

export const Route = createFileRoute("/for-vem/vd-grundare")({
  head: () => roleHead("sv", "ceo"),
  component: () => <RolePage lang="sv" role="ceo" />,
});
