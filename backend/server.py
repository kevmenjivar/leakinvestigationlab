from fastapi import FastAPI, APIRouter, Form, File, UploadFile
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field
from typing import List, Optional
import uuid
from datetime import datetime, timezone

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI()
api_router = APIRouter(prefix="/api")


class StatusCheck(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class StatusCheckCreate(BaseModel):
    client_name: str


@api_router.get("/")
async def root():
    return {"message": "LIL API is running"}


@api_router.post("/status")
async def create_status_check(input: StatusCheckCreate):
    status_obj = StatusCheck(**input.model_dump())
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    await db.status_checks.insert_one(doc)
    return status_obj


@api_router.get("/status")
async def get_status_checks():
    status_checks = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    for check in status_checks:
        if isinstance(check['timestamp'], str):
            check['timestamp'] = datetime.fromisoformat(check['timestamp'])
    return status_checks


@api_router.post("/contact")
async def submit_contact(
    name: str = Form(...),
    company: str = Form(""),
    email: str = Form(...),
    phone: str = Form(""),
    project_location: str = Form(""),
    building_type: str = Form(""),
    services_needed: str = Form(""),
    message: str = Form(""),
    file: Optional[UploadFile] = File(None)
):
    file_info = None
    if file and file.filename:
        file_info = {
            "filename": file.filename,
            "content_type": file.content_type,
        }

    submission = {
        "id": str(uuid.uuid4()),
        "name": name,
        "company": company,
        "email": email,
        "phone": phone,
        "project_location": project_location,
        "building_type": building_type,
        "services_needed": services_needed,
        "message": message,
        "file": file_info,
        "timestamp": datetime.now(timezone.utc).isoformat(),
        "status": "new"
    }

    await db.contact_submissions.insert_one(submission)

    return {
        "success": True,
        "id": submission["id"],
        "message": "Your inquiry has been received. We'll be in touch shortly."
    }


@api_router.get("/contact")
async def get_submissions():
    submissions = await db.contact_submissions.find({}, {"_id": 0}).to_list(100)
    return submissions


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
