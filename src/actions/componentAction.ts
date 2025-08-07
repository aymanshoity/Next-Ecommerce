import { promises as fs } from "fs";
import path from "path";

export const updateComponent = async (email: string, value: string) => {
  const filePath = path.join(process.cwd(), "user.json");
  const data = await fs.readFile(filePath, "utf-8");
  const json = JSON.parse(data);

  if (!json[email]) {
    json[email] = {};
  }

  if(value.includes('header')) json[email].header = value;
  if(value.includes('footer')) json[email].footer = value;
  if(value.includes('shop')) json[email].shop = value;
  if(value.includes('singleProductTab')) json[email].product_tab = value;
  if(value.includes('product')) json[email].product = value;
  if(value.includes('cart')) json[email].cart = value;

  

  await fs.writeFile(filePath, JSON.stringify(json, null, 2));
  return json[email];
};

export default updateComponent;
