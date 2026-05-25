import type { Route } from "./+types/home";
import LandingPage from "../pages/landing-page";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Bachtiar - Personal Portofolio" },
    { name: "description", content: "Bachtiar - Personal Portofolio" },
  ];
}

export default function Home() {
  return <LandingPage />;
}
