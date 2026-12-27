import { createFileRoute } from "@tanstack/react-router";
import { RolePage, roleHead } from "@/components/role-page";

export const Route = createFileRoute("/en/for/ceo-founder")({
  head: () => roleHead("en", "ceo"),
  component: () => <RolePage lang="en" role="ceo" />,
});
