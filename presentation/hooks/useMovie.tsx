import { movieDBFetcher } from "@/config/adapters/movieDB.adapter";
import { Cast } from "@/core/entities/cast.entity";
import { FullMovie } from "@/core/entities/movie.entity";
import { useEffect, useState } from "react";
import * as UseCases from "../../core/use-cases";

export const useMovie = (movieId: number) => {
  const [isLoading, setIsLoading] = useState(true);
  const [movie, setMovie] = useState<FullMovie | null>(null);
  const [cast, setCast] = useState<Cast[]>([]);

  useEffect(() => {
    loadMovie();
  }, [movieId]);

  const loadMovie = async () => {
    const fullMoviePromise = UseCases.getMovieByIdUseCase(
      movieDBFetcher,
      movieId,
    );

    const castPromise = UseCases.getMovieCastUseCase(movieDBFetcher, movieId);

    const [fullMovie, casts] = await Promise.all([
      fullMoviePromise,
      castPromise,
    ]);

    setMovie(fullMovie);
    setCast(casts);

    setIsLoading(false);
  };
  return {
    isLoading,
    movie,
    cast,
  };
};
