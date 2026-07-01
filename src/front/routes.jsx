import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
} from "react-router-dom";
import { Layout } from "./pages/Layout";
import { Home } from "./pages/Home";
import { Signup } from "./pages/Signup";
import { Private } from "./pages/Private";
import { Single } from "./pages/Single";
import { Demo } from "./pages/Demo";

export const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<Layout />} errorElement={<h1>Not found!</h1>}>
      <Route index element={<Home />} />
      <Route path="home" element={<Home />} />
      <Route path="login" element={<Home />} />
      <Route path="signup" element={<Signup />} />
      <Route path="private" element={<Private />} />
      <Route path="demo" element={<Demo />} />
      <Route path="single/:theId" element={<Single />} />
    </Route>
  )
);