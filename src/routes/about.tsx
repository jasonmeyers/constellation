import { createFileRoute } from "@tanstack/react-router";
import { LandingPage } from "../components/LandingPage";

export const Route = createFileRoute("/about")({
  component: AboutPage,
});

function AboutPage() {
  return <LandingPage title="About" />;
}
