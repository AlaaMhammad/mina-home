import { createBrowserRouter } from "react-router";
import LandingPage from "./pages/LandingPage";
import AppMain from "./AppMain";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import Contact from "./pages/Contact";

export const router = ((routes: any, opts: any = {}) => createBrowserRouter(routes, { basename: import.meta.env.BASE_URL, ...opts }))([
  {
    path: "/",
    element: <LandingPage />,
  },
  {
    path: "/app",
    element: <AppMain />,
  },
  {
    path: "/blog",
    element: <Blog />,
  },
  {
    path: "/blog/:slug",
    element: <BlogPost />,
  },
  {
    path: "/contact",
    element: <Contact />,
  },
]);
