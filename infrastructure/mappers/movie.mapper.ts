import { FullMovie, Movie } from "@/core/entities/movie.entity";
import type {
  MovieDBFullMovieResponse,
  Result,
} from "../interfaces/movie-db.responses";

export class MovieMapper {
  static fromMovieDBResoltToEntity(result: Result): Movie {
    return {
      id: result.id,
      title: result.title,
      description: result.overview,
      releaseDate: result.release_date,
      rating: result.vote_average,
      poster: `https://image.tmdb.org/t/p/w500${result.poster_path}`,
      backdrop: `https://image.tmdb.org/t/p/w500${result.backdrop_path}`,
    };
  }

  static fromMovieDBToEntity(result: MovieDBFullMovieResponse): FullMovie {
    return {
      id: result.id,
      title: result.title,
      description: result.overview,
      releaseDate: result.release_date,
      rating: result.vote_average,
      poster: `https://image.tmdb.org/t/p/w500${result.poster_path}`,
      backdrop: `https://image.tmdb.org/t/p/w500${result.backdrop_path}`,
      budget: result.budget,
      duration: result.runtime,
      genres: result.genres.map((genre) => genre.name),
      originalTitle: result.original_title,
      productionCompanies: result.production_companies.map(
        (company) => company.name,
      ),
    };
  }
}
