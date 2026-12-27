import { createFileRoute } from "@tanstack/react-router";
import { RolePage, roleHead } from "@/components/role-page";

export const Route = createFileRoute("/for-vem/marknad-revops")({
  head: () => roleHead("sv", "revops"),
  component: () => <RolePage lang="sv" role="revops" />,
});
