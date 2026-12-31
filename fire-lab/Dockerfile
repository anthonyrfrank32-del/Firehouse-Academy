FROM node:22-alpine
ENV NODE_ENV=production
WORKDIR /app
COPY server.mjs ./
COPY public ./public
CMD ["node", "server.mjs"]
