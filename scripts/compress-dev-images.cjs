// Script para compactar e padronizar imagens de devs
// Requer: npm install sharp

const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

const inputDir = path.join(__dirname, "../static/assets/devs");
const outputDir = path.join(__dirname, "../static/assets/devs/optimized");
const maxSize = 128; // px (largura/altura máxima)
const quality = 100; // JPEG quality

if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

fs.readdirSync(inputDir).forEach((file) => {
  const ext = path.extname(file).toLowerCase();
  if (![".jpg", ".jpeg", ".png", ".webp"].includes(ext)) return;
  const inputPath = path.join(inputDir, file);
  const outputPath = path.join(outputDir, path.parse(file).name + ".jpg");
  sharp(inputPath)
    .resize(maxSize, maxSize, { fit: "inside" })
    .jpeg({ quality, mozjpeg: true })
    .toFile(outputPath)
    .then(() => console.log(`Optimized: ${file}`))
    .catch((err) => console.error(`Error processing ${file}:`, err));
});

console.log(
  "Processamento iniciado. Imagens otimizadas serão salvas em /devs/optimized",
);
