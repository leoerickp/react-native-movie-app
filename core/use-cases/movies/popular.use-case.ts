import { HttpAdapter } from "@/config/adapters/http/http.adapter";
import { Movie } from "@/core/entities/movie.entity";
import { MovieDBGeneralResponse } from "@/infrastructure/interfaces/movie-db.responses";
import { MovieMapper } from "@/infrastructure/mappers/movie.mapper";

interface Options {
  page?: number;
  limit?: number;
}

export const moviesPopularUseCase = async (
  fetcher: HttpAdapter,
  options?: Options,
): Promise<Movie[]> => {
  try {
    const popular = await fetcher.get<MovieDBGeneralResponse>("/popular", {
      params: {
        page: options?.page ?? 1,
      },
    });

    return popular.results.map(MovieMapper.fromMovieDBResoltToEntity);
  } catch (error) {
    console.log(error);
    throw new Error("Error fechitn movies - Popular.");
  }
};
