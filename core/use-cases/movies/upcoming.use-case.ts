import { HttpAdapter } from "@/config/adapters/http/http.adapter";
import { Movie } from "@/core/entities/movie.entity";
import { MovieDBGeneralResponse } from "@/infrastructure/interfaces/movie-db.responses";
import { MovieMapper } from "@/infrastructure/mappers/movie.mapper";

export const moviesUpcommingUseCase = async (
  fetcher: HttpAdapter,
): Promise<Movie[]> => {
  try {
    const upcoming = await fetcher.get<MovieDBGeneralResponse>("/upcoming");

    return upcoming.results.map(MovieMapper.fromMovieDBResoltToEntity);
  } catch (error) {
    console.log(error);
    throw new Error("Error fechitn movies - NowPlaying.");
  }
};
