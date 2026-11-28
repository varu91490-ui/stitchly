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
    # ---------------------------------------------------------
    # A. BLOUSE PATTERNS (10 Designs)
    # ---------------------------------------------------------
    {
        "design_code": "BL-101",
        "title": "Traditional South Indian Silk Blouse",
        "category": "blouse",
        "svg_icon": "traditional-blouse",
        "description": "Classic four-dart tailored cut with authentic golden zari temple border on back and sleeves.",
        "tags": "traditional, silk, temple-border, classic",
        "difficulty_level": "Medium",
    },
    {
        "design_code": "BL-102",
        "title": "Bridal Peacock Maggam Blouse",
        "category": "blouse",
        "svg_icon": "bridal-maggam",
        "description": "Exquisite bridal hand-embroidered zardozi peacock motif along the deep curved back and elbow cuffs.",
        "tags": "bridal, peacock, maggam, zardozi",
        "difficulty_level": "Bridal",
    },
    {
        "design_code": "BL-103",
        "title": "Cutwork Floral Embroidery Blouse",
        "category": "blouse",
        "svg_icon": "cutwork-blouse",
        "description": "Delicate scalloped cutwork embroidery along the back waistline and neck with sheer organza backing.",
        "tags": "embroidery, cutwork, floral, festive",
        "difficulty_level": "Advanced",
    },
    {
        "design_code": "BL-104",
        "title": "Simple Daily-Wear Cotton Blouse",
        "category": "blouse",
        "svg_icon": "simple-cotton",
        "description": "Comfortable front-hook 4-tuck breathable cotton blouse with matching piping and clean hem.",
        "tags": "simple, cotton, daily-wear, comfortable",
        "difficulty_level": "Easy",
    },
    {
        "design_code": "BL-105",
        "title": "Designer Asymmetric Yoke Blouse",
        "category": "blouse",
        "svg_icon": "asymmetric-blouse",
        "description": "Haute couture crossover wrap bodice with hand-carved mother-of-pearl buttons and contrast silk yoke.",
        "tags": "designer, asymmetric, modern, chic",
        "difficulty_level": "Advanced",
    },
    {
        "design_code": "BL-106",
        "title": "Contemporary Peplum Tailored Blouse",
        "category": "blouse",
        "svg_icon": "peplum-blouse",
        "description": "Modern flared peplum waist with structured sweetheart neckline and invisible concealed side zipper.",
        "tags": "contemporary, peplum, lehenga, indo-western",
        "difficulty_level": "Medium",
    },
    {
        "design_code": "BL-107",
        "title": "Back-Design Double Cutout Blouse",
        "category": "blouse",
        "svg_icon": "back-cutout",
        "description": "Double diamond keyhole back opening with handcrafted silk dori and brass ghungroo latkan tassels.",
        "tags": "back-design, cutout, keyhole, tassels",
        "difficulty_level": "Advanced",
    },
    {
        "design_code": "BL-108",
        "title": "High-Neck Sheer Illusion Blouse",
        "category": "blouse",
        "svg_icon": "high-neck-blouse",
        "description": "Victorian-inspired high neckline in sheer French net layered with floral lace thread applique.",
        "tags": "high-neck, sheer, net, modern",
        "difficulty_level": "Bridal",
    },
    {
        "design_code": "BL-109",
        "title": "Princess Cut Classic Padded Blouse",
        "category": "blouse",
        "svg_icon": "princess-cut",
        "description": "Contoured three-piece princess seam cut with seamless padded bust cups and back potli button row.",
        "tags": "princess-cut, padded, structured, sleek",
        "difficulty_level": "Medium",
    },
    {
        "design_code": "BL-110",
        "title": "Velvet Royal Zardozi Blouse",
        "category": "blouse",
        "svg_icon": "velvet-royal",
        "description": "Plush midnight micro-velvet choli embellished with antique gold threadwork and ruby stone accents.",
        "tags": "velvet, royal, antique-gold, winter-bridal",
        "difficulty_level": "Bridal",
    },

    # ---------------------------------------------------------
    # B. NECK DESIGNS (10 Designs)
    # ---------------------------------------------------------
    {
        "design_code": "NK-201",
        "title": "Classic Deep Round Neck",
        "category": "neck",
        "svg_icon": "round-neck",
        "description": "Universally flattering smooth curved round neckline reinforced with fine metallic gold piping.",
        "tags": "round, classic, universal, piping",
        "difficulty_level": "Easy",
    },
    {
        "design_code": "NK-202",
        "title": "Geometric Square Cut Neck",
        "category": "neck",
        "svg_icon": "square-neck",
        "description": "Sharp right-angled square neckline that highlights collarbones and complements structured silk sarees.",
        "tags": "square, geometric, silk, clean",
        "difficulty_level": "Easy",
    },
    {
        "design_code": "NK-203",
        "title": "Wide Bateau Boat Neck",
        "category": "neck",
        "svg_icon": "boat-neck",
        "description": "Graceful boat neckline running horizontal along clavicles with subtle micro-pearl beaded border.",
        "tags": "boat-neck, pearls, elegant, modern",
        "difficulty_level": "Medium",
    },
    {
        "design_code": "NK-204",
        "title": "Sculpted Plunging V-Neck",
        "category": "neck",
        "svg_icon": "v-neck",
        "description": "Sharp elongated V neckline bordered with scalloped zari lace trim and internal canvas stay.",
        "tags": "v-neck, plunge, scalloped, sharp",
        "difficulty_level": "Medium",
    },
    {
        "design_code": "NK-205",
        "title": "Graceful Deep U-Neck",
        "category": "neck",
        "svg_icon": "u-neck",
        "description": "Deep feminine U-shaped neckline for back and front, accented with contrast hand-rolled piping.",
        "tags": "u-neck, deep-back, feminine, contrast",
        "difficulty_level": "Easy",
    },
    {
        "design_code": "NK-206",
        "title": "Royal Sweetheart Neck",
        "category": "neck",
        "svg_icon": "sweetheart-neck",
        "description": "Heart-shaped contoured neckline with delicate hand embroidery or fine golden thread piping.",
        "tags": "sweetheart, bridal, romantic, festive",
        "difficulty_level": "Medium",
    },
    {
        "design_code": "NK-207",
        "title": "Victorian High Neck Collar",
        "category": "neck",
        "svg_icon": "high-neck",
        "description": "Regal closed collar band sitting close to the neck with teardrop keyhole and hook closure at the back.",
        "tags": "high-neck, victorian, regal, formal",
        "difficulty_level": "Medium",
    },
    {
        "design_code": "NK-208",
        "title": "Mandarin Collar Neck with Slit",
        "category": "neck",
        "svg_icon": "mandarin-collar",
        "description": "Stand-up Chinese mandarin collar with 2-inch central V slit, suitable for Kurtis and party blouses.",
        "tags": "mandarin, collar, kurti, slit",
        "difficulty_level": "Medium",
    },
    {
        "design_code": "NK-209",
        "title": "Modern Back-Open Deep Neck",
        "category": "neck",
        "svg_icon": "back-open",
        "description": "Seductive deep open back with triple crossover criss-cross cords and ornamental brass latkans.",
        "tags": "back-open, latkans, criss-cross, glamorous",
        "difficulty_level": "Advanced",
    },
    {
        "design_code": "NK-210",
        "title": "Traditional Potli Button Back-Neck",
        "category": "neck",
        "svg_icon": "potli-back",
        "description": "Timeless traditional back neckline lined with a close row of matching hand-rolled silk potli buttons.",
        "tags": "potli-buttons, traditional, back-neck, artisan",
        "difficulty_level": "Advanced",
    },

    # ---------------------------------------------------------
    # C. SLEEVE DESIGNS (10 Designs)
    # ---------------------------------------------------------
    {
        "design_code": "SL-301",
        "title": "Classic Tailored Short Sleeve",
        "category": "sleeve",
        "svg_icon": "short-sleeve",
        "description": "Clean 5-inch tailored short sleeve with invisible hand-hemming and comfortable armhole curve.",
        "tags": "short, classic, comfortable, daily",
        "difficulty_level": "Easy",
    },
    {
        "design_code": "SL-302",
        "title": "Graceful Elbow-Length Sleeve",
        "category": "sleeve",
        "svg_icon": "elbow-sleeve",
        "description": "10-inch sleeve ending right above the elbow, structured for Kanjeevaram and Ilkal border display.",
        "tags": "elbow, structured, border, popular",
        "difficulty_level": "Medium",
    },
    {
        "design_code": "SL-303",
        "title": "Churidar Full-Length Sleeve",
        "category": "sleeve",
        "svg_icon": "full-sleeve",
        "description": "Fitted wrist-length sleeve with soft gathers (churis) at the cuff, royal look for Anarkalis.",
        "tags": "full-length, churidar, gathers, royal",
        "difficulty_level": "Medium",
    },
    {
        "design_code": "SL-304",
        "title": "Heritage Kannada Puff Sleeve",
        "category": "sleeve",
        "svg_icon": "puff-sleeve",
        "description": "Authentic gathered puff shoulder sleeve with a 2-inch brocade border cuff, signature South Indian style.",
        "tags": "puff, heritage, south-indian, traditional",
        "difficulty_level": "Advanced",
    },
    {
        "design_code": "SL-305",
        "title": "Flared Double-Bell Sleeve",
        "category": "sleeve",
        "svg_icon": "bell-sleeve",
        "description": "Tiered flowing bell sleeve with soft georgette or organza flounce, adding dramatic movement.",
        "tags": "bell, flared, organza, modern",
        "difficulty_level": "Medium",
    },
    {
        "design_code": "SL-306",
        "title": "Layered Frill Ruffle Sleeve",
        "category": "sleeve",
        "svg_icon": "frill-sleeve",
        "description": "Double-layered cascading frills along the armhole cap creating a feminine butterfly wing effect.",
        "tags": "frill, ruffle, butterfly, trendy",
        "difficulty_level": "Medium",
    },
    {
        "design_code": "SL-307",
        "title": "Hand-Embroidered Zardozi Sleeve",
        "category": "sleeve",
        "svg_icon": "embroidered-sleeve",
        "description": "Intricate hand zardozi and aari work covering the outer bicep in traditional mango and floral jaal.",
        "tags": "embroidered, zardozi, aari, bridal",
        "difficulty_level": "Bridal",
    },
    {
        "design_code": "SL-308",
        "title": "Designer Petal Tulip Sleeve",
        "category": "sleeve",
        "svg_icon": "tulip-sleeve",
        "description": "Overlapping curved tulip petal sleeve cut with contrast piping along the curved overlap seam.",
        "tags": "designer, tulip, petal, chic",
        "difficulty_level": "Advanced",
    },
    {
        "design_code": "SL-309",
        "title": "Brocade Temple Border Sleeve",
        "category": "sleeve",
        "svg_icon": "border-sleeve",
        "description": "Elbow-length sleeve dominated by a pure gold zari temple border and scalloped hemline.",
        "tags": "border, temple, brocade, traditional",
        "difficulty_level": "Medium",
    },
    {
        "design_code": "SL-310",
        "title": "Traditional Cap Sleeve with Piping",
        "category": "sleeve",
        "svg_icon": "cap-sleeve",
        "description": "Minimalist rounded cap sleeve covering just the shoulder cap, finished with dual contrast silk piping.",
        "tags": "cap, minimalist, piping, summer",
        "difficulty_level": "Easy",
    },
]

