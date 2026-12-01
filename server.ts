import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import dotenv from 'dotenv';
import express, {type Request, type Response} from 'express';
import {PORTFOLIO_DATA} from './src/data/portfolioData.ts';
import type {
  ContactRequestDTO,
  ContactResponseDTO,
  Language,
  StarterFileDTO,
} from './src/types/portfolio.ts';

dotenv.config();

const PORT = 3000;
const SPRING_API_BASE_URL = process.env.SPRING_API_BASE_URL?.replace(/\/$/, '') || '';
const isProduction = process.env.NODE_ENV === 'production';

interface StoredContactMessage extends ContactRequestDTO {
  id: string;
  receivedAt: string;
}

const contactInbox: StoredContactMessage[] = [];

const CRC32_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let j = 0; j < 8; j++) {
      c = (c & 1) !== 0 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[i] = c >>> 0;
  }
  return table;
})();

function crc32(buffer: Buffer): number {
  let crc = 0xffffffff;
  for (let i = 0; i < buffer.length; i++) {
    crc = CRC32_TABLE[(crc ^ buffer[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function createZipBuffer(entries: Array<{name: string; content: Buffer}>): Buffer {
  const localParts: Buffer[] = [];
  const centralParts: Buffer[] = [];
  let offset = 0;

  for (const entry of entries) {
    const fileNameBuf = Buffer.from(entry.name, 'utf8');
    const uncompressed = entry.content;
    const compressed = zlib.deflateRawSync(uncompressed);
    const checksum = crc32(uncompressed);

    // Local file header (30 bytes + filename)
    const localHeader = Buffer.alloc(30);
    localHeader.writeUInt32LE(0x04034b50, 0);
    localHeader.writeUInt16LE(20, 4); // version needed
    localHeader.writeUInt16LE(0x0800, 6); // UTF-8 filename flag
    localHeader.writeUInt16LE(8, 8); // compression method: deflate
    localHeader.writeUInt16LE(0, 10); // mod time
    localHeader.writeUInt16LE(0x5421, 12); // mod date
    localHeader.writeUInt32LE(checksum, 14);
    localHeader.writeUInt32LE(compressed.length, 18);
    localHeader.writeUInt32LE(uncompressed.length, 22);
    localHeader.writeUInt16LE(fileNameBuf.length, 26);
    localHeader.writeUInt16LE(0, 28); // extra len

    localParts.push(localHeader, fileNameBuf, compressed);

    // Central directory header (46 bytes + filename)
    const centralHeader = Buffer.alloc(46);
    centralHeader.writeUInt32LE(0x02014b50, 0);
    centralHeader.writeUInt16LE(20, 4); // version made by
    centralHeader.writeUInt16LE(20, 6); // version needed
    centralHeader.writeUInt16LE(0x0800, 8); // UTF-8
    centralHeader.writeUInt16LE(8, 10); // deflate
    centralHeader.writeUInt16LE(0, 12);
    centralHeader.writeUInt16LE(0x5421, 14);
    centralHeader.writeUInt32LE(checksum, 16);
    centralHeader.writeUInt32LE(compressed.length, 20);
    centralHeader.writeUInt32LE(uncompressed.length, 24);
    centralHeader.writeUInt16LE(fileNameBuf.length, 28);
    centralHeader.writeUInt16LE(0, 30);
    centralHeader.writeUInt16LE(0, 32);
    centralHeader.writeUInt16LE(0, 34);
    centralHeader.writeUInt16LE(0, 36);
    centralHeader.writeUInt32LE(0, 38);
    centralHeader.writeUInt32LE(offset, 42);

    centralParts.push(centralHeader, fileNameBuf);
    offset += localHeader.length + fileNameBuf.length + compressed.length;
  }

  const centralDir = Buffer.concat(centralParts);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(0, 4);
  eocd.writeUInt16LE(0, 6);
  eocd.writeUInt16LE(entries.length, 8);
  eocd.writeUInt16LE(entries.length, 10);
  eocd.writeUInt32LE(centralDir.length, 12);
  eocd.writeUInt32LE(offset, 16);
  eocd.writeUInt16LE(0, 20);

  return Buffer.concat([...localParts, centralDir, eocd]);
}

function collectStarterFiles(
  projectFilter?: 'backend-spring' | 'frontend-angular',
): StarterFileDTO[] {
  const starterRoot = path.resolve(process.cwd(), 'starter-projects');
  if (!fs.existsSync(starterRoot)) {
    return [];
  }

  const projects: Array<'backend-spring' | 'frontend-angular'> = projectFilter
    ? [projectFilter]
    : ['backend-spring', 'frontend-angular'];

  const results: StarterFileDTO[] = [];

  function walk(dir: string, project: 'backend-spring' | 'frontend-angular', baseDir: string) {
    const entries = fs.readdirSync(dir, {withFileTypes: true});
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(fullPath, project, baseDir);
      } else if (entry.isFile()) {
        const relPath = path.relative(baseDir, fullPath).split(path.sep).join('/');
        results.push({
          project,
          path: relPath,
          content: fs.readFileSync(fullPath, 'utf8'),
        });
      }
    }
  }

  for (const project of projects) {
    const projectDir = path.join(starterRoot, project);
    if (fs.existsSync(projectDir)) {
      walk(projectDir, project, projectDir);
    }
  }

  return results;
}

function normalizeLanguage(rawLang: unknown): Language {
  return rawLang === 'en' ? 'en' : 'es';
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

async function tryProxyToSpring(
  endpoint: string,
  init?: RequestInit,
): Promise<globalThis.Response | null> {
  if (!SPRING_API_BASE_URL) {
    return null;
  }
  try {
    const response = await fetch(`${SPRING_API_BASE_URL}${endpoint}`, {
      ...init,
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        ...(init?.headers ?? {}),
      },
    });
    if (response.ok) {
      return response;
    }
    return null;
  } catch {
    return null;
  }
}

async function startServer(): Promise<void> {
  const app = express();
  app.use(express.json({limit: '100kb'}));

  app.get('/api/v1/health', async (_req: Request, res: Response) => {
    const springResponse = await tryProxyToSpring('/api/v1/health');
    if (springResponse) {
      const upstream = await springResponse.json();
      res.json(upstream);
      return;
    }

    res.json({
      status: 'UP',
      service: 'sergio-velasco-portfolio-api',
      springProxyConfigured: Boolean(SPRING_API_BASE_URL),
      endpoints: ['/api/v1/health', '/api/v1/portfolio?lang=es|en', '/api/v1/contact'],
      timestamp: new Date().toISOString(),
    });
  });

  app.get('/api/v1/portfolio', async (req: Request, res: Response) => {
    const lang = normalizeLanguage(req.query.lang);
    const springResponse = await tryProxyToSpring(`/api/v1/portfolio?lang=${lang}`);
    if (springResponse) {
      const upstream = await springResponse.json();
      res.json(upstream);
      return;
    }

    res.json(PORTFOLIO_DATA[lang]);
  });

  app.get('/api/v1/starter-files', (_req: Request, res: Response) => {
    const files = collectStarterFiles();
    res.json({files});
  });

  app.get('/api/v1/starter-download', (req: Request, res: Response) => {
    const target = req.query.target;
    const projectFilter =
      target === 'spring'
        ? 'backend-spring'
        : target === 'angular'
          ? 'frontend-angular'
          : undefined;

    const files = collectStarterFiles(projectFilter);
    const zipBuffer = createZipBuffer(
      files.map((file) => ({
        name: projectFilter ? file.path : `${file.project}/${file.path}`,
        content: Buffer.from(file.content, 'utf8'),
      })),
    );

    const filename =
      target === 'spring'
        ? 'sergio-velasco-backend-spring.zip'
        : target === 'angular'
          ? 'sergio-velasco-frontend-angular.zip'
          : 'sergio-velasco-angular-spring.zip';

    res.setHeader('Content-Type', 'application/zip');
    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
    res.send(zipBuffer);
  });

  app.post('/api/v1/contact', async (req: Request, res: Response) => {
    const body = req.body as Partial<ContactRequestDTO> | undefined;
    const name = typeof body?.name === 'string' ? body.name.trim() : '';
    const email = typeof body?.email === 'string' ? body.email.trim() : '';
    const subject = typeof body?.subject === 'string' ? body.subject.trim() : '';
    const message = typeof body?.message === 'string' ? body.message.trim() : '';

    if (!name || name.length > 100) {
      res.status(400).json({message: 'Ingresa tu nombre (máximo 100 caracteres).'});
      return;
    }
    if (!email || !isValidEmail(email) || email.length > 150) {
      res.status(400).json({message: 'Ingresa un correo electrónico válido.'});
      return;
    }
    if (!subject || subject.length > 160) {
      res.status(400).json({message: 'Ingresa un asunto válido.'});
      return;
    }
    if (!message || message.length < 8 || message.length > 2000) {
      res.status(400).json({message: 'El mensaje debe tener entre 8 y 2000 caracteres.'});
      return;
    }

    const sanitizedPayload: ContactRequestDTO = {name, email, subject, message};
    const springResponse = await tryProxyToSpring('/api/v1/contact', {
      method: 'POST',
      body: JSON.stringify(sanitizedPayload),
    });

    if (springResponse) {
      const upstream = (await springResponse.json()) as ContactResponseDTO;
      res.status(201).json({
        ...upstream,
        status: 'FORWARDED_TO_SPRING',
      });
      return;
    }

    const record: StoredContactMessage = {
      id: crypto.randomUUID(),
      ...sanitizedPayload,
      receivedAt: new Date().toISOString(),
    };
    contactInbox.unshift(record);
    if (contactInbox.length > 50) {
      contactInbox.pop();
    }

    const responseDto: ContactResponseDTO = {
      id: record.id,
      status: 'RECEIVED',
      receivedAt: record.receivedAt,
      message: 'Mensaje recibido correctamente.',
    };
    res.status(201).json(responseDto);
  });

  if (!isProduction) {
    const {createServer: createViteServer} = await import('vite');
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build not found');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Portfolio server running at http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
