FROM node:22-alpine
WORKDIR /app
COPY package.json build.mjs server.mjs ./
COPY src ./src
RUN node build.mjs
ENV NODE_ENV=production
ENV PORT=3000
ENV DATA_DIR=/data
EXPOSE 3000
CMD ["node","server.mjs"]
