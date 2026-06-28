import { chromium } from "playwright";

const usernames = [
    // ── Stars ──
    "Betelgeuse",
    "Rigel",
    "Antares",
    "Aldebaran",
    "Bellatrix",
    "Fomalhaut",
    "Achernar",
    "Deneb",
    "Altair",
    "Canopus",
    "Acrux",
    "Shaula",
    "Mintaka",
    "Alnilam",
    "Alnitak",
    "Saiph",
    "Rasalhague",
    "Nunki",
    "Zubenelgenubi",
    "Zubeneschamali",
    "Sadalsuud",
    "Sadalmelik",
    "Almach",
    "Acamar",
    "Zaurak",
    "Elnath",
    "Alhena",
    "Adhara",
    "Wezen",
    "Mirzam",
    "Aludra",
    "Algol",
    "Mirphak",
    "Electra",
    "Alcyone",
    "Pleione",
    "Celaeno",
    "Merope",
    "Eltanin",
    "Thuban",
    "Rastaban",
    "Grumium",
    "Nodus",
    "Edasich",
    "Izar",
    "Nekkar",
    "Muphrid",
    "Seginus",
    "Albireo",
    "Sadr",
    "Gienah",
    "Rotanev",
    "Sualocin",
    "Enif",
    "Markab",
    "Scheat",
    "Homam",
    "Ankaa",
    "Mira",
    "Spica",
  
    // ── Moons ──
    "Titan",
    "Ganymede",
    "Callisto",
    "Europa",
    "Triton",
    "Enceladus",
    "Titania",
    "Oberon",
    "Ariel",
    "Umbriel",
    "Miranda",
    "Hyperion",
    "Iapetus",
    "Rhea",
    "Dione",
    "Tethys",
    "Mimas",
    "Phoebe",
    "Charon",
  
    // ── Nebulae ──
    "Tarantula",
    "Carina",
    "Helix",
    "Boomerang",
    "Rosette",
    "Trifid",
    "Lagoon",
  
    // ── Galaxies ──
    "Sombrero",
    "Sculptor",
    "Fornax",
    "Circinus",
    "Triangulum",
    "Cartwheel",
    "Centaurus",
  
    // ── Exoplanets (IAU official names) ──
    "Dimidium",
    "Dagon",
    "Thestias",
    "Arion",
    "Smertrios",
    "Amateru",
    "Hypatia",
    "Equiano",
    "Sancho",
    "Rocinante",
    "Nosaxa",
    "Mulchatna",
    "Dopere"
  ];

(async () => {
  const browser = await chromium.launch({
    headless: true,
  });

  const page = await browser.newPage({
    userAgent:
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/137.0 Safari/537.36",
  });

  for (const username of usernames) {
    try {
      await page.goto(
        `https://www.reddit.com/user/${encodeURIComponent(username)}`,
        {
          waitUntil: "domcontentloaded",
          timeout: 30000,
        }
      );

      const body = (await page.textContent("body")) || "";

      if (
        body.includes("Sorry, nobody on Reddit goes by that name") ||
        body.includes("page not found")
      ) {
        console.log(`✅ AVAILABLE: ${username}`);
      } else {
        console.log(`❌ TAKEN: ${username}`);
      }
    } catch (e) {
      console.log(`⚠️ ${username}: ${e.message}`);
    }

    await page.waitForTimeout(1500);
  }

  await browser.close();
})();
