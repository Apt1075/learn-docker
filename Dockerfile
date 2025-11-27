FROM node:18

WORKDIR /app

COPY package*.json ./

RUN npm ci --legacy-peer-deps

COPY . .

EXPOSE 5000
ENTRYPOINT ["node", "server.js"]
