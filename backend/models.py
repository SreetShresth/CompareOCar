from sqlalchemy import Column, Integer, String, Float, ForeignKey
from sqlalchemy.orm import relationship
from database import Base

class Car(Base):
    __tablename__ = "cars"

    id = Column(Integer, primary_key=True, index=True)
    brand = Column(String(50), index=True)
    model = Column(String(50), index=True)
    price = Column(Float)
    mileage = Column(Float)
    fuel_type = Column(String(20))
    transmission = Column(String(20))
    image_url = Column(String(500))
    body_type = Column(String(50))
    seating_capacity = Column(Integer)

    reviews = relationship("Review", back_populates="car")

class Review(Base):
    __tablename__ = "reviews"

    id = Column(Integer, primary_key=True, index=True)
    rating = Column(Integer)
    text = Column(String(250))
    car_id = Column(Integer, ForeignKey("cars.id"))

    car = relationship("Car", back_populates="reviews")

class AdminUser(Base):
    __tablename__ = "admin_users"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String(50), unique=True, index=True)
    hashed_password = Column(String(100))
