// Comprobaciones propias de Al Norte (R3): precios con el euro detrás y coma decimal.
import fs from "node:fs";
import path from "node:path";

export default function (raiz) {
  const lineas = fs.readFileSync(path.join(raiz, "index.html"), "utf8").split(/\r?\n/);
  const errores = [];
  lineas.forEach((l, i) => {
    const t = l.replace(/<[^>]+>/g, " ");
    if (/\d+\.\d{1,2}\s*€/.test(t)) errores.push(`index.html:${i + 1}: precio con punto decimal (va con coma, 12,50 €)`);
    if (/€\s*\d/.test(t)) errores.push(`index.html:${i + 1}: euro delante de la cifra (va detrás, 12,50 €)`);
    if (/\d€/.test(t)) errores.push(`index.html:${i + 1}: falta el espacio entre la cifra y el euro`);
  });
  if (!fs.existsSync(path.join(raiz, "assets", "Carta Al Norte Esp-Eng.pdf"))) errores.push("Falta assets/Carta Al Norte Esp-Eng.pdf, que enlaza la sección Carta");
  return { errores, avisos: [] };
}
