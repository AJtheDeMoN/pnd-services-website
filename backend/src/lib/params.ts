import { Request } from "express";

// Express 5 types route params as `string | string[]` (to allow repeated wildcard
// segments). None of our routes use repeated params, so this always resolves to string.
export function param(req: Request, name: string): string {
  const value = req.params[name];
  return Array.isArray(value) ? value[0] : value;
}
