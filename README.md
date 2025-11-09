
##  Device Status Monitor

**Project Overview**

I built a web application to monitor device statuses for different companies. Devices are considered online if they have readings within the last 2 minutes, otherwise offline.

### 1. Tech Stack I Used

**Backend**: Flask with PostgreSQL

**Frontend**: Vanilla JavaScript, HTML, CSS

**Database**: PostgreSQL

### 2. Folder Structure
```bash
dynamic-device-status1/
├── backend/
│   ├── app/
│   │   ├── __init__.py              
│   │   ├── config.py                # db configuration
│   │   ├── database.py              # database connection and setup
│   │   ├── routes/
│   │   │   ├── companies.py         # GET /api/companies
│   │   │   └── devices.py           # GET /api/devices & POST /api/reading
│   │   └── services/
│   │       ├── company_service.py   
│   │       └── device_service.py    
│   ├── requirements.txt
│   ├── run.py                       # backend main file
│   └── add_reading.py               # Script to manually add i did not add if you can you can readings
├── frontend/
│   ├── index.html                   
│   ├── style.css                    
│   └── script.js                    
└── README.md
```

## Complete Setup Instructions
#### Step 1: Database Setup (PostgreSQL)

#### 1.1 Install PostgreSQL
**Download from**: https://www.postgresql.org/download/
#### 1.2 Create Database
```bash
CREATE DATABASE device_monitor1; # same as in config.py file 
```

#### Step 2: Backend Setup (Flask)
#### 2.1 Navigate to backend folder

```bash
cd backend
```
#### 2.2 Create virtual environment
```bash
python -m venv venv

# for Windows
venv\Scripts\activate
# for mac os you simply add source 
like this source venv\Scripts\activate

```

#### 2.3 Install dependencies
``` bash
pip install -r requirements.txt
```

#### 2.4 Run the backend server
```bash
python run.py
```
### Expected Output:

``` bash
database and sample data is ready!
Server starting at http://localhost:5000
```

#### Step 3: Frontend Setup
#### 3.1 Open frontend folder
Simply open frontend/index.html in your browser
#### 3.2 Access the application
Open: http://localhost:3000 (if using Live Server)

Or directly open index.html file

###  API Routes I Implemented
#### Backend Routes:

**GET**  	/api/companies	

Get all companies

**GET**	/api/devices?company_id=?

Get devices for a company

**POST**	/api/reading	

Add new device reading

### Frontend Features: 
1.Company dropdown selection

2.Device cards with online/offline status

3.Online (green) / Offline (red) color coding

4.Filter buttons (All/Online/Offline)

5.Auto-refresh every 10 seconds

### Testing with New Data
so here you can use two types of methods 

1.directly add script file add_reading file you can add the data

2.you directly insert a query in psql shell
like this
``` bash
insert into device_readings (device_id, reading_value) values (1, 28.5);
insert into device_readings (device_id, reading_value) values (2, 32.1);
```

### Sample Data I Included

#### Companies:

Tech Corp (id: 1)

Manufacturing Inc (id: 2)

Tech Corp:

Server 1 (id: 1) -  online

PC 1 (id: 2) -  online

Router 1 (id: 3) -  offline

Manufacturing Inc:

Machine 1 (id: 4) -  offline

Sensor 1 (id: 5) -  offline

### How the Data Flow Works
Frontend loads companies from /api/companies

User selects a company from dropdown

Frontend calls /api/devices?company_id=?

Backend service calculates device status:

Online = reading within 2 minutes

Offline = no reading or reading older than 2 minutes

Frontend displays devices as colored cards

Auto-refresh every 10 seconds checks for status changes

**I implemeneted mvc,**
So here I used MVC pattern i didn't write the business logic in the routes i write the logic services folder for individual routes like comapny_service and device_service 
so that the flow goes like this 
Routes-->services-->database like these the flow works 

### Troubleshooting
#### Common Issues:
**1.Database connection error:**

Check PostgreSQL is running

Verify password in backend/app/config.py

Ensure database device_monitor1 exists

**2.CORS errors:**

Backend includes Flask-CORS

Ensure backend is running on port 5000

**3.Devices not updating:**

Check browser console for errors

Verify backend is running

Check auto-refresh is enabled (every 10 seconds)


 ### How to Verify Everything Works
Backend running: http://localhost:5000/api/companies should return JSON

Frontend working: Company dropdown should populate

Device status: Select company, see colored device cards

Auto-refresh: Time should update every 10 seconds

#### Pending Task
1.Notifications bar when the new reading come in the device_reading table then the notification should come or if the device gets offline then also notification should b come. kindly working on that.