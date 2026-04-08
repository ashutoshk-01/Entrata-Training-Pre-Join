# 1. Base image
FROM node:18

# 2. Set working directory
WORKDIR /app

# 3. Copy package.json
COPY package.json .

# 4. Install dependencies
RUN npm install

# 5. Copy remaining files
COPY . .

# 6. Expose port
EXPOSE 3000

# 7. Run app
CMD ["node", "app.js"]