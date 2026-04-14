from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker

# Assuming a local MySQL setup. Change these credentials as necessary.
# If you don't have MySQL yet, uncomment the SQLite line for testing.

# MySQL URL: format -> mysql+pymysql://user:password@host:port/database
# SQLALCHEMY_DATABASE_URL = "mysql+pymysql://root:password@localhost/compare_o_car"

# SQLite URL fallback for immediate testing without MySQL
SQLALCHEMY_DATABASE_URL = "sqlite:///./compare_o_car.db"

engine = create_engine(
    SQLALCHEMY_DATABASE_URL,
    connect_args={"check_same_thread": False} # required only for SQLite
)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()