def ensure_bundled_designs(db: Session):
    """
    Ensures all 30 standard tailoring design templates are seeded in the database.
    Checks each design by its unique design_code and inserts any that are missing.
    """
    existing_codes = set(code[0] for code in db.query(DesignGalleryItem.design_code).all())
    to_add = []
    for item in BUNDLED_DESIGNS:
        if item["design_code"] not in existing_codes:
            to_add.append(DesignGalleryItem(
                user_id=None,
                design_code=item["design_code"],
                title=item["title"],
                category=item["category"],
                svg_icon=item["svg_icon"],
                description=item["description"],
                tags=item["tags"],
                difficulty_level=item["difficulty_level"]
            ))
    if to_add:
        db.add_all(to_add)
        db.commit()

@router.get("", response_model=List[DesignGalleryResponse])
def get_gallery_designs(
    category: Optional[str] = None,
    db: Session = Depends(get_db)
):
    ensure_bundled_designs(db)
    query = db.query(DesignGalleryItem)
    if category and category.lower() != "all":
        query = query.filter(DesignGalleryItem.category == category.lower())
    
    return query.order_by(DesignGalleryItem.design_code.asc()).all()

@router.post("", response_model=DesignGalleryResponse, status_code=status.HTTP_201_CREATED)
def create_custom_design(
    design_in: DesignGalleryCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    existing = db.query(DesignGalleryItem).filter(DesignGalleryItem.design_code == design_in.design_code).first()
    if existing:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Design code '{design_in.design_code}' already exists."
        )

    db_item = DesignGalleryItem(
        user_id=current_user.id,
        **design_in.model_dump()
    )
    db.add(db_item)
    db.commit()
    db.refresh(db_item)
    return db_item
