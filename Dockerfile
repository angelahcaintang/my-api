FROM node:24-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY . .
ARG COMMIT=local
ENV COMMIT=$COMMIT
EXPOSE 3000
CMD ["node", "server.js"]
