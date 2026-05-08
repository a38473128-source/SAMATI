import { connectDB } from "@/lib/mongodb";
import Product from "@/models/Product";

export async function GET() {
  await connectDB();

  const data = await Product.aggregate([
    { $match: { isNew: true } },   // غير الجداد
    { $sample: { size: 9 } }       // 🔥 random 9 products
  ]);

  return Response.json(data);
}