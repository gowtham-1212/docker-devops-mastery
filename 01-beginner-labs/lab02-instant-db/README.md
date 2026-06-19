# Lab 02: Instant DB Sandbox

This lab demonstrates how to spin up multiple database instances using Docker Compose and automatically seed them with data.

## Learning Objectives
- Orchestrating multiple services with `docker-compose.yml`.
- Automating database initialization using `/docker-entrypoint-initdb.d`.
- Persistent vs Ephemeral data.

## Initializing Data
Files in `./init-scripts/` are mounted to the container's entrypoint directory. They execute only on the FIRST volume creation.

## Commands
```bash
# Start all databases
docker-compose up -d

# --- DATA VERIFICATION ---

# 1. Verify data in MongoDB
# Access the 'sandbox' database and find all users
docker exec -it mongo-db mongosh sandbox --eval "db.users.find().pretty()"
#   What this does:
#    - mongosh: Opens the MongoDB shell.
#    - sandbox: Targets the database defined in your MONGO_INITDB_DATABASE.
#    - --eval: Executes the find command and immediately returns the output.

# 2. Verify data in Postgres
# Query the 'products' table using the 'admin' user in 'devdb'
docker exec -it postgres-db psql -U admin -d devdb -c "SELECT * FROM products;"
#   What this does:
#    - psql: Opens the PostgreSQL CLI.
#    - -U admin: Logs in as the user defined in POSTGRES_USER.
#    - -d devdb: Connects to the database defined in POSTGRES_DB.
#    - -c: Executes the SQL string and exits.



# --- TROUBLESHOOTING ---
# If data is missing: Seed scripts only run on the VERY FIRST volume creation.
# If you changed the scripts and want to re-run them, you must wipe the volumes:
docker-compose down -v
docker-compose up -d

# Tear down (without removing volumes)
docker-compose stop
```
