# video-testing

To install dependencies, use either bun or npm:

```bash
bun install
```

To run:

```bash
bun --watch index.ts
```

To test, comment out the following 3 headers and you will notice Safari can't play the video.

```js
{
    "Content-Range": `bytes ${start}-${end}/${fileSize}`,
    "Accept-Ranges": "bytes",
    "Content-Length": chunksize,
}
```

This project was created using `bun init` in bun v1.2.22. [Bun](https://bun.com) is a fast all-in-one JavaScript runtime.
