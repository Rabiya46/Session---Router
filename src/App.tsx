import "./App.css";
import {
  createBrowserRouter,
  Navigate,
  RouterProvider,
} from "react-router-dom";
import MainLayout from "./layout/MainLayout";
import Home from "./pages/Home";
import About from "./pages/About";
import ApiLayout from "./layout/ApiLayout";
import Posts from "./pages/posts/Posts";
import InnerData from "./pages/posts/InnerData";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "/about", element: <About /> },
      {
        path: "/api",
        element: <ApiLayout />,
        children: [
          { index: true, element: <Navigate to="posts" replace /> },
          {
            path: "courses",
            element: <Posts />,
            children: [{ path: "material", children: [{ path: "courses" }] }],
          },
          { path: "courses/:id", element: <InnerData /> },
          { path: "comments", element: "Comments" },
          { path: "users", element: "Users" },
        ],
      },
    ],
  },
]);

const App = () => <RouterProvider router={router} />;

export default App;
