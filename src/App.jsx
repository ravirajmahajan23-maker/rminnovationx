1s
Run npm run build

> rm-innovationx-website@1.0.0 build
> vite build

vite v6.4.6 building for production...
transforming...
✗ Build failed in 75ms
✓ 4 modules transformed.
error during build:
[vite:esbuild] Transform failed with 1 error:
/home/runner/work/rminnovationx/rminnovationx/src/App.jsx:1:1: ERROR: Syntax error "s"
file: /home/runner/work/rminnovationx/rminnovationx/src/App.jsx:1:1

Syntax error "s"
1  |  0s
   |   ^
2  |  Run npm run build
3  |  

    at failureErrorWithLog (/home/runner/work/rminnovationx/rminnovationx/node_modules/esbuild/lib/main.js:1467:15)
    at /home/runner/work/rminnovationx/rminnovationx/node_modules/esbuild/lib/main.js:736:50
    at responseCallbacks.<computed> (/home/runner/work/rminnovationx/rminnovationx/node_modules/esbuild/lib/main.js:603:9)
    at handleIncomingPacket (/home/runner/work/rminnovationx/rminnovationx/node_modules/esbuild/lib/main.js:658:12)
    at Socket.readFromStdout (/home/runner/work/rminnovationx/rminnovationx/node_modules/esbuild/lib/main.js:581:7)
    at Socket.emit (node:events:524:28)
    at addChunk (node:internal/streams/readable:561:12)
    at readableAddChunkPushByteMode (node:internal/streams/readable:512:3)
    at Readable.push (node:internal/streams/readable:392:5)
    at Pipe.onStreamRead (node:internal/stream_base_commons:191:23)
Error: Process completed with exit code 1.
