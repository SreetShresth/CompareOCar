import json
from sqlalchemy.orm import Session
from database import SessionLocal, engine
import models

# Create all tables if they don't exist
models.Base.metadata.create_all(bind=engine)

def seed_db():
    db: Session = SessionLocal()
    try:
        # For development, we'll drop and recreate tables to ensure schema changes are applied
        print("Dropping existing tables...")
        models.Base.metadata.drop_all(bind=engine)
        models.Base.metadata.create_all(bind=engine)

        print("Seeding database with initial cars...")
        cars = [
            models.Car(brand="Toyota", model="Corolla", price=25000, mileage=35.5, fuel_type="Gasoline", transmission="Automatic", image_url="https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?q=80&w=1000", body_type="Sedan", seating_capacity=5),
            models.Car(brand="Honda", model="Civic", price=26000, mileage=34.0, fuel_type="Gasoline", transmission="Automatic", image_url="https://images.unsplash.com/photo-1599912027806-cfec9f5944b6?q=80&w=1000", body_type="Sedan", seating_capacity=5),
            models.Car(brand="Ford", model="Mustang", price=45000, mileage=22.0, fuel_type="Gasoline", transmission="Manual", image_url="https://images.unsplash.com/photo-1547744152-14d985cb937f?q=80&w=1000", body_type="Sports", seating_capacity=4),
            models.Car(brand="Tesla", model="Model 3", price=40000, mileage=110.0, fuel_type="Electric", transmission="Automatic", image_url="https://images.unsplash.com/photo-1560958089-b8a1929cea89?q=80&w=1000", body_type="Sedan", seating_capacity=5),
            models.Car(brand="Chevrolet", model="Silverado", price=38000, mileage=20.0, fuel_type="Gasoline", transmission="Automatic", image_url="https://images.unsplash.com/photo-1614200187524-dc4b892acf16?q=80&w=1000", body_type="SUV", seating_capacity=5)
        ]
        
        db.add_all(cars)
        db.commit()
        print(f"Successfully added {len(cars)} cars to the database.")

    except Exception as e:
        print(f"Error seeding database: {e}")
        db.rollback()
    finally:
        db.close()

if __name__ == "__main__":
    seed_db()
