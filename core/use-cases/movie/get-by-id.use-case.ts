import { HttpAdapter } from "@/config/adapters/http/http.adapter";
import { FullMovie } from "@/core/entities/movie.entity";
import { MovieDBFullMovieResponse } from "@/infrastructure/interfaces/movie-db.responses";
import { MovieMapper } from "@/infrastructure/mappers/movie.mapper";

export const getMovieByIdUseCase = async (
  fetcher: HttpAdapter,
  movieId: number,
): Promise<FullMovie> => {
  try {
    const fullMovie = await fetcher.get<MovieDBFullMovieResponse>(
      `/${movieId}`,
    );

    return MovieMapper.fromMovieDBToEntity(fullMovie);
  } catch (error) {
    console.log(error);
    throw new Error(`Cannot get movie by id: ${movieId}`);
  }
};
