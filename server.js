import path from 'node:path'
import http from 'node:http'
import fs from 'node:fs/promises'
import { getContentType } from './utils/getContentType.js'

const PORT = 8000

const __dirname = import.meta.dirname 

const server = http.createServer(async (req, res) => {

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

  const content = await fs.readFile(pathToResource)
  const ext = path.extname(pathToResource)
  const contentType = getContentType(ext)

  res.statusCode = 200  
  res.setHeader('Content-Type', contentType)
  res.end(content)
})

server.listen(PORT, () => console.log('connected on port 8000'))
