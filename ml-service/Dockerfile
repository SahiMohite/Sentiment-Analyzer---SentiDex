# Use a lightweight Python base image
FROM python:3.11-slim

# Set the working directory inside the container
WORKDIR /app

# Copy the requirements file and install dependencies
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy the application code and the pre-trained model files
# The .pkl files are crucial! Make sure they are in this directory.
COPY . .

# Command to run the Uvicorn server when the container starts
# We use 0.0.0.0 to make the service accessible from outside the container.
CMD ["uvicorn", "prediction_api:app", "--host", "0.0.0.0", "--port", "8000"]