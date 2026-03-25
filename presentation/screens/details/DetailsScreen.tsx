import { FullScreenLoader } from "@/presentation/components/loaders/FullScreenLoader";
import { MovieDetails } from "@/presentation/components/movie/MovieDetails";
import { MovieHeader } from "@/presentation/components/movie/MovieHeader";
import { useMovie } from "@/presentation/hooks/useMovie";
import { RootStackParams } from "@/presentation/navigation/Navigation";
import { StackScreenProps } from "@react-navigation/stack";
import { ScrollView } from "react-native-gesture-handler";

interface Props extends StackScreenProps<RootStackParams, "Details"> {}

export const DetailsScreen = ({ route }: Props) => {
  const { movieId } = route.params;
  //const { movieId } = useRoute().params;
  const { isLoading, movie, cast } = useMovie(movieId);
  if (isLoading) {
    return <FullScreenLoader />;
  }
  return (
    <ScrollView>
      <MovieHeader
        poster={movie?.poster!}
        originalTitle={movie?.originalTitle!}
        title={movie?.title!}
      />

      <MovieDetails movie={movie!} cast={cast} />
    </ScrollView>
  );
};
