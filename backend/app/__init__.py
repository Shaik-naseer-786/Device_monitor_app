from flask import Flask
from flask_cors import CORS

def create_app():
    app = Flask(__name__)
    CORS(app)
    
    from app.routes.companies import companies_bp
    from app.routes.devices import devices_bp
    
    app.register_blueprint(companies_bp)
    app.register_blueprint(devices_bp)
    
    return app