# Backend Setup

This directory contains the FastAPI backend for the AI-Native Physical AI & Humanoid Robotics Textbook.

## Database Configuration

The application uses Neon Postgres as the database provider. To configure your database:

1. Create a project on [Neon](https://neon.tech)
2. Update the `DATABASE_URL` in the `.env` file with your Neon connection string
3. The format should be: `postgresql://username:password@ep-xxx.us-east-1.aws.neon.tech/dbname?sslmode=require`

## Database Migrations

To run database migrations:

```bash
# Install alembic if not already installed
pip install alembic

# Generate a new migration
alembic revision --autogenerate -m "Create users table"

# Run the migration
alembic upgrade head
```

## Running the Backend

```bash
# Install dependencies
pip install -r requirements.txt

# Run the server
uvicorn main:app --reload
```

The API will be available at `http://localhost:8000` with documentation at `http://localhost:8000/docs`.