import { promises as fs } from "fs";
import path from "path";

export const updateComponent = async (type: string, value: string) => {
  const filePath = path.join(process.cwd(), "user.json");
  const data = await fs.readFile(filePath, "utf-8");
  const json = JSON.parse(data);

  if (value.includes("header")) json[type].header = value;
  if (value.includes("footer")) json[type].footer = value;
  if (value.includes("shop")) json[type].shop = value;
  if (value.includes("singleProductTab")) json[type].product_tab = value;
  if (value.includes("product")) json[type].product = value;
  if (value.includes("cart")) json[type].cart = value;

  await fs.writeFile(filePath, JSON.stringify(json, null, 2));
  return json[type];
};

export default updateComponent;
