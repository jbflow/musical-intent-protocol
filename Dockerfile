FROM node:22-bookworm-slim

WORKDIR /app

COPY package*.json ./
COPY src ./src
COPY schema ./schema
COPY examples ./examples
COPY tests ./tests
COPY eslint.config.mjs ./
COPY tsconfig.json ./

RUN npm ci

CMD ["sh", "-c", "npm run typecheck && npm run lint && npm test && npm run build"]
