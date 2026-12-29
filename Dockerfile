FROM node:22-alpine
WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
# Build ke waqt MongoDB ki zaroorat nahi, db connection sirf request par banta hai
RUN MONGODB_URI=mongodb://localhost:27017/build npm run build

ENV NODE_ENV=production
EXPOSE 3000
CMD ["npm", "run", "start", "--", "-p", "3000"]
