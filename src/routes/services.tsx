import { createFileRoute } from "@tanstack/react-router";
import { LandingPage } from "../components/LandingPage";

export const Route = createFileRoute("/services")({
  component: ServicesPage,
});

function ServicesPage() {
  return <LandingPage title="Services" />;
}
