import { createBrowserRouter } from "react-router-dom";
import Layout from "./Layout";
import SliderProduct from "./component/sliderProduct";
import ProductCard from "./component/productCard";
import CategoryCard from "./component/categoryCard";
import Footer from "./component/footer";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { path: "", element: <SliderProduct /> },
      {
        path: "product",
        element: <ProductCard />,
      },
      {
        path: "category",
        element: <CategoryCard />,
      },
      {
        path: "contact",
        element: <Footer />,
      },
    ],
  },
]);
export default router;
