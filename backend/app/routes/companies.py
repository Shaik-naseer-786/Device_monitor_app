from flask import Blueprint, jsonify
from app.services import company_service

companies_bp = Blueprint('companies', __name__)

@companies_bp.route('/api/companies')
def get_companies():
    try:
        companies = company_service.get_companies()
        return jsonify(companies)
    except Exception as e:
        return jsonify({'error': str(e)}), 500