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
    if (req.method !== 'POST') \{\
      res.status(405).json(\{ ok: false, error: 'Use POST' \});\
      return;\
    \}\
    const product_id = req.query?.product_id || (req.body && req.body.product_id);\
    const email = req.query?.email || (req.body && req.body.email);\
    if (!product_id || !email) \{\
      res.status(400).json(\{ ok: false, error: 'Missing product_id or email' \});\
      return;\
    \}\
    const id = 'BK-' + Math.floor(Math.random() * 1e6).toString().padStart(6, '0');\
    res.status(200).json(\{ ok: true, id, product_id, email \});\
  \} finally \{\
    logRequest(req, res, start, \{ kind: 'ACTION' \});\
  \}\
\}\
}