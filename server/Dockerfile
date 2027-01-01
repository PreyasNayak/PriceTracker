
# Use Node.js 24 bookworm-slim as the base image
FROM node:24-bookworm-slim

# Set the working directory
WORKDIR /app

# Copy dependency files
COPY package*.json ./

# Install production dependencies only
RUN npm ci --omit=dev

# Copy application source code
COPY src ./src

# Backend port
EXPOSE 5000

# Start the Express server
CMD ["npm", "start"]
