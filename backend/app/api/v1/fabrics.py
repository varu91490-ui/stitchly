from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.models.user import User
from app.models.fabric import FabricItem
from app.schemas.fabric import FabricResponse, FabricCreate, FabricUpdate
from app.api.deps import get_current_user

router = APIRouter()

BUNDLED_FABRICS = [
    {
        "name": "Pure Mysore Mulberry Silk",
        "category": "Silk",
        "color_hex": "#8B1E3F",
        "price_per_meter": 850.00,
        "in_stock": True,
        "popularity_score": 98,
        "description": "Rich 100% natural lustrous silk woven with pure gold zari threads, perfect for bridal wedding blouses.",
        "care_instructions": "Dry clean only. Store wrapped in soft muslin.",
    },
    {
        "name": "Banarasi Katan Zari Brocade",
        "category": "Brocade",
        "color_hex": "#D4AF37",
        "price_per_meter": 620.00,
        "in_stock": True,
        "popularity_score": 92,
        "description": "Exquisite floral jaal brocade woven with metallic gold weft, luxurious for lehengas and festive blouses.",
        "care_instructions": "Dry clean only.",
    },
    {
        "name": "Chanderi Handloom Cotton Silk",
        "category": "Cotton",
        "color_hex": "#3A6073",
        "price_per_meter": 340.00,
        "in_stock": True,
        "popularity_score": 85,
        "description": "Lightweight, sheer, and breathable handloom fabric with subtle golden borders for designer summer Kurtis.",
        "care_instructions": "Gentle hand wash in cold water.",
    },
    {
        "name": "Pure Micro-Viscose Georgette",
        "category": "Georgette",
        "color_hex": "#7653C9",
        "price_per_meter": 280.00,
        "in_stock": True,
        "popularity_score": 88,
        "description": "Supple flowing drape with high crease resistance, excellent for layered Anarkalis and ruffle sleeves.",
        "care_instructions": "Machine wash cold delicate.",
    },
    {
        "name": "Glass Shimmer Organza",
        "category": "Organza",
        "color_hex": "#E6C280",
        "price_per_meter": 420.00,
        "in_stock": True,
        "popularity_score": 94,
        "description": "Ultra-crisp modern translucent organza with pastel shimmer, ideal for trendy puff sleeves and dupattas.",
        "care_instructions": "Gentle steam iron only.",
    },
    {
        "name": "Royal Micro-Velvet 9000",
        "category": "Velvet",
        "color_hex": "#29213D",
        "price_per_meter": 550.00,
        "in_stock": True,
        "popularity_score": 79,
        "description": "Dense, plush deep pile velvet with rich midnight undertones, magnificent for winter wedding jackets and cholis.",
        "care_instructions": "Dry clean only.",
    },
    {
        "name": "Pure South Organic Linen",
        "category": "Linen",
        "color_hex": "#2E7D32",
        "price_per_meter": 490.00,
        "in_stock": True,
        "popularity_score": 81,
        "description": "Natural yarn-dyed organic linen with breathable moisture-wicking weave for modern chic trousers and shirts.",
        "care_instructions": "Hand wash with mild detergent.",
    },
]

def ensure_bundled_fabrics(db: Session):
    count = db.query(FabricItem).count()
    if count == 0:
        for f in BUNDLED_FABRICS:
            db_item = FabricItem(
                user_id=None,
                name=f["name"],
                category=f["category"],
                color_hex=f["color_hex"],
                price_per_meter=f["price_per_meter"],
                in_stock=f["in_stock"],
                popularity_score=f["popularity_score"],
                description=f["description"],
                care_instructions=f["care_instructions"],
            )
            db.add(db_item)
        db.commit()

@router.get("", response_model=List[FabricResponse])
def get_fabrics(
    category: Optional[str] = None,
    db: Session = Depends(get_db)
):
    """
    Publicly accessible fabric catalogue with popularity ranking and price/meter.
    """
    ensure_bundled_fabrics(db)
    query = db.query(FabricItem)
    if category and category.lower() != "all":
        query = query.filter(FabricItem.category == category)
    return query.order_by(FabricItem.popularity_score.desc()).all()

@router.post("", response_model=FabricResponse, status_code=status.HTTP_201_CREATED)
def create_fabric(
    fabric: FabricCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    db_item = FabricItem(
        user_id=current_user.id,
        **fabric.model_dump()
    )
    db.add(db_item)
    db.commit()
    db.refresh(db_item)
    return db_item

@router.put("/{fabric_id}", response_model=FabricResponse)
def update_fabric(
    fabric_id: int,
    fabric_update: FabricUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    item = db.query(FabricItem).filter(FabricItem.id == fabric_id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Fabric not found.")
    for k, v in fabric_update.model_dump(exclude_unset=True).items():
        setattr(item, k, v)
    db.commit()
    db.refresh(item)
    return item
