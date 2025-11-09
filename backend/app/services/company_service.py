from app.database import get_db

def get_companies():
    con = get_db()
    cur = con.cursor()
    cur.execute("select id, name from companies")
    total_companies_data = cur.fetchall()
    cur.close()
    con.close()
    
    allcompanies = []
    for company in total_companies_data:
        allcompanies.append({
            'id': company[0],
            'name': company[1]
        })
    
    return allcompanies