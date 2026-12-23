import { readFile } from "node:fs/promises";
import { join } from "node:path";

export async function GET() {
  const filename = "Emre_Akbas_Resume_EN.pdf";
  const pdf = await readFile(join(process.cwd(), "app", "cv", filename));
  return new Response(pdf, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${filename}"`,
    },
  });
}
