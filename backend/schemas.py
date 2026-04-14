from pydantic import BaseModel
from typing import List, Optional

class ReviewBase(BaseModel):
    rating: int
    text: str

class ReviewCreate(ReviewBase):
    pass

class ReviewResponse(ReviewBase):
    id: int
    car_id: int

    class Config:
        orm_mode = True

class CarBase(BaseModel):
    brand: str
    model: str
    price: float
    mileage: float
    fuel_type: str
    transmission: str

class CarCreate(CarBase):
    pass

class CarResponse(CarBase):
    id: int
    reviews: List[ReviewResponse] = []

    class Config:
        orm_mode = True
