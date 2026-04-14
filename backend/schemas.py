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
        from_attributes = True

class CarBase(BaseModel):
    brand: str
    model: str
    price: float
    mileage: float
    fuel_type: str
    transmission: str
    image_url: Optional[str] = None
    body_type: Optional[str] = None
    seating_capacity: Optional[int] = None

class CarCreate(CarBase):
    pass

class CarResponse(CarBase):
    id: int
    reviews: List[ReviewResponse] = []

    class Config:
        from_attributes = True
