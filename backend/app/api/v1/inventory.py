from typing import List, Optional
from decimal import Decimal
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.models.user import User
from app.models.inventory import InventoryItem
from app.schemas.inventory import InventoryResponse, InventoryCreate, InventoryUpdate
from app.api.deps import get_current_user

router = APIRouter()

BUNDLED_INVENTORY_STARTER = [
    {"item_name": "Golden Zari Thread Spools (No. 40)", "category": "THREAD", "quantity": 18.0, "unit": "spools", "min_threshold": 5.0, "unit_cost": 45.0},
    {"item_name": "Premium YKK Invisible Concealed Zips (12 inch)", "category": "ZIP", "quantity": 4.0, "unit": "units", "min_threshold": 10.0, "unit_cost": 25.0}, # Low stock trigger
    {"item_name": "Cotton Voile Premium Lining Fabric", "category": "LINING", "quantity": 35.0, "unit": "meters", "min_threshold": 15.0, "unit_cost": 65.0},
    {"item_name": "Brass Reinforced Saree Blouse Hooks (Pack of 50)", "category": "HOOK", "quantity": 6.0, "unit": "packets", "min_threshold": 3.0, "unit_cost": 30.0},
    {"item_name": "Handmade Silk Dori Tassels & Latkans (Pairs)", "category": "LACE", "quantity": 3.0, "unit": "pairs", "min_threshold": 8.0, "unit_cost": 80.0}, # Low stock trigger
    {"item_name": "Hard Canvas Collar & Neck Stiffener Band", "category": "ACCESSORY", "quantity": 12.0, "unit": "meters", "min_threshold": 5.0, "unit_cost": 40.0},
]

def ensure_starter_inventory(db: Session, user_id: int):
    count = db.query(InventoryItem).filter(InventoryItem.user_id == user_id).count()
    if count == 0:
        for item in BUNDLED_INVENTORY_STARTER:
            db_item = InventoryItem(
                user_id=user_id,
                item_name=item["item_name"],
                category=item["category"],
                quantity=Decimal(str(item["quantity"])),
                unit=item["unit"],
                min_threshold=Decimal(str(item["min_threshold"])),
                unit_cost=Decimal(str(item["unit_cost"])),
            )
            db.add(db_item)
        db.commit()

@router.get("", response_model=List[InventoryResponse])
def get_inventory(
    category: Optional[str] = None,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    ensure_starter_inventory(db, current_user.id)
    query = db.query(InventoryItem).filter(InventoryItem.user_id == current_user.id)
    if category and category.upper() != "ALL":
        query = query.filter(InventoryItem.category == category.upper())
    
    items = query.order_by(InventoryItem.category.asc(), InventoryItem.item_name.asc()).all()
    results = []
    for it in items:
        res = InventoryResponse.model_validate(it)
        res.is_low_stock = bool(it.quantity <= it.min_threshold)
        results.append(res)
    return results

@router.post("", response_model=InventoryResponse, status_code=status.HTTP_201_CREATED)
def create_inventory_item(
    item_in: InventoryCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    new_item = InventoryItem(
        user_id=current_user.id,
        **item_in.model_dump()
    )
    db.add(new_item)
    db.commit()
    db.refresh(new_item)

    res = InventoryResponse.model_validate(new_item)
    res.is_low_stock = bool(new_item.quantity <= new_item.min_threshold)
    return res

@router.put("/{item_id}", response_model=InventoryResponse)
def update_inventory_item(
    item_id: int,
    item_update: InventoryUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    item = db.query(InventoryItem).filter(
        InventoryItem.id == item_id,
        InventoryItem.user_id == current_user.id
    ).first()
    if not item:
        raise HTTPException(status_code=404, detail="Inventory item not found")

    for k, v in item_update.model_dump(exclude_unset=True).items():
        setattr(item, k, v)
    db.commit()
    db.refresh(item)

    res = InventoryResponse.model_validate(item)
    res.is_low_stock = bool(item.quantity <= item.min_threshold)
    return res

@router.post("/{item_id}/adjust", response_model=InventoryResponse)
def adjust_inventory_quantity(
    item_id: int,
    delta: float, # can be positive (+5) or negative (-2)
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    item = db.query(InventoryItem).filter(
        InventoryItem.id == item_id,
        InventoryItem.user_id == current_user.id
    ).first()
    if not item:
        raise HTTPException(status_code=404, detail="Inventory item not found")

    new_qty = float(item.quantity) + delta
    if new_qty < 0:
        new_qty = 0.0
    item.quantity = Decimal(str(new_qty))
    db.commit()
    db.refresh(item)

    res = InventoryResponse.model_validate(item)
    res.is_low_stock = bool(item.quantity <= item.min_threshold)
    return res

@router.delete("/{item_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_inventory_item(
    item_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    item = db.query(InventoryItem).filter(
        InventoryItem.id == item_id,
        InventoryItem.user_id == current_user.id
    ).first()
    if not item:
        raise HTTPException(status_code=404, detail="Inventory item not found")
    db.delete(item)
    db.commit()
    return None
