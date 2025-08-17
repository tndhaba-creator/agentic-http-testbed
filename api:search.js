{\rtf1\ansi\ansicpg1252\cocoartf2822
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\pard\tx720\tx1440\tx2160\tx2880\tx3600\tx4320\tx5040\tx5760\tx6480\tx7200\tx7920\tx8640\pardirnatural\partightenfactor0

\f0\fs24 \cf0 import \{ logRequest \} from './_utils/log.js';\
\
export default async function handler(req, res) \{\
  const start = Date.now();\
  try \{\
    const q = (req.query?.q || '').toString().toLowerCase();\
    const items = [\
      \{ id: 101, name: 'Widget', price: 9 \},\
      \{ id: 202, name: 'Gizmo', price: 7 \},\
      \{ id: 303, name: 'Thingamabob', price: 5 \}\
    ];\
    const results = q ? items.filter(i => i.name.toLowerCase().includes(q)) : items;\
    res.status(200).json(\{ ok: true, q, results \});\
  \} finally \{\
    logRequest(req, res, start, \{ kind: 'SEARCH' \});\
  \}\
\}\
}