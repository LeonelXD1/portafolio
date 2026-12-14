# Etapa 1: Instalación limpia de dependencias de producción y compilación
FROM node:20-alpine AS dependencias
RUN apk add --no-cache libc6-compat
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

# Etapa 2: Compilación de la aplicación Next.js en modo standalone
FROM node:20-alpine AS compilacion
WORKDIR /app

COPY --from=dependencias /app/node_modules ./node_modules
COPY . .

# Garantiza que la carpeta public exista antes de copiarla a la etapa final
RUN mkdir -p public

ENV NEXT_TELEMETRY_DISABLED=1
RUN npm run build

# Etapa 3: Imagen final ligera para ejecución en Google Cloud Run
FROM node:20-alpine AS ejecucion
WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=8080
ENV HOSTNAME="0.0.0.0"

# Usuario sin privilegios para mejorar la seguridad del contenedor
RUN addgroup --system --gid 1001 nodejs \
  && adduser --system --uid 1001 nextjs

# Copia únicamente los archivos necesarios del build standalone y activos estáticos
COPY --from=compilacion /app/public ./public
COPY --from=compilacion --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=compilacion --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 8080

CMD ["node", "server.js"]
