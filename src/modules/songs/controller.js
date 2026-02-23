import * as songService from "./service.js";

export const getAllSongs = async (req, res) => {
    try{
        const songs = await songService.getSongs(req.query);
        const total = songs.length ? parseInt(songs[0].total_count) : 0;

        res.json({
            page: parseInt(req.query.page) || 1,
            limit: parseInt(req.query.limit) || 10,
            total,
            totalPages: Math.ceil(total / (req.query.limit || 10)),
            data: songs
        });
    } catch (err) {
        res.status(500).json({
            message: err.message
        })
    }
};

//Get song details
export const getSongDetails = async (req, res) => {
    try {
        const song = await songService.getSongById(req.params.id);

        if(!song) {
            return res.status(404).json({
                message: "Song not found"
            });
        }
        res.json(song);
    }catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
};

//Create Songs

export const createSong = async (req, res) => {
  try {
    const song = await songService.createSong(req.body);

    res.status(201).json({
      message: "Song created successfully",
      song
    });

  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

//Update Songs
export const updateSong = async (req, res) => {
  try {
    const song = await songService.updateSong(
      req.params.id,
      req.body
    );

    res.json({
      message: "Song updated successfully",
      song
    });

  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

//Delete Songs
export const deleteSong = async (req, res) => {
  try {
    const result = await songService.deleteSong(req.params.id);

    res.json(result);

  } catch (err) {
    res.status(404).json({ message: err.message });
  }
};