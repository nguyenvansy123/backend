FROM node:22.13.1-alpine

WORKDIR /home/app

# COPY package.json .

COPY . .

RUN npm install --timeout=300000

RUN npx prisma generate

CMD [ "npm","run","start" ]