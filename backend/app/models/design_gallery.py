from sqlalchemy import Column, Integer, String, Text, DateTime, ForeignKey, Index
from sqlalchemy.sql import func
from app.core.database import Base

class DesignGalleryItem(Base):
    __tablename__ = "design_gallery_items"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=True) # None = system default template
    design_code = Column(String(50), nullable=False, unique=True, index=True) # e.g. BL-101, NK-201
    title = Column(String(100), nullable=False)
    category = Column(String(50), nullable=False, index=True) # blouse, neck, sleeve, lehenga, gown
    svg_icon = Column(String(50), nullable=True) # icon identifier or bundled asset name
    image_url = Column(Text, nullable=True) # bundled local asset path or data URL
    description = Column(Text, nullable=True)
    tags = Column(String(255), nullable=True) # comma-separated tags
    difficulty_level = Column(String(20), default="Medium") # Easy, Medium, Advanced, Bridal
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    __table_args__ = (
        Index("idx_design_category", "category"),
    )
