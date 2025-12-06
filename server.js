import path from 'node:path'
import http from 'node:http'
import fs from 'node:fs/promises'
import { getContentType } from './utils/getContentType.js'

const PORT = 8000

const __dirname = import.meta.dirname 

const server = http.createServer(async (req, res) => {

  if (req.url === '/sub' && req.method === 'POST') {

    let body = '';

    for await (const chunk of body) {
      body += chunk;
    }

    try {
      const emailObj = JSON.parse(body);
      res.statusCode = 201;
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify(emailObj));
    } catch (error) {
      console.log('Invalid JSON, ', error)
    }
    return;
  }

  const publicDir = path.join(__dirname, 'public')

  // Previous code

  /*
  const pathToResource = path.join(
    publicDir, 
    req.url === '/' ? 'index.html' : req.url)
  */

  // REMOVE the leading slash so path.join works correctly
  const cleanedUrl = req.url === '/' 
    ? 'index.html'
    : req.url.replace(/^\//, '')   // <-- this is the fix

  const pathToResource = path.join(publicDir, cleanedUrl)

  try {
    const content = await fs.readFile(pathToResource)
    const ext = path.extname(pathToResource)
    const contentType = getContentType(ext)

    res.statusCode = 200
    res.setHeader('Content-Type', contentType)
    res.end(content)

  } catch (err) {
    // ignore favicon errors (browser always asks for it)
    if (req.url === '/favicon.ico') {
      res.writeHead(204)
      return res.end()
    }

    res.writeHead(404, { 'Content-Type': 'text/plain' })
    res.end('404 - File Not Found')
  }
})

server.listen(PORT, () => console.log('connected on port 8000'))
