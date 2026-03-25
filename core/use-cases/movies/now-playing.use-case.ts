import { HttpAdapter } from "@/config/adapters/http/http.adapter";
import { Movie } from "@/core/entities/movie.entity";
import { MovieDBGeneralResponse } from "@/infrastructure/interfaces/movie-db.responses";
import { MovieMapper } from "@/infrastructure/mappers/movie.mapper";

export const moviesNowPlayingUseCase = async (
  fetcher: HttpAdapter,
): Promise<Movie[]> => {
  try {
    const nowPlaying =
      await fetcher.get<MovieDBGeneralResponse>("/now_playing");

    /* return nowPlaying.results.map((result) =>
      MovieMapper.fromMovieDBResoltToEntity(result),
    ); */
    return nowPlaying.results.map(MovieMapper.fromMovieDBResoltToEntity);
  } catch (error) {
    console.log(error);
    throw new Error("Error fechitn movies - NowPlaying. ");
  }
};
