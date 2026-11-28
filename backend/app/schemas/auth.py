from typing import Optional
from datetime import datetime
from pydantic import BaseModel, Field, ConfigDict

class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user_id: int
    name: str
    username: str
    shop_name: Optional[str] = None
    phone: Optional[str] = None
    preferred_language: str = "kn"
    is_demo: bool = False

class TokenData(BaseModel):
    user_id: Optional[int] = None
    username: Optional[str] = None

class UserCreate(BaseModel):
    name: str = Field(..., min_length=2, max_length=100)
    username: str = Field(..., min_length=3, max_length=100)
    password: str = Field(..., min_length=4)
    shop_name: Optional[str] = Field(None, max_length=150)
    phone: Optional[str] = Field(None, max_length=30)
    preferred_language: Optional[str] = Field("kn", max_length=10)

class UserLogin(BaseModel):
    username: str
    password: str

class UserResponse(BaseModel):
    id: int
    name: str
    username: str
    shop_name: Optional[str] = None
    phone: Optional[str] = None
    preferred_language: str = "kn"
    is_demo: bool = False
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)
