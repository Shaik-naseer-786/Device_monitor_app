from app.database import get_db

def get_devices(company_id):
    con = get_db()
    cur = con.cursor()
    
    # get all devices with their status
    cur.execute('''
        select d.id, d.name, max(dr.created_at),
            case 
                when max(dr.created_at) >= now() - interval '2 minutes' then 'online'
                else 'offline'
            end as status
        from devices d
        left join device_readings dr on d.id = dr.device_id
        where d.company_id = %s
        group by d.id, d.name
    ''', (company_id,))
    
    devices_data = cur.fetchall()
    cur.close()
    con.close()
    
    alldevices = []
    for device in devices_data:
        alldevices.append({
            'id': device[0],
            'name': device[1],
            'last_reading': device[2],
            'status': device[3]
        })
    
    return alldevices

def add_reading(device_id, value):
    con = get_db()
    cur = con.cursor()
    cur.execute(
        "insert into device_readings (device_id, reading_value) VALUES (%s, %s)",
        (device_id, value)
    )
    con.commit()
    cur.close()
    con.close()
    return True