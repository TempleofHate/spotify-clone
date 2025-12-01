import fs from "fs";
import https from "https";
import path from "path";

const outputDir = path.resolve("public/covers");
const tracksFile = path.resolve("src/data/tracks.js");

const tracks = [
  {
    id: 1,
    title: "Blinding Lights",
    artist: "The Weeknd",
    album: "After Hours",
    cover: "ab67616d0000b27305d6c2c1c0156b0a00a6fddb",
    duration: 201
  },
  {
    id: 2,
    title: "As It Was",
    artist: "Harry Styles",
    album: "Harry's House",
    cover: "ab67616d0000b273c3f276f4e5a3815014a4f14f",
    duration: 167
  },
  {
    id: 3,
    title: "LEVITATING",
    artist: "Dua Lipa",
    album: "Future Nostalgia",
    cover: "ab67616d00004851e1f43ceb91c8f1dbf875f4e0",
    duration: 203
  },
  {
    id: 4,
    title: "Lovely",
    artist: "Billie Eilish",
    album: "Lovely (Single)",
    cover: "ab67616d0000b27332b086dfce5f69e4942a1b9d",
    duration: 200
  },
  {
    id: 5,
    title: "Flowers",
    artist: "Miley Cyrus",
    album: "Endless Summer Vacation",
    cover: "ab67706f000000037b94d33d10f6773da2d0bbd8",
    duration: 200
  }
];

if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

function downloadImage(id) {
  return new Promise((resolve) => {
    const url = `https://i.scdn.co/image/${id}`;
    const filePath = path.join(outputDir, `${id}.jpg`);
    const file = fs.createWriteStream(filePath);

    https.get(url, (res) => {
      if (res.statusCode !== 200) {
        console.log(`❌ Falha ao baixar ${id}`);
        return resolve();
      }

      res.pipe(file);
      file.on("finish", () => {
        file.close();
        console.log(`✔️ Baixado: ${id}`);
        resolve();
      });
    });
  });
}

async function generateTracksJS() {
  const content =
    `export const tracks = ${JSON.stringify(
      tracks.map((t) => ({
        ...t,
        cover: `/covers/${t.cover}.jpg`,
        url: `/audio/${t.title.toLowerCase().replace(/ /g, "_")}.mp3`
      })),
      null,
      2
    )};`;

  fs.writeFileSync(tracksFile, content);
  console.log("📄 tracks.js gerado com sucesso!");
}

async function run() {
  console.log("📥 Baixando capas...");

  for (const t of tracks) {
    await downloadImage(t.cover);
  }

  await generateTracksJS();

  console.log("🎉 Tudo pronto!");
}

run();
