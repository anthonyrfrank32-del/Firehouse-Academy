FROM node:22-bookworm-slim
WORKDIR /app
COPY package.json server.js release-notes.json ./
RUN node -e "const r=require('./release-notes.json'); if(!Array.isArray(r)||!r[0]?.version) process.exit(1)"
COPY public ./public
ENV NODE_ENV=production DATA_DIR=/data COOKIE_SECURE=1 PORT=3000
RUN mkdir -p /data && chown -R node:node /data /app
USER node
EXPOSE 3000
CMD ["node","server.js"]
