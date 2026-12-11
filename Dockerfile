# 1. Official Node.js lightweight image-ah use panrom
FROM node:20-alpine

# 2. Container-kulla oru folder create panrom
WORKDIR /app

# 3. package.json files-ah mattum first copy panrom (Caching kaga)
COPY package*.json ./

# 4. Dependencies install panrom
RUN npm install

# 5. Baaki ellaa source code-ayum copy panrom
COPY . .

# 6. NestJS TypeScript code-ah JavaScript-ah build panrom
RUN npm run build

# 7. App use panra port-ah expose panrom
EXPOSE 3000

# 8. Container start aagum podhu run aaga vendiya command
CMD ["node", "dist/main"]