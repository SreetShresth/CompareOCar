from sqlalchemy.orm import Session
import models, schemas

def get_car(db: Session, car_id: int):
    return db.query(models.Car).filter(models.Car.id == car_id).first()

def get_cars(db: Session, skip: int = 0, limit: int = 100, brand: str = None, body_type: str = None, max_price: float = None):
    query = db.query(models.Car)
    if brand:
        query = query.filter(models.Car.brand.ilike(f"%{brand}%"))
    if body_type:
        query = query.filter(models.Car.body_type == body_type)
    if max_price:
        query = query.filter(models.Car.price <= max_price)
    return query.offset(skip).limit(limit).all()

def create_car(db: Session, car: schemas.CarCreate):
    db_car = models.Car(**car.dict())
    db.add(db_car)
    db.commit()
    db.refresh(db_car)
    return db_car

def create_review(db: Session, review: schemas.ReviewCreate, car_id: int):
    db_review = models.Review(**review.dict(), car_id=car_id)
    db.add(db_review)
    db.commit()
    db.refresh(db_review)
    return db_review
