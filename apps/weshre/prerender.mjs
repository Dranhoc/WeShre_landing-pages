// prerender.mjs
import Prerenderer from "@prerenderer/prerenderer";
import PuppeteerRenderer from "@prerenderer/renderer-puppeteer";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function prerenderApp() {
  try {
    const distPath = path.resolve(__dirname, "dist");

    // Créer une instance du prérendeur avec des options simplifiées
    const prerenderer = new Prerenderer({
      staticDir: distPath,
      renderer: new PuppeteerRenderer({
        // Attendre cet événement avant de capturer le HTML
        renderAfterDocumentEvent: "app-rendered",
        // Temps d'attente maximal de 10 secondes si l'événement n'est pas déclenché
        renderAfterTime: 10000,
        headless: true,
      }),
    });

    console.log("Initialisation du prérendeur...");
    await prerenderer.initialize();

    // Routes à prérendrer
    const routes = ["/", "/privacy", "/cookies", "/terms"];

    console.log("Prérendu des routes:", routes);
    const renderedRoutes = await prerenderer.renderRoutes(routes);

    // Créer le dossier public-weshre
    const publicWeshreDir = path.join(distPath, "public-weshre");
    if (!fs.existsSync(publicWeshreDir)) {
      fs.mkdirSync(publicWeshreDir, { recursive: true });
    }

    // Traiter les routes rendues
    for (const route of renderedRoutes) {
      if (route.route === "/") {
        // Route racine
        fs.writeFileSync(path.join(publicWeshreDir, "index.html"), route.html);
        console.log("✓ Route racine prérendue");
      } else {
        // Autres routes
        const routePath = route.route.substring(1);
        const outputDir = path.join(publicWeshreDir, routePath);

        if (!fs.existsSync(outputDir)) {
          fs.mkdirSync(outputDir, { recursive: true });
        }

        fs.writeFileSync(path.join(outputDir, "index.html"), route.html);
        console.log(`✓ Route /${routePath} prérendue`);
      }
    }

    await prerenderer.destroy();
    console.log("✅ Prérendu terminé avec succès");
  } catch (error) {
    console.error("Erreur lors du prérendu :", error);
    process.exit(1);
  }
}

prerenderApp();
