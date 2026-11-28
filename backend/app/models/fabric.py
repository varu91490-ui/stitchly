from sqlalchemy import Column, Integer, String, Numeric, Text, Boolean, DateTime, ForeignKey, Index
from sqlalchemy.sql import func
from app.core.database import Base

class FabricItem(Base):
    __tablename__ = "fabrics"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=True) # None = system default catalog
    name = Column(String(100), nullable=False, index=True)
    category = Column(String(50), nullable=False) # Silk, Cotton, Brocade, Georgette, Linen, Velvet
    color_hex = Column(String(10), default="#7653C9") # visual swatch
    price_per_meter = Column(Numeric(10, 2), nullable=False, default=0.00)
    in_stock = Column(Boolean, default=True)
    popularity_score = Column(Integer, default=50) # computed from order choices
    description = Column(Text, nullable=True)
    care_instructions = Column(String(255), nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    __table_args__ = (
        Index("idx_fabric_category", "category"),
    )
