import { HttpAdapter } from "@/config/adapters/http/http.adapter";
import { Cast } from "@/core/entities/cast.entity";
import { MovieDBCreditsResponse } from "@/infrastructure/interfaces/movie-db.responses";
import { CastMapper } from "@/infrastructure/mappers/cast.mapper";

export const getMovieCastUseCase = async (
  fetcher: HttpAdapter,
  movieId: number,
): Promise<Cast[]> => {
  try {
    const { cast } = await fetcher.get<MovieDBCreditsResponse>(
      `/${movieId}/credits`,
    );

    const casts = cast.map(CastMapper.fromMovieDBCastToEntity);

    return casts;
  } catch (error) {
    console.log(error);
    throw new Error(`Cannot get movie cast: ${movieId}`);
  }
};
