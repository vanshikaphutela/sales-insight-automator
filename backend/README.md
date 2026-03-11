# Sales Insight Automator API

Backend for analyzing sales data and sending AI-generated executive summaries.

## Running Locally

1. Create a virtual environment (optional but recommended):
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```
2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
3. Create a `.env` file from `.env.example` and fill in the values:
   ```env
   GROQ_API_KEY=your_groq_api_key
   EMAIL_USER=your_gmail_address
   EMAIL_PASS=your_gmail_app_password
   ```
4. Run the server:
   ```bash
   uvicorn app.main:app --reload
   ```

## Running with Docker

1. Build the image:
   ```bash
   docker build -t sales-insight-backend .
   ```
2. Run the container:
   ```bash
   docker run -p 8000:8000 --env-file .env sales-insight-backend
   ```

## API Documentation
Once running, interactive API documentation is available at:
http://localhost:8000/docs
