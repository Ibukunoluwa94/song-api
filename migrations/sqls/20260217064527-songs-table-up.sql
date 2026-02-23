/* Replace with your SQL commands */
CREATE TABLE songs (
    id SERIAL PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    genre VARCHAR(50),
    album VARCHAR(100),
    year INT,
    singer VARCHAR(100),
    spotify_link TEXT,
    created_by INT REFERENCES users(id),
    created_at TIMESTAMPTZ DEFAULT NOW()
);