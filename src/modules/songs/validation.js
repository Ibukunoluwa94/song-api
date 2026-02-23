import Joi from "joi";

export const createSongSchema = Joi.object({
    title: Joi.string().required(),
    genre: Joi.string().required(),
    album: Joi.string().allow(""),
    year: Joi.number().integer(),
    singer: Joi.string().required(),
    spotify_link: Joi.string().uri()
});