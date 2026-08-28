import content from "@/data/content.json";
import type { LoaderFunctionArgs } from "react-router-dom";

export const loadProductById = async ({ params }: LoaderFunctionArgs) => {
  const product = (content as any)?.products?.find(
    (p: any) => p?.id === parseInt(params?.productId || "0")
  );
  return { product };
};
