import json
import os
from datetime import datetime, timedelta, timezone
import gspread
from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

load_dotenv()

app = FastAPI(title="RAAMESHT Solar Leads API")

IST = timezone(timedelta(hours=5, minutes=30))

# Local origins + any custom domains added in Render via ALLOWED_ORIGINS (comma-separated)
default_origins = [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
    "http://192.168.0.103:3000",
]
extra_origins = [
    origin.strip()
    for origin in os.getenv("ALLOWED_ORIGINS", "").split(",")
    if origin.strip()
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=default_origins + extra_origins,
    allow_origin_regex=r"https://.*\.vercel\.app",
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class InquiryPayload(BaseModel):
    name: str
    phone: str
    city: str = ""
    monthly_bill: str = ""
    property_type: str = ""
    source: str = "Website"


def get_gspread_client() -> gspread.Client:
    creds_json = os.getenv("GOOGLE_CREDENTIALS_JSON")
    if creds_json:
        return gspread.service_account_from_dict(json.loads(creds_json))

    creds_path = os.getenv("GOOGLE_CREDENTIALS_PATH", "service_account.json")
    return gspread.service_account(filename=creds_path)


def append_to_sheet(data: InquiryPayload) -> None:
    sheet_id = os.environ["GOOGLE_SHEET_ID"]
    gc = get_gspread_client()
    sheet = gc.open_by_key(sheet_id).sheet1

    bill_info = data.monthly_bill
    if data.property_type:
        bill_info = (
            f"{data.monthly_bill} ({data.property_type})"
            if data.monthly_bill
            else data.property_type
        )

    row = [
        datetime.now(IST).strftime("%Y-%m-%d %H:%M"),
        data.source,
        data.name,
        f"'{data.phone}",
        data.city,
        bill_info,
        "New",
    ]
    sheet.append_row(row, value_input_option="USER_ENTERED")


@app.get("/")
def health():
    return {"status": "ok"}


@app.post("/api/inquiry")
def submit_inquiry(payload: InquiryPayload):
    try:
        append_to_sheet(payload)
        return {"status": "success", "message": "Inquiry saved to Google Sheets"}
    except Exception as exc:
        raise HTTPException(status_code=500, detail=f"Google Sheets error: {exc}")