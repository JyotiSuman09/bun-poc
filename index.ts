import { serve } from "bun";
console.log("Hello via Bun!");
const PORT = 3000;

serve({
  port: PORT,
  fetch(request) { 
    return new Response("Hello World from Bun!");
    },
});