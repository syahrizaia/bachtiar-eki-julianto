import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
    index("routes/home.tsx"),
    route("skills", "pages/skills.tsx"),
    route("projects", "pages/projects.tsx"),
    route("about", "pages/about.tsx"),
    route("contact", "pages/contact.tsx"),
] satisfies RouteConfig;
