{\rtf1\ansi\ansicpg1252\cocoartf2822
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\pard\tx720\tx1440\tx2160\tx2880\tx3600\tx4320\tx5040\tx5760\tx6480\tx7200\tx7920\tx8640\pardirnatural\partightenfactor0

\f0\fs24 \cf0 export function logRequest(req, res, startMs, extra = \{\}) \{\
  try \{\
    const duration = Date.now() - startMs;\
    const headerOrder = Object.keys(req.headers || \{\}).join('|');\
    const entry = \{\
      ts: new Date().toISOString(),\
      method: req.method,\
      url: req.url,\
      status: res.statusCode,\
      duration_ms: duration,\
      ua: req.headers['user-agent'] || '',\
      referer: req.headers['referer'] || '',\
      cookie_present: !!req.headers['cookie'],\
      header_order: headerOrder,\
      ...extra\
    \};\
    console.log('[REQ]', JSON.stringify(entry));\
  \} catch (e) \{\
    console.log('[LOG_ERR]', e.message);\
  \}\
\}\
}