from sqlalchemy import Column, Integer, String, Numeric, DateTime, ForeignKey, Index
from sqlalchemy.sql import func
from app.core.database import Base

class InventoryItem(Base):
    __tablename__ = "inventory_items"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False, index=True)
    item_name = Column(String(100), nullable=False)
    category = Column(String(50), nullable=False) # THREAD, ZIP, BUTTON, LINING, HOOK, LACE, ACCESSORY
    quantity = Column(Numeric(10, 2), default=0.00, nullable=False)
    unit = Column(String(20), default="units") # units, meters, spools, packets, rolls
    min_threshold = Column(Numeric(10, 2), default=5.00) # alert when quantity <= min_threshold
    unit_cost = Column(Numeric(10, 2), default=0.00)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now())

    __table_args__ = (
        Index("idx_inventory_user_cat", "user_id", "category"),
    )
