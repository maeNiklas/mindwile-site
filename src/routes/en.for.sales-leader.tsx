import { createFileRoute } from "@tanstack/react-router";
import { RolePage, roleHead } from "@/components/role-page";

export const Route = createFileRoute("/en/for/sales-leader")({
  head: () => roleHead("en", "sales"),
  component: () => <RolePage lang="en" role="sales" />,
});
