const http = require("http");
const fs = require("fs");
const path = require("path");

const host = "localhost";
const port = 3000;

const requestListener = function (req, res) {
  const url = req.url;

  if (url === "/" || url === "/video") {
    const videoPath = path.join(__dirname, "assets", "test.mp4");
    const stat = fs.statSync(videoPath);
    const fileSize = stat.size;
    const range = req.headers.range;

    if (range) {
      const parts = range.replace(/bytes=/, "").split("-");
      const start = parseInt(parts[0], 10);
      const end = parts[1] ? parseInt(parts[1], 10) : fileSize - 1;
      const chunksize = end - start + 1;
      const file = fs.createReadStream(videoPath, { start, end });

      const head = {
        /**
         * Comment out the following 3 headers to break playback in Safari
         *
         * Safari requires these.
         */
        // "Content-Range": `bytes ${start}-${end}/${fileSize}`,
        // "Accept-Ranges": "bytes",
        // "Content-Length": chunksize,
        "Content-Type": "video/mp4",
      };

      res.writeHead(200, head);
      file.pipe(res);
    } else {
      const head = {
        // "Content-Length": fileSize,
        "Content-Type": "video/mp4",
      };
      res.writeHead(200, head);
      fs.createReadStream(videoPath).pipe(res);
    }
  } else {
    res.writeHead(404);
    res.end("Not Found");
  }
};

const server = http.createServer(requestListener);

server.listen(port, host, () => {
  console.log(`Server is running on http://${host}:${port}`);
});
