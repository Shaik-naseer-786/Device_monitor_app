from app import create_app
from app.database import create_tables

app = create_app()

if __name__ == '__main__':
    create_tables()
    print("server is starting at http://localhost:5000")
    app.run(debug=True, port=5000)