import { createFileRoute } from "@tanstack/react-router";
import { RolePage, roleHead } from "@/components/role-page";

export const Route = createFileRoute("/en/for/marketing-revops")({
  head: () => roleHead("en", "revops"),
  component: () => <RolePage lang="en" role="revops" />,
});
