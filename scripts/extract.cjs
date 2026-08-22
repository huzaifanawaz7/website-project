const { execSync } = require("child_process");
const ffmpeg = require("ffmpeg-static");

const video = "public/videos/banner.mp4";
const F = `"${ffmpeg}"`;

for (let i = 0; i < 5; i++) {
  const t = (5.04 / 5) * i + 0.1;
  const n = String(i + 1).padStart(2, "0");
  execSync(
    `${F} -y -ss ${t.toFixed(2)} -i "${video}" -frames:v 1 -q:v 3 -vf scale=1400:-1 public/images/food-${n}.jpg`
  );
  console.log(`extracted food-${n}.jpg at ${t.toFixed(2)}s`);
}

execSync(
  `${F} -y -ss 0.5 -i "${video}" -frames:v 1 -q:v 4 -vf scale=1600:-1 public/images/hero-poster.jpg`
);
console.log("extracted hero-poster.jpg");
