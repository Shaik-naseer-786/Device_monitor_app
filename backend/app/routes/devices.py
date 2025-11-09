from flask import Blueprint, jsonify, request
from app.services import device_service

devices_bp = Blueprint('devices', __name__)

@devices_bp.route('/api/devices')
def get_devices():
    try:
        company_id = request.args.get('company_id')
        if not company_id:
            return jsonify({'error': 'Need company_id'}), 400
        
        devices = device_service.get_devices(company_id)
        return jsonify(devices)
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@devices_bp.route('/api/reading', methods=['POST'])
def add_reading():
    try:
        data = request.json
        device_id = data.get('device_id')
        value = data.get('value')
        
        if device_service.add_reading(device_id, value):
            return jsonify({'message': 'readings added'})
        else:
            return jsonify({'error': 'failed to add readings'}), 400
            
    except Exception as e:
        return jsonify({'error': str(e)}), 500