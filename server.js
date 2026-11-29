const http = require("http");

let queue = [];

const server = http.createServer((req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    res.writeHead(204);
    return res.end();
  }

  if (req.method === "POST" && req.url === "/event") {
    let body = "";

    req.on("data", chunk => body += chunk);

    req.on("end", () => {
      try {
        const event = JSON.parse(body);

        if (!event.username || !event.giftType) {
          throw new Error("Məlumat natamamdır");
        }

        queue.push(event);
        res.end(JSON.stringify({ success: true }));
      } catch {
        res.writeHead(400);
        res.end(JSON.stringify({ error: "Yanlış məlumat" }));
      }
    });

    return;
  }

  if (req.method === "GET" && req.url === "/next") {
    res.setHeader("Content-Type", "application/json");
    return res.end(JSON.stringify(queue.splice(0, 1)[0] || null));
  }

  res.end("MagicPrint server is running");
});

server.listen(process.env.PORT || 3000, "0.0.0.0", () => {
  console.log("MagicPrint server started");
});
