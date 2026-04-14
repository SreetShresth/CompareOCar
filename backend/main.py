from fastapi import FastAPI, Depends, HTTPException
from sqlalchemy.orm import Session
import crud, models, schemas
from database import SessionLocal, engine

models.Base.metadata.create_all(bind=engine)

from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="Compare-O-Car API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, restrict to frontend domain
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Dependency
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@app.get("/")
def read_root():
    return {"message": "Welcome to Compare-O-Car API"}

@app.post("/add_car", response_model=schemas.CarResponse)
def create_car(car: schemas.CarCreate, db: Session = Depends(get_db)):
    return crud.create_car(db=db, car=car)

@app.get("/cars", response_model=list[schemas.CarResponse])
def get_cars(
    brand: str = None, 
    body_type: str = None, 
    max_price: float = None, 
    skip: int = 0, 
    limit: int = 100, 
    db: Session = Depends(get_db)
):
    return crud.get_cars(db, skip=skip, limit=limit, brand=brand, body_type=body_type, max_price=max_price)

@app.get("/car/{car_id}", response_model=schemas.CarResponse)
def get_car(car_id: int, db: Session = Depends(get_db)):
    db_car = crud.get_car(db, car_id=car_id)
    if db_car is None:
        raise HTTPException(status_code=404, detail="Car not found")
    return db_car

@app.get("/compare", response_model=list[schemas.CarResponse])
def compare_cars(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    return crud.get_cars(db, skip=skip, limit=limit)

@app.post("/review", response_model=schemas.ReviewResponse)
def create_review(review: schemas.ReviewCreate, car_id: int, db: Session = Depends(get_db)):
    return crud.create_review(db=db, review=review, car_id=car_id)

@app.get("/recommend")
def recommend_cars(db: Session = Depends(get_db)):
    # Basic recommendation logic placeholder
    return crud.get_cars(db, skip=0, limit=5)
