from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.models.user import User
from app.models.customer import Customer
from app.models.measurement import Measurement
from app.schemas.measurement import MeasurementCreate, MeasurementUpdate, MeasurementResponse
from app.api.deps import get_current_user

router = APIRouter()

@router.get("", response_model=List[MeasurementResponse])
def list_measurements(
    customer_id: Optional[int] = None,
    garment_type: Optional[str] = None,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    query = db.query(Measurement).filter(Measurement.user_id == current_user.id)
    if customer_id:
        query = query.filter(Measurement.customer_id == customer_id)
    if garment_type:
        query = query.filter(Measurement.garment_type == garment_type.lower().strip())
    return query.order_by(Measurement.updated_at.desc()).all()

@router.get("/customer/{customer_id}", response_model=List[MeasurementResponse])
def get_measurements_by_customer(
    customer_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    return db.query(Measurement).filter(
        Measurement.user_id == current_user.id,
        Measurement.customer_id == customer_id
    ).order_by(Measurement.updated_at.desc()).all()

@router.post("", response_model=MeasurementResponse, status_code=status.HTTP_201_CREATED)
def create_measurement(
    data: MeasurementCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    # Verify customer belongs to this user
    customer = db.query(Customer).filter(
        Customer.id == data.customer_id,
        Customer.user_id == current_user.id
    ).first()
    if not customer:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="ಗ್ರಾಹಕರು ಕಂಡುಬಂದಿಲ್ಲ (Customer not found)"
        )

    meas = Measurement(
        user_id=current_user.id,
        customer_id=data.customer_id,
        garment_type=data.garment_type.lower().strip(),
        title=data.title,
        measurements_data=data.measurements_data,
        unit=data.unit or "inches",
        notes=data.notes
    )
    db.add(meas)
    db.commit()
    db.refresh(meas)
    return meas

@router.get("/{id}", response_model=MeasurementResponse)
def get_measurement(
    id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    meas = db.query(Measurement).filter(
        Measurement.id == id,
        Measurement.user_id == current_user.id
    ).first()
    if not meas:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="ಅಳತೆ ದಾಖಲೆ ಕಂಡುಬಂದಿಲ್ಲ (Measurement not found)"
        )
    return meas

@router.put("/{id}", response_model=MeasurementResponse)
def update_measurement(
    id: int,
    data: MeasurementUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    meas = db.query(Measurement).filter(
        Measurement.id == id,
        Measurement.user_id == current_user.id
    ).first()
    if not meas:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="ಅಳತೆ ದಾಖಲೆ ಕಂಡುಬಂದಿಲ್ಲ (Measurement not found)"
        )

    if data.title is not None:
        meas.title = data.title
    if data.measurements_data is not None:
        meas.measurements_data = data.measurements_data
    if data.unit is not None:
        meas.unit = data.unit
    if data.notes is not None:
        meas.notes = data.notes

    db.commit()
    db.refresh(meas)
    return meas

@router.delete("/{id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_measurement(
    id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    meas = db.query(Measurement).filter(
        Measurement.id == id,
        Measurement.user_id == current_user.id
    ).first()
    if not meas:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="ಅಳತೆ ದಾಖಲೆ ಕಂಡುಬಂದಿಲ್ಲ (Measurement not found)"
        )
    db.delete(meas)
    db.commit()
    return None
