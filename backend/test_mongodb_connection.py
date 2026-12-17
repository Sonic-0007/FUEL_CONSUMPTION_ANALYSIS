"""
Test MongoDB Connection Script
Run this to test your MongoDB connection separately
"""
import os
from dotenv import load_dotenv
from pymongo import MongoClient
from pymongo.errors import ConnectionFailure, OperationFailure

# Load environment variables
load_dotenv()

MONGO_URI = os.getenv('MONGO_URI', '')

if not MONGO_URI:
    print("[ERROR] MONGO_URI not found in .env file")
    print("   Please add: MONGO_URI=your_connection_string")
    exit(1)

print("=" * 60)
print("Testing MongoDB Connection")
print("=" * 60)
print(f"URI: {MONGO_URI[:50]}...")  # Show first 50 chars only for security
print()

try:
    print("1. Attempting to connect to MongoDB...")
    client = MongoClient(MONGO_URI, serverSelectionTimeoutMS=10000)
    
    print("2. Testing connection with ping...")
    client.admin.command('ping')
    print("   [OK] Connection successful!")
    
    print("3. Listing databases...")
    db_list = client.list_database_names()
    print(f"   Available databases: {db_list}")
    
    print("4. Testing database access...")
    # Extract database name from URI
    if '/' in MONGO_URI:
        db_part = MONGO_URI.split('/')[-1]
        db_name = db_part.split('?')[0] if '?' in db_part else db_part
    else:
        db_name = 'fuel_consumption_db'
    
    db = client[db_name]
    collections = db.list_collection_names()
    print(f"   Database '{db_name}' accessible")
    print(f"   Collections: {collections}")
    
    print()
    print("=" * 60)
    print("[OK] All tests passed! MongoDB connection is working.")
    print("=" * 60)
    
except OperationFailure as e:
    error_code = e.code
    error_msg = str(e)
    
    print("[ERROR] Authentication Failed!")
    print()
    print("Error Details:")
    print(f"  Code: {error_code}")
    print(f"  Message: {error_msg}")
    print()
    print("Possible Solutions:")
    print("  1. Check MongoDB Atlas → Database Access")
    print("     - Verify username: djalok559552")
    print("     - Reset password if needed")
    print("     - Ensure user has 'Atlas admin' or 'Read and write' permissions")
    print()
    print("  2. Check MongoDB Atlas → Network Access")
    print("     - Add your IP address (or 0.0.0.0/0 for all IPs)")
    print("     - Click 'Add Current IP Address'")
    print()
    print("  3. Verify .env file")
    print("     - Check MONGO_URI has correct username and password")
    print("     - No extra spaces or quotes")
    print("     - Format: mongodb+srv://username:password@host/database")
    print()
    
except ConnectionFailure as e:
    print("[ERROR] Connection Failed!")
    print()
    print(f"Error: {e}")
    print()
    print("Possible Solutions:")
    print("  1. Check internet connection")
    print("  2. Verify MongoDB Atlas cluster is running (not paused)")
    print("  3. Check Network Access → IP whitelist")
    print("  4. Verify connection string format")
    print()
    
except Exception as e:
    print("[ERROR] Unexpected Error!")
    print()
    print(f"Error: {e}")
    print()
    print("Please check:")
    print("  1. .env file exists in backend folder")
    print("  2. MONGO_URI is correctly formatted")
    print("  3. All required packages are installed (pymongo)")
    print()

