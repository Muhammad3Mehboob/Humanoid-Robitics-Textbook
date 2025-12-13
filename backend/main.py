from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Import routers
from backend.auth.auth import router as auth_router
from backend.translation.translation import router as translation_router
from backend.personalization.personalization import router as personalization_router

app = FastAPI(
    title="AI-Native Physical AI & Humanoid Robotics Textbook API",
    description="Backend API for the AI-Native Docusaurus Textbook for Physical AI & Humanoid Robotics",
    version="1.0.0"
)

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, replace with specific origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(auth_router, prefix="/api/auth", tags=["authentication"])
app.include_router(translation_router, prefix="/api/translate", tags=["translation"])
app.include_router(personalization_router, prefix="/api/personalize", tags=["personalization"])

@app.get("/")
def read_root():
    return {
        "message": "AI-Native Physical AI & Humanoid Robotics Textbook API",
        "docs": "/docs"
    }

@app.get("/health")
def health_check():
    return {"status": "healthy"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)