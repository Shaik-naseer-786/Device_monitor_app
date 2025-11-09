import os

class Config:
    DB_HOST = 'localhost'
    DB_PORT = '5432'
    DB_NAME = 'device_monitor1'
    DB_USER = 'postgres'
    DB_PASSWORD = 'Naseer0786'
    DATABASE_URL = f"postgresql://{DB_USER}:{DB_PASSWORD}@{DB_HOST}:{DB_PORT}/{DB_NAME}"