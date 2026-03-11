import pandas as pd
import os
from groq import Groq
from dotenv import load_dotenv
import logging

load_dotenv()
logger = logging.getLogger(__name__)

GROQ_API_KEY = os.getenv("GROQ_API_KEY")

if GROQ_API_KEY:
    client = Groq(api_key=GROQ_API_KEY)
else:
    logger.warning("GROQ_API_KEY is not set.")
    client = None

def generate_summary(dataframe: pd.DataFrame) -> str:
    """
    Analyzes the dataset and produces a professional executive summary.
    """
    if not client:
        raise Exception("Groq API client is not initialized. Please provide GROQ_API_KEY in .env")

    try:
        # Convert dataset sample and basic stats to a readable string context
        data_preview = dataframe.head().to_string()
        columns = ", ".join(dataframe.columns)
        shape_info = f"Rows: {dataframe.shape[0]}, Columns: {dataframe.shape[1]}"
        
        prompt = f"""You are an expert data analyst and business consultant.
Please analyze the following sales data information and provide a professional executive summary.
Make sure to include (if deducible from the column names/data preview or generally structure it as a placeholder if data is limited):
- Total revenue
- Best performing region
- Top product category
- Sales insights
- Trends or anomalies

Dataset Info:
{shape_info}
Columns: {columns}

Data Preview:
{data_preview}

Provide a concise, professional executive summary. Format it nicely.
"""
        response = client.chat.completions.create(
            messages=[
                {
                    "role": "user",
                    "content": prompt,
                }
            ],
            model="llama3-8b-8192",
        )
        summary = response.choices[0].message.content
        return summary
    except Exception as e:
        logger.error(f"Error generating summary: {str(e)}")
        raise e
import pandas as pd
import os
from groq import Groq
from dotenv import load_dotenv
import logging

logger = logging.getLogger(__name__)

# Load environment variables once
load_dotenv()

def generate_summary(dataframe: pd.DataFrame) -> str:
    """
    Analyzes the dataset and produces a professional executive summary.
    """

    GROQ_API_KEY = os.getenv("GROQ_API_KEY")

    if not GROQ_API_KEY:
        raise Exception("Groq API key not found. Please add GROQ_API_KEY to .env")

    client = Groq(api_key=GROQ_API_KEY)

    try:
        # Convert dataset sample and basic stats to readable context
        data_preview = dataframe.head().to_string()
        columns = ", ".join(dataframe.columns)
        shape_info = f"Rows: {dataframe.shape[0]}, Columns: {dataframe.shape[1]}"

        prompt = f"""
You are an expert data analyst and business consultant.

Analyze the following sales dataset and produce a professional executive summary.

Include:
- Total revenue
- Best performing region
- Top product category
- Key sales insights
- Trends or anomalies

Dataset Info:
{shape_info}

Columns:
{columns}

Data Preview:
{data_preview}

Provide a concise, professional executive summary suitable for leadership.
"""

        response = client.chat.completions.create(
            messages=[
                {
                    "role": "user",
                    "content": prompt,
                }
            ],
            model="llama-3.3-70b-versatile"
        )

        summary = response.choices[0].message.content
        return summary

    except Exception as e:
        logger.error(f"Error generating summary: {str(e)}")
        raise e
