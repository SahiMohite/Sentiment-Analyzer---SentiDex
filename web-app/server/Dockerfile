# Use a Node.js base image
FROM node:18-slim

# Set the working directory
WORKDIR /app

# Copy package.json and install dependencies
COPY package*.json .
RUN npm install --production

# Copy the application code
COPY . .

# Expose the port the Express app runs on
EXPOSE 5000

# Command to start the Express server
CMD [ "node", "server.js" ]