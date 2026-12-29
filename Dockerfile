FROM node:22-alpine

WORKDIR /app

COPY package.json index.mjs ./

CMD ["node", "index.mjs"]
