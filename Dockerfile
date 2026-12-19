FROM mcr.microsoft.com/playwright:v1.66.1-noble

WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .

ENV CI=true ENV=qa
CMD ["npx", "playwright", "test"]
