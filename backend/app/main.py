import os
import sys

# Ensure backend directory is in sys.path so app can be run from any folder
backend_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
if backend_dir not in sys.path:
    sys.path.insert(0, backend_dir)

from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from app.core.config import settings
from app.core.database import engine, Base
import app.models # Ensures all models are registered with Base metadata

from app.api.v1.auth import router as auth_router
from app.api.v1.customers import router as customers_router
from app.api.v1.orders import router as orders_router
from app.api.v1.payments import router as payments_router
from app.api.v1.expenses import router as expenses_router
from app.api.v1.reports import router as reports_router
from app.api.v1.voice import router as voice_router
from app.api.v1.drafts import router as drafts_router
from app.api.v1.measurements import router as measurements_router
from app.api.v1.gallery import router as gallery_router
from app.api.v1.fabrics import router as fabrics_router
from app.api.v1.appointments import router as appointments_router
from app.api.v1.inventory import router as inventory_router
from app.api.v1.insights import router as insights_router

# Auto-create tables on startup (MySQL 8.0)
try:
    Base.metadata.create_all(bind=engine)
    print("Database tables initialized successfully in MySQL.")
except Exception as e:
    print(f"Notice: Table auto-creation encountered: {e}")

# Safe non-destructive column sync for MySQL & TiDB Cloud
def sync_db_columns():
    try:
        if not settings.DATABASE_URL.startswith("mysql"):
            return
        from sqlalchemy import text
        columns_to_add = [
            ("users", "shop_name", "VARCHAR(150) NULL"),
            ("users", "phone", "VARCHAR(30) NULL"),
            ("users", "preferred_language", "VARCHAR(10) DEFAULT 'kn'"),
            ("users", "is_demo", "BOOLEAN DEFAULT FALSE"),
            ("customers", "address", "TEXT NULL"),
            ("orders", "design_ref", "VARCHAR(100) NULL"),
            ("orders", "fabric_ref", "VARCHAR(100) NULL"),
            ("order_items", "design_ref", "VARCHAR(100) NULL"),
            ("order_items", "fabric_ref", "VARCHAR(100) NULL"),
            ("order_items", "notes", "TEXT NULL"),
        ]
        with engine.connect() as conn:
            for table, col, col_type in columns_to_add:
                try:
                    res = conn.execute(text(f"SHOW COLUMNS FROM `{table}` LIKE '{col}'")).fetchone()
                    if not res:
                        conn.execute(text(f"ALTER TABLE `{table}` ADD COLUMN `{col}` {col_type}"))
                        conn.commit()
                except Exception as ex:
                    print(f"Notice: schema check for {table}.{col}: {ex}")
    except Exception as e:
        print(f"Notice: Column sync encountered: {e}")

sync_db_columns()

app = FastAPI(
    title=settings.PROJECT_NAME,
    description="Smart Multilingual Tailoring & Boutique Management Platform",
    version="2.0.0",
    openapi_url=f"{settings.API_V1_STR}/openapi.json",
    docs_url="/docs",
    redoc_url="/redoc"
)

# CORS Middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Exception handler for cleaner multilingual messages
@app.exception_handler(Exception)
async def global_exception_handler(request: Request, exc: Exception):
    import traceback
    traceback.print_exc()
    return JSONResponse(
        status_code=500,
        content={"detail": f"ಆಂತರಿಕ ದೋಷ ಉಂಟಾಗಿದೆ (Internal Server Error): {str(exc)}"}
    )

# Include API Routers
app.include_router(auth_router, prefix=f"{settings.API_V1_STR}/auth", tags=["ದೃಢೀಕರಣ (Authentication)"])
app.include_router(customers_router, prefix=f"{settings.API_V1_STR}/customers", tags=["ಗ್ರಾಹಕರು (Customers)"])
app.include_router(orders_router, prefix=f"{settings.API_V1_STR}/orders", tags=["ಆರ್ಡರ್‌ಗಳು (Orders)"])
app.include_router(payments_router, prefix=f"{settings.API_V1_STR}/payments", tags=["ಪಾವತಿಗಳು (Payments)"])
app.include_router(expenses_router, prefix=f"{settings.API_V1_STR}/expenses", tags=["ಖರ್ಚುಗಳು (Expenses)"])
app.include_router(reports_router, prefix=f"{settings.API_V1_STR}/reports", tags=["ವರದಿಗಳು (Reports)"])
app.include_router(voice_router, prefix=f"{settings.API_V1_STR}/voice", tags=["ಧ್ವನಿ ಸಹಾಯಕ (Voice Assistant)"])
app.include_router(drafts_router, prefix=f"{settings.API_V1_STR}/drafts", tags=["ಕರಡುಗಳು (Drafts)"])
app.include_router(measurements_router, prefix=f"{settings.API_V1_STR}/measurements", tags=["ಅಳತೆಗಳು (Measurements)"])
app.include_router(gallery_router, prefix=f"{settings.API_V1_STR}/gallery", tags=["ವಿನ್ಯಾಸ ಗ್ಯಾಲರಿ (Design Gallery)"])
app.include_router(fabrics_router, prefix=f"{settings.API_V1_STR}/fabrics", tags=["ಫ್ಯಾಬ್ರಿಕ್ ಕ್ಯಾಟಲಾಗ್ (Fabrics)"])
app.include_router(appointments_router, prefix=f"{settings.API_V1_STR}/appointments", tags=["ನೇಮಕಾತಿಗಳು (Appointments)"])
app.include_router(inventory_router, prefix=f"{settings.API_V1_STR}/inventory", tags=["ದಾಸ್ತಾನು (Inventory)"])
app.include_router(insights_router, prefix=f"{settings.API_V1_STR}/insights", tags=["ವ್ಯವಹಾರ ಒಳನೋಟಗಳು (Smart Insights)"])

@app.get("/")
def root():
    return {
        "app": settings.PROJECT_NAME,
        "languages": ["Kannada (kn-IN)", "English (en-IN)", "Hindi (hi-IN)"],
        "status": "online",
        "documentation": "/docs"
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("app.main:app", host="0.0.0.0", port=8000, reload=True)
