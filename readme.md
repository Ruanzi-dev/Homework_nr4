# homeworknr3

## How to run the project

### Requirements
- Node.js 18+
- PostgreSQL running locally

### 1. Database
Create an empty database (tables are created automatically when the backend starts):

    psql -U postgres -c "CREATE DATABASE homework4;"

### 2. Backend
    cd backend
    npm install

The file `backend/.env` is included in the repo. If your PostgreSQL
password is not the one in the file, change `DB_PASSWORD` to yours.

    node server.js

You should see: "Connected to PostgreSQL" and "Server running on port 3000".

### 3. Frontend (in a separate terminal)
    cd <frontend-folder-name>
    npm install
    npm run serve

Open the address shown in the terminal 