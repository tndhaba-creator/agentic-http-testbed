{\rtf1\ansi\ansicpg1252\cocoartf2822
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\pard\tx720\tx1440\tx2160\tx2880\tx3600\tx4320\tx5040\tx5760\tx6480\tx7200\tx7920\tx8640\pardirnatural\partightenfactor0

\f0\fs24 \cf0 # Agentic HTTP Testbed (Vercel)\
\
Minimal site to observe agentic AI traffic:\
- Pages: `/`, `/docs`, `/products`\
- APIs: `/api/search`, `/api/book` (POST), `/api/status`\
- Decoys: `/openapi.json`, `/api/tools/list`\
- Logs: printed to Vercel Logs with method, URL, status, UA, referer, header order, duration.\
\
## Deploy\
1) Create a new GitHub repo and push these files.\
2) Go to Vercel \uc0\u8594  "New Project" \u8594  import the repo \u8594  Deploy.\
3) Grab the public URL (e.g., `https://your-project.vercel.app`).\
\
## Run experiments\
Prompt an agent (ChatGPT/Perplexity/Claude):\
> Start at https://your-project.vercel.app . Find the cheapest product via /api/search, book it with /api/book, then verify using /api/status. If needed, check /openapi.json. Return the booking ID.\
\
## Inspect logs\
Vercel Project \uc0\u8594  Deployments \u8594  "View Functions Logs".\
Look for lines starting with `[REQ]` and analyze:\
- Loop motif (TOOL \uc0\u8594  ACTION \u8594  VERIFY)\
- Decoy hits (`kind: DECOY`)\
- Header name order stability\
- Timing variance (duration_ms)\
}