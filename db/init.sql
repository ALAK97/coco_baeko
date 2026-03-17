-- BÄKO CoCo - Database initialization
-- This script runs automatically when the PostgreSQL container starts for the first time.

-- Example table (replace with your actual schema)
CREATE TABLE IF NOT EXISTS example (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
