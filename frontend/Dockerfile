FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

# Команда для запуска сервера разработчика
CMD ["npm", "run", "dev", "--", "--host"]