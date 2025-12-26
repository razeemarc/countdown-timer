import { json } from "@remix-run/node";
import { connectMongo } from "../server/db/mongo";

export async function loader() {
  await connectMongo();
  return json({ status: "Mongo connected successfully" });
}
