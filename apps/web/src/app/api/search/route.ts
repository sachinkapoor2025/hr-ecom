import { searchStorefrontProducts } from "@/lib/product-loader";

export async function GET(request: Request) {
  const query = new URL(request.url).searchParams.get("q") ?? "";
  if (query.trim().length < 2) {
    return Response.json({ suggestions: [] });
  }
  const suggestions = searchStorefrontProducts(query)
    .slice(0, 6)
    .map((product) => ({ name: product.name, slug: product.slug, price: product.price }));
  return Response.json({ suggestions });
}
