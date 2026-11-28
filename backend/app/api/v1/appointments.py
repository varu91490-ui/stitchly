from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.models.user import User
from app.models.customer import Customer
from app.models.appointment import Appointment
from app.schemas.appointment import AppointmentResponse, AppointmentCreate, AppointmentUpdate
from app.api.deps import get_current_user

router = APIRouter()

@router.get("", response_model=List[AppointmentResponse])
def get_appointments(
    status_filter: Optional[str] = None,
    customer_id: Optional[int] = None,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    query = db.query(Appointment, Customer.name.label("customer_name"))\
        .join(Customer, Appointment.customer_id == Customer.id)\
        .filter(Appointment.user_id == current_user.id)
    
    if status_filter:
        query = query.filter(Appointment.status == status_filter.upper())
    if customer_id:
        query = query.filter(Appointment.customer_id == customer_id)
    
    results = query.order_by(Appointment.scheduled_at.asc()).all()
    
    response_items = []
    for appt, c_name in results:
        res = AppointmentResponse.model_validate(appt)
        res.customer_name = c_name
        response_items.append(res)
    return response_items

@router.post("", response_model=AppointmentResponse, status_code=status.HTTP_201_CREATED)
def create_appointment(
    appt_in: AppointmentCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    customer = db.query(Customer).filter(
        Customer.id == appt_in.customer_id,
        Customer.user_id == current_user.id
    ).first()
    if not customer:
        raise HTTPException(status_code=404, detail="Customer not found")

    new_appt = Appointment(
        user_id=current_user.id,
        **appt_in.model_dump()
    )
    db.add(new_appt)
    db.commit()
    db.refresh(new_appt)

    res = AppointmentResponse.model_validate(new_appt)
    res.customer_name = customer.name
    return res

@router.put("/{appt_id}", response_model=AppointmentResponse)
def update_appointment(
    appt_id: int,
    appt_update: AppointmentUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    appt = db.query(Appointment).filter(
        Appointment.id == appt_id,
        Appointment.user_id == current_user.id
    ).first()
    if not appt:
        raise HTTPException(status_code=404, detail="Appointment not found")

    for k, v in appt_update.model_dump(exclude_unset=True).items():
        setattr(appt, k, v)
    db.commit()
    db.refresh(appt)

    customer = db.query(Customer).filter(Customer.id == appt.customer_id).first()
    res = AppointmentResponse.model_validate(appt)
    res.customer_name = customer.name if customer else None
    return res

@router.delete("/{appt_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_appointment(
    appt_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    appt = db.query(Appointment).filter(
        Appointment.id == appt_id,
        Appointment.user_id == current_user.id
    ).first()
    if not appt:
        raise HTTPException(status_code=404, detail="Appointment not found")
    db.delete(appt)
    db.commit()
    return None
