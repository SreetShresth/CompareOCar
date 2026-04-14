import json
from sqlalchemy.orm import Session
from database import SessionLocal, engine
import models

# Create all tables if they don't exist
models.Base.metadata.create_all(bind=engine)

def seed_db():
    db: Session = SessionLocal()
    try:
        # Check if we already have cars
        existing_cars = db.query(models.Car).count()
        if existing_cars > 0:
            print("Database already seeded with cars.")
            return

        print("Seeding database with initial cars...")
        cars = [
            models.Car(brand="Toyota", model="Corolla", price=25000, mileage=35.5, fuel_type="Gasoline", transmission="Automatic"),
            models.Car(brand="Honda", model="Civic", price=26000, mileage=34.0, fuel_type="Gasoline", transmission="Automatic"),
            models.Car(brand="Ford", model="Mustang", price=45000, mileage=22.0, fuel_type="Gasoline", transmission="Manual"),
            models.Car(brand="Tesla", model="Model 3", price=40000, mileage=110.0, fuel_type="Electric", transmission="Automatic"),
            models.Car(brand="Chevrolet", model="Silverado", price=38000, mileage=20.0, fuel_type="Gasoline", transmission="Automatic")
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
