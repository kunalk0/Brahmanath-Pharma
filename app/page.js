import dbModule from "../lib/db";
import Storefront from "../components/storefront";

export default function HomePage() {
  const { getProducts, siteContent } = dbModule;
  const products = getProducts();

  return <Storefront initialProducts={products} siteContent={siteContent} />;
}
