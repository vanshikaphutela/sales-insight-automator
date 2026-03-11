from fastapi import FastAPI, UploadFile, Form, File, HTTPException
import pandas as pd
import io
import logging
from app.security import setup_cors, validate_file
from app.ai_engine import generate_summary
from app.email_service import send_email
import traceback

# Setup logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(
    title="Sales Insight Automator API",
    description="API for uploading sales datasets, generating AI summaries, and emailing them.",
    version="1.0.0"
)

# Setup CORS
setup_cors(app)

@app.post("/analyze")
async def analyze_data(
    email: str = Form(...),
    file: UploadFile = File(...)
):
    try:
        # 1. Validate file (size, extension)
        await validate_file(file)

        # 2. Load file using pandas
        contents = await file.read()
        file_ext = file.filename.split(".")[-1].lower()
        
        if file_ext == "csv":
            df = pd.read_csv(io.BytesIO(contents))
        elif file_ext == "xlsx":
            df = pd.read_excel(io.BytesIO(contents))
        else:
            raise HTTPException(status_code=400, detail="Unsupported file format.")
            
        # 3. and 4. Convert dataset to context & send to LLM
        logger.info("Generating summary...")
        summary = generate_summary(df)
        
        # 5. and 6. Send the summary to the provided email
        logger.info(f"Sending summary to {email}...")
        send_email(recipient_email=email, summary=summary)
        
        # 7. Return JSON response
        return {
            "status": "success",
            "message": "Summary generated and email sent"
        }

    except HTTPException as he:
        # Re-raise known API exceptions
        raise he
    except Exception as e:
        logger.error(f"Error during analysis: {str(e)}")
        logger.error(traceback.format_exc())
        raise HTTPException(status_code=500, detail=str(e))
