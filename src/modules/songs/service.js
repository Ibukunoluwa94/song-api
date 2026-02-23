import { db } from "../../config/db.js";
//Get songs Pagination
export const getSongs = async ({ page = 1, limit = 10, search, genre }) => {
    page = parseInt(page);
    limit = parseInt(limit);
    const offset = (page - 1) * limit;
    const values = { limit, offset };
    const conditions = [];

    //Handles Search
    if (search) {
        conditions.push("title ILIKE $[search]");
        values.search = `%${search}%`;
    }

    //Handles Genre
    if (genre) {
        conditions.push("genre = $[genre]");
        values.genre = genre;
    }

    //Build the WHERE clause dynamically
    const whereClause = conditions.length
    ? "WHERE " + conditions.join(" AND ")
    : "";

    const query = `
    SELECT *, count(*) OVER() AS total_count
    FROM songs
    ${whereClause}
    ORDER BY created_at DESC
    LIMIT $[limit] OFFSET $[offset]`;

    return db.any(query, values)
};

//Get Song Details
export const getSongById = async (id) => {
    return db.oneOrNone(
        `SELECT * FROM songs WHERE id = $1`,
        [id]
    );
};

//Create Songs
export const createSong = async (data) => {
  const song = await db.one(
    `
    INSERT INTO songs
    (title, year, genre, album, singer, spotify_link)
    VALUES ($1, $2, $3, $4, $5, $6)
    RETURNING *
    `,
    [
      data.title,
      data.year,
      data.genre,
      data.album,
      data.singer,
      data.spotify_link
    ]
  );

  return song;
};

//Edit Songs
export const updateSong = async (id, data) => {
  const song = await db.oneOrNone(
    `
    UPDATE songs
    SET title=$1,
        year=$2,
        genre=$3,
        album=$4,
        singer=$5,
        spotify_link=$6
    WHERE id=$7
    RETURNING *
    `,
    [
      data.title,
      data.year,
      data.genre,
      data.album,
      data.singer,
      data.spotify_link,
      id
    ]
  );

  if (!song) throw new Error("Song not found");

  return song;
};

//Delete Song
export const deleteSong = async (id) => {
  const result = await db.result(
    `DELETE FROM songs WHERE id=$1`,
    [id]
  );

  if (result.rowCount === 0) {
    throw new Error("Song not found");
  }

  return { message: "Song deleted successfully" };
};