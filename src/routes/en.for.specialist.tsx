import { createFileRoute } from "@tanstack/react-router";
import { RolePage, roleHead } from "@/components/role-page";

export const Route = createFileRoute("/en/for/specialist")({
  head: () => roleHead("en", "specialist"),
  component: () => <RolePage lang="en" role="specialist" />,
});
