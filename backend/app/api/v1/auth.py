from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.core.security import verify_password, get_password_hash, create_access_token
from app.models.user import User
from app.schemas.auth import UserCreate, UserResponse, Token
from app.api.deps import get_current_user
from app.services.demo_seeder import seed_demo_boutique

router = APIRouter()

@router.post("/register", response_model=Token, status_code=status.HTTP_201_CREATED)
def register(user_in: UserCreate, db: Session = Depends(get_db)):
    # Check if username exists
    existing = db.query(User).filter(User.username == user_in.username.strip().lower()).first()
    if existing:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="ಈ ಬಳಕೆದಾರರ ಹೆಸರು ಈಗಾಗಲೇ ಬಳಕೆಯಲ್ಲಿದೆ (Username already registered)"
        )
    
    hashed_pwd = get_password_hash(user_in.password)
    user = User(
        name=user_in.name.strip(),
        username=user_in.username.strip().lower(),
        password_hash=hashed_pwd,
        shop_name=user_in.shop_name.strip() if user_in.shop_name else None,
        phone=user_in.phone.strip() if user_in.phone else None,
        preferred_language=user_in.preferred_language or "kn",
        is_demo=False
    )
    db.add(user)
    db.commit()
    db.refresh(user)

    token = create_access_token(user.id)
    return Token(
        access_token=token,
        token_type="bearer",
        user_id=user.id,
        name=user.name,
        username=user.username,
        shop_name=user.shop_name,
        phone=user.phone,
        preferred_language=user.preferred_language,
        is_demo=user.is_demo
    )

@router.post("/login", response_model=Token)
def login(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
    username_clean = form_data.username.strip().lower()
    user = db.query(User).filter(User.username == username_clean).first()
    if not user or not verify_password(form_data.password, user.password_hash):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="ಬಳಕೆದಾರರ ಹೆಸರು ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್ ತಪ್ಪಾಗಿದೆ (Incorrect username or password)",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    token = create_access_token(user.id)
    return Token(
        access_token=token,
        token_type="bearer",
        user_id=user.id,
        name=user.name,
        username=user.username,
        shop_name=user.shop_name,
        phone=user.phone,
        preferred_language=user.preferred_language,
        is_demo=user.is_demo
    )

@router.post("/demo-login", response_model=Token)
def demo_login(db: Session = Depends(get_db)):
    """
    Creates or retrieves an isolated, pre-populated demonstration boutique account
    specifically designed for competition judges and interactive evaluation.
    """
    demo_username = "demo_judge"
    demo_user = db.query(User).filter(User.username == demo_username).first()
    
    if not demo_user:
        demo_user = User(
            name="Judge Evaluation (ನ್ಯಾಯಾಧೀಶರ ಡೆಮೋ)",
            username=demo_username,
            password_hash=get_password_hash("StitchlyDemo2026!"),
            shop_name="Royal Lavender Boutique & Tailoring Studio",
            phone="9876543210",
            preferred_language="en",
            is_demo=True
        )
        db.add(demo_user)
        db.commit()
        db.refresh(demo_user)
    
    # Ensure realistic sample data is seeded for the demo account
    seed_demo_boutique(db, demo_user)

    token = create_access_token(demo_user.id)
    return Token(
        access_token=token,
        token_type="bearer",
        user_id=demo_user.id,
        name=demo_user.name,
        username=demo_user.username,
        shop_name=demo_user.shop_name,
        phone=demo_user.phone,
        preferred_language=demo_user.preferred_language,
        is_demo=True
    )

@router.get("/me", response_model=UserResponse)
def get_me(current_user: User = Depends(get_current_user)):
    return current_user
