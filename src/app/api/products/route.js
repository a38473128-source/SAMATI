import { connectDB } from "@/lib/mongodb";
import Product from "@/models/Product";

export async function GET() {
  await connectDB();

  const [arrivants, populars] = await Promise.all([
    Product.find({ isNew: true }).limit(8).lean(),
    Product.find({ isPopular: true }).limit(8).lean(),
  ]);

  return Response.json({
    arrivants,
    populars,
  });
}