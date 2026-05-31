CREATE DATABASE perntodo;

CREATE TABLE users (
    todo_id SERIAL PRIMARY KEY,
    description VARCHAR(255) NOT NULL
);