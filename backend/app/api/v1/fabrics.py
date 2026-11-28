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
        "name": "Pure Handloom South Cotton",
        "category": "Cotton",
        "color_hex": "#2E5B88",
        "price_per_meter": 240.00,
        "in_stock": True,
        "popularity_score": 95,
        "description": "Breathable 100% natural organic handloom cotton, perfect for summer daily blouses and comfort kurtis.",
        "care_instructions": "Hand wash cold with mild detergent.",
    },
    {
        "name": "Pure Mysore Mulberry Silk",
        "category": "Silk",
        "color_hex": "#8B1E3F",
        "price_per_meter": 890.00,
        "in_stock": True,
        "popularity_score": 98,
        "description": "Rich 100% natural lustrous Mysore silk woven with pure zari threads, ideal for royal bridal wedding blouses.",
        "care_instructions": "Dry clean only. Store wrapped in soft muslin.",
    },
    {
        "name": "Banarasi Katan Zari Brocade",
        "category": "Banarasi Silk",
        "color_hex": "#C6A66B",
        "price_per_meter": 750.00,
        "in_stock": True,
        "popularity_score": 96,
        "description": "Exquisite floral jaal brocade woven with metallic gold weft, luxurious for lehengas and festive blouses.",
        "care_instructions": "Dry clean only.",
    },
    {
        "name": "French Crinkle Pure Chiffon",
        "category": "Chiffon",
        "color_hex": "#E88E8E",
        "price_per_meter": 320.00,
        "in_stock": True,
        "popularity_score": 82,
        "description": "Airy, lightweight translucent fabric with soft crinkle texture for flowing dupattas and sheer sleeves.",
        "care_instructions": "Gentle hand wash in cold water.",
    },
    {
        "name": "Micro-Viscose Fluid Georgette",
        "category": "Georgette",
        "color_hex": "#233653",
        "price_per_meter": 280.00,
        "in_stock": True,
        "popularity_score": 89,
        "description": "Supple flowing drape with high crease resistance, excellent for layered Anarkalis and ruffle sleeves.",
        "care_instructions": "Machine wash delicate cold.",
    },
    {
        "name": "Royal Micro-Velvet 9000",
        "category": "Velvet",
        "color_hex": "#17243A",
        "price_per_meter": 550.00,
        "in_stock": True,
        "popularity_score": 78,
        "description": "Dense, plush deep pile velvet with rich midnight undertones, magnificent for winter wedding jackets and cholis.",
        "care_instructions": "Dry clean only.",
    },
    {
        "name": "Organic Yarn-Dyed Pure Linen",
        "category": "Linen",
        "color_hex": "#3A6073",
        "price_per_meter": 480.00,
        "in_stock": True,
        "popularity_score": 84,
        "description": "Natural yarn-dyed organic linen with breathable moisture-wicking weave for modern chic trousers and shirts.",
        "care_instructions": "Hand wash with mild detergent.",
    },
    {
        "name": "Duchess Heavy Luster Satin",
        "category": "Satin",
        "color_hex": "#D4AF37",
        "price_per_meter": 360.00,
        "in_stock": True,
        "popularity_score": 86,
        "description": "High-sheen heavyweight bridal satin with substantial body, structured for gowns and luxury corsets.",
        "care_instructions": "Dry clean or gentle steam.",
    },
    {
        "name": "Pure Silk Crepe-de-Chine",
        "category": "Crepe",
        "color_hex": "#6B4226",
        "price_per_meter": 520.00,
        "in_stock": True,
        "popularity_score": 80,
        "description": "Subtly pebbled texture with graceful fluid drape, flattering for contemporary sarees and designer shirts.",
        "care_instructions": "Dry clean recommended.",
    },
    {
        "name": "Glass Shimmer Tissue Organza",
        "category": "Organza",
        "color_hex": "#E8D9B8",
        "price_per_meter": 420.00,
        "in_stock": True,
        "popularity_score": 92,
        "description": "Ultra-crisp modern translucent organza with metallic gold weave, ideal for trendy puff sleeves and dupattas.",
        "care_instructions": "Gentle steam iron only.",
    },
    {
        "name": "Fine Hexagonal Bridal Tulle Net",
        "category": "Net",
        "color_hex": "#C5B4E3",
        "price_per_meter": 190.00,
        "in_stock": False, # Demonstration of out-of-stock item with enquiry
        "popularity_score": 75,
        "description": "Soft micro-hexagonal nylon net for flared lehenga underskirts, veil caps, and sheer neckline yokes.",
        "care_instructions": "Cool rinse only.",
    },
    {
        "name": "Heavy Slub Twill Rayon",
        "category": "Rayon",
        "color_hex": "#2D5A27",
        "price_per_meter": 220.00,
        "in_stock": True,
        "popularity_score": 88,
        "description": "Silky-smooth heavy modal rayon with textured slub lines, comfortable for daily A-line kurtas.",
        "care_instructions": "Machine wash cold inside out.",
    },
]

def ensure_bundled_fabrics(db: Session):
    existing_names = set(name[0] for name in db.query(FabricItem.name).all())
    to_add = []
    for f in BUNDLED_FABRICS:
        if f["name"] not in existing_names:
            to_add.append(FabricItem(
                user_id=None,
                name=f["name"],
                category=f["category"],
                color_hex=f["color_hex"],
                price_per_meter=f["price_per_meter"],
                in_stock=f["in_stock"],
                popularity_score=f["popularity_score"],
                description=f["description"],
                care_instructions=f["care_instructions"],
            ))
    if to_add:
        db.add_all(to_add)
        db.commit()

@router.get("", response_model=List[FabricResponse])
def get_fabrics(
    category: Optional[str] = None,
    db: Session = Depends(get_db)
):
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

@router.delete("/{fabric_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_fabric(
    fabric_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    item = db.query(FabricItem).filter(FabricItem.id == fabric_id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Fabric not found.")
    db.delete(item)
    db.commit()
    return None
