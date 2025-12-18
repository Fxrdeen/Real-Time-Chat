import { app } from "@/app/api/[[...slugs]]/route";
import { treaty } from "@elysiajs/eden";

// .api to enter /api prefix
export const client = treaty<typeof app>("localhost:3000").api;
