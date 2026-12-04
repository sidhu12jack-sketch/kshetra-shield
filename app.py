<<<<<<< HEAD
from backend import create_app


app = create_app()


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=True)


import os
from dotenv import load_dotenv
import mysql.connector
from flask import Flask

load_dotenv()  # .env file-அ load பண்ணும்

app = Flask(__name__)

def get_db_connection():
    return mysql.connector.connect(
        host=os.getenv("MYSQL_HOST", "localhost"),
        port=int(os.getenv("MYSQL_PORT", 3306)),
        user=os.getenv("MYSQL_USER"),
        password=os.getenv("MYSQL_PASSWORD"),
        database=os.getenv("MYSQL_DATABASE")
    )

@app.route("/test-db")
def test_db():
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute("SELECT 1")
        result = cursor.fetchone()
        cursor.close()
        conn.close()
        return f"MySQL Connected! Result: {result}"
    except Exception as e:
        return f"Connection Failed: {e}"

        from flask import Flask from flask_sql
        if __name__ == '__main__':
    port = int(os.getenv("PORT", 5000))
    app.run(host="0.0.0.0", port=port)

    from flask import Flask
 import os
 
 app = Flask(__name__)
 
 @app.route("/")
 def home():
 return "Kshetra Shield is running!"
 
 if __name__ == "__main__":
 port = int(os.getenv("PORT", 10000))
=======
from backend import create_app


app = create_app()


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=True)
>>>>>>> c97e07a3f1b665d687e56a64d1d377a5b0db19c0
