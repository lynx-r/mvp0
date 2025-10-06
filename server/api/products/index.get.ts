import { listProducts } from "~~/shared/utils/abilities";

export default defineEventHandler(async (event) => {
  await authorize(event, listProducts);

  return "List Products";
});
