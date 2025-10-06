import type { User } from "./user";

export type Product = {
  id: number;
  name: string;
  price: number;
  ownerId: User["id"];
};
