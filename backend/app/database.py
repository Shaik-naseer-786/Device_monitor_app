import psycopg2
from app.config import Config

def get_db():
    return psycopg2.connect(Config.DATABASE_URL)

def create_tables():
    con = get_db()
    cur = con.cursor()
    
    # Drop tables if they exist to start fresh
    cur.execute('drop table if exists device_readings')
    cur.execute('drop table if exists devices') 
    cur.execute('drop table if exists companies')
    
    # Create tables 3 tables comapnies,devices and device_readings
    cur.execute('''
        create table companies (id serial primary key,name varchar(30) unique)
    ''')
    cur.execute('''
        create table devices (id serial primary key,name varchar(30), company_id integer)
    ''') 
    cur.execute('''
        create table device_readings (id serial primary key,device_id integer,reading_value decimal,created_at timestamp default current_timestamp)
    ''')
    
    # add some sample data in the tables
    cur.execute("insert into companies (name) values ('Tech Corp') on conflict do nothing")
    cur.execute("insert into companies (name) values ('Manufacturing Inc') on conflict do nothing")

    cur.execute('''
        insert into devices (name, company_id) values ('Server 1', 1), ('PC 1', 1), ('Router 1', 1),('Machine 1', 2), ('Sensor 1', 2)
    ''')

    # add some online devices 
    cur.execute("insert into device_readings (device_id, reading_value) values (1, 25.5)")
    cur.execute("insert into device_readings (device_id, reading_value) values (2, 30.2)")

    # here add some offline devices because we need to check  
    cur.execute("insert into device_readings (device_id, reading_value, created_at) values (3, 15.5, now() - interval '5 minutes')")
    
    con.commit()
    cur.close()
    con.close()
    print("database and sample data is ready!")