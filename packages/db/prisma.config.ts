import path from 'node:path'
import { config } from 'dotenv'
import { defineConfig } from 'prisma/config'

// Carga el .env raíz del monorepo (packages/db está 2 niveles abajo)
config({ path: path.join(__dirname, '../../.env') })

export default defineConfig({
  schema: path.join(__dirname, 'prisma/schema.prisma'),
  datasource: {
    url: process.env.DATABASE_URL,        // pooler (consultas)
    directUrl: process.env.DIRECT_URL,   // directo (migraciones DDL)
  },
})
