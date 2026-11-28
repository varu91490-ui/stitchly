from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.models.user import User
from app.models.design_gallery import DesignGalleryItem
from app.schemas.gallery import DesignGalleryResponse, DesignGalleryCreate
from app.api.deps import get_current_user

router = APIRouter()

BUNDLED_DESIGNS = [
    {
        "design_code": "BL-101",
        "title": "Royal Princess Cut Blouse",
        "category": "blouse",
        "svg_icon": "princess-cut",
        "description": "Flawless three-piece princess seam with padded bust structure, front hook, and deep curved sweetheart back.",
        "tags": "princess, padded, bridal, sweetheart",
        "difficulty_level": "Bridal",
    },
    {
        "design_code": "BL-102",
        "title": "Boat Neck with Keyhole Back",
        "category": "blouse",
        "svg_icon": "boat-neck",
        "description": "High boat neck collar line with elegant teardrop keyhole back and silk dori hanging latkan tassels.",
        "tags": "boat-neck, keyhole, modern, silk",
        "difficulty_level": "Medium",
    },
    {
        "design_code": "BL-103",
        "title": "Deep U-Back with Zari Latkans",
        "category": "blouse",
        "svg_icon": "deep-u",
        "description": "Classic South Indian bridal deep U back neckline reinforced with contrast golden piping and custom thread tassels.",
        "tags": "deep-u, traditional, zari, latkans",
        "difficulty_level": "Advanced",
    },
    {
        "design_code": "NK-201",
        "title": "Mandarin Collar Neckline",
        "category": "neck",
        "svg_icon": "mandarin-collar",
        "description": "Formal Chinese stand-up collar with small V-slit opening, ideal for designer Kurtis and party wear shirts.",
        "tags": "collar, formal, kurti, corporate",
        "difficulty_level": "Medium",
    },
    {
        "design_code": "NK-202",
        "title": "Sweetheart Neck with Embroidered Border",
        "category": "neck",
        "svg_icon": "sweetheart",
        "description": "Heart-shaped flattering neckline bordered with delicate golden threadwork or mirror embroidery accents.",
        "tags": "sweetheart, festive, mirror-work",
        "difficulty_level": "Easy",
    },
    {
        "design_code": "NK-203",
        "title": "Square Cut Neckline with Lace",
        "category": "neck",
        "svg_icon": "square-neck",
        "description": "Geometric clean square cut for front and back necklines, accented with matching scalloped lace borders.",
        "tags": "square, cotton, casual, lace",
        "difficulty_level": "Easy",
    },
    {
        "design_code": "SL-301",
        "title": "Heritage Kannada Puff Sleeves",
        "category": "sleeve",
        "svg_icon": "puff-sleeve",
        "description": "Authentic gathered puff shoulder sleeve with a 2-inch brocade border cuff, signature of traditional Ilkal and Kanjeevaram sarees.",
        "tags": "puff, heritage, kanjeevaram, traditional",
        "difficulty_level": "Advanced",
    },
    {
        "design_code": "SL-302",
        "title": "Elbow-Length Maggam Zardozi Sleeve",
        "category": "sleeve",
        "svg_icon": "elbow-sleeve",
        "description": "Graceful 10-inch elbow sleeve covered with peacock or mango motif hand zardozi gold embroidery.",
        "tags": "elbow, maggam, bridal, zardozi",
        "difficulty_level": "Bridal",
    },
    {
        "design_code": "SL-303",
        "title": "Flared Double-Bell Sleeves",
        "category": "sleeve",
        "svg_icon": "bell-sleeve",
        "description": "Tiered flowing bell sleeve with soft georgette or chiffon flounce, perfect for contemporary Kurtis and Indo-Western gowns.",
        "tags": "bell, flared, georgette, modern",
        "difficulty_level": "Medium",
    },
]

def ensure_bundled_designs(db: Session):
    count = db.query(DesignGalleryItem).count()
    if count == 0:
        for item in BUNDLED_DESIGNS:
            db_item = DesignGalleryItem(
                user_id=None,
                design_code=item["design_code"],
                title=item["title"],
                category=item["category"],
                svg_icon=item["svg_icon"],
                description=item["description"],
                tags=item["tags"],
                difficulty_level=item["difficulty_level"],
            )
            db.add(db_item)
        db.commit()

@router.get("", response_model=List[DesignGalleryResponse])
def get_designs(
    category: Optional[str] = None,
    db: Session = Depends(get_db)
):
    """
    Publicly accessible design catalogue.
    Returns bundled boutique blouse, neckline, and sleeve patterns.
    """
    ensure_bundled_designs(db)
    query = db.query(DesignGalleryItem)
    if category and category.lower() != "all":
        query = query.filter(DesignGalleryItem.category == category.lower())
    return query.order_by(DesignGalleryItem.id.asc()).all()

@router.post("", response_model=DesignGalleryResponse, status_code=status.HTTP_201_CREATED)
def create_custom_design(
    design: DesignGalleryCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """
    Allows a boutique tailor to register a custom studio design pattern.
    """
    existing = db.query(DesignGalleryItem).filter(DesignGalleryItem.design_code == design.design_code).first()
    if existing:
        raise HTTPException(status_code=400, detail="Design code already exists.")
    
    db_item = DesignGalleryItem(
        user_id=current_user.id,
        **design.model_dump()
    )
    db.add(db_item)
    db.commit()
    db.refresh(db_item)
    return db_item
