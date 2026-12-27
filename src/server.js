const express = require("express");
const path = require("path");
const app = express();
const os = require("os");

const publicPath = path.join(__dirname, "..", "public");

const adresses = ["/", "/assasins", "/farcry", "/banks", "/languages"];

let text;

function osRam() {
  const freeBytes = os.freemem();
  const totalBytes = os.totalmem();
  const freeMB = (freeBytes / 1024 / 1024 / 1024).toFixed(1);
  const totalMB = (totalBytes / 1024 / 1024 / 1024).toFixed(1);
  text = `Свободно: ${freeMB} ГБ из ${totalMB} ГБ`;

  console.log(text);

}

app.use(express.static(publicPath));

app.get("/os", (req, res) => {
  osRam();
  res.send(text);
});

app.use((req, res) => {
  const adres = req.path;

  if (adresses.includes(adres)) {
    res.sendFile(path.join(publicPath, "index.html"));
  } else {
    res.status(404).send();
  }
});

app.listen(3000, '0.0.0.0', () => {
  console.log(`\nСервер запущен на http://localhost:${3000}\n`);
});
