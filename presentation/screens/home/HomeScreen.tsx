import { FullScreenLoader } from "@/presentation/components/loaders/FullScreenLoader";
import { HorizontalCarousel } from "@/presentation/components/movies/HorizontalCarousel";
import { PosterCarousel } from "@/presentation/components/movies/PosterCarousel";
import { useMovies } from "@/presentation/hooks/useMovies";
import { View } from "react-native";
import { ScrollView } from "react-native-gesture-handler";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export const HomeScreen = () => {
  const {
    isLoading,
    nowPlaying,
    popular,
    topRated,
    upcoming,
    popularNextPage,
  } = useMovies();

  const { top } = useSafeAreaInsets();
  if (isLoading) {
    return <FullScreenLoader />;
  }
  return (
    <ScrollView>
      <View style={{ marginTop: top + 20, paddingBottom: 30 }}>
        <PosterCarousel movies={nowPlaying} />
        <HorizontalCarousel
          movies={popular}
          title={"Popular"}
          loadNexPage={popularNextPage}
        />
        <HorizontalCarousel movies={topRated} title={"Top rated"} />
        <HorizontalCarousel movies={upcoming} title={"Upcoming"} />
      </View>
    </ScrollView>
  );
};
