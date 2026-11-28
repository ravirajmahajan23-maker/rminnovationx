import React,
Skip to content
ravirajmahajan23-maker
rminnovationx
Repository navigation
Code
Issues
Pull requests
Agents
Actions
Projects
Wiki
Security and quality
Deploy RM InnovationX
Integrate GSAP and Three.js into App component #5
All jobs
Run details
Annotations
1 error and 1 warning
build
failed 1 minute ago in 18s
Search logs
1s
1s
4s
8s
0s
Run npm run build

> rm-innovationx-website@1.0.0 build
> vite build

vite v6.4.6 building for production...
transforming...
✓ 4 modules transformed.
✗ Build failed in 62ms
error during build:
[vite:esbuild] Transform failed with 1 error:
/home/runner/work/rminnovationx/rminnovationx/src/App.jsx:262:0: ERROR: Unexpected end of file before a closing "div" tag
file: /home/runner/work/rminnovationx/rminnovationx/src/App.jsx:262:0

Unexpected end of file before a closing "div" tag
260|      {open&&<div className="assistant-panel"><div className="assistant-head"><div><span className="online-dot"/> RM InnovationX Assistant <small>Guided website assistant</small></div><button onClick={()=>setOpen(false)} aria-label="Close assistant"><X/></button></div>
261|        <div className="assistant-messages">{messages.map((m,i)=><div key={i} className={`assistant-message ${m.from}`}>{m.text}</div>)}
262|  
   |  ^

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
0s
0s
0s
0s
Footer
© 2026 GitHub, Inc.
Footer navigation
Terms
Privacy
Security
Status
Community
Docs
Contact
Manage cookies
Do not share my personal information
export default App;
