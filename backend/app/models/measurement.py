from datetime import datetime, timezone
from sqlalchemy import Column, Integer, String, Text, DateTime, ForeignKey, Index
from sqlalchemy.orm import relationship
from app.core.database import Base

class Measurement(Base):
    __tablename__ = "measurements"

    id = Column(Integer, primary_key=True, autoincrement=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False, index=True)
    customer_id = Column(Integer, ForeignKey("customers.id"), nullable=False, index=True)
    garment_type = Column(String(50), nullable=False, index=True) # blouse, kurti, salwar, trouser, suit, custom
    title = Column(String(100), nullable=True) # e.g. "Standard Blouse", "Bridal Fit"
    measurements_data = Column(Text, nullable=False) # JSON encoded key-value pairs (shoulder, bust, waist, length, etc.)
    unit = Column(String(10), default="inches", nullable=False) # inches, cm
    notes = Column(Text, nullable=True)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc), nullable=False)
    updated_at = Column(DateTime, default=lambda: datetime.now(timezone.utc), onupdate=lambda: datetime.now(timezone.utc), nullable=False)

    user = relationship("User", back_populates="measurements")
    customer = relationship("Customer", back_populates="measurements")

    __table_args__ = (
        Index("idx_meas_user_customer", "user_id", "customer_id"),
        Index("idx_meas_garment", "user_id", "garment_type"),
    )
