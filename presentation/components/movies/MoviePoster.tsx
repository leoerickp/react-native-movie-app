import { Movie } from "@/core/entities/movie.entity";
import { RootStackParams } from "@/presentation/navigation/Navigation";
import { NavigationProp, useNavigation } from "@react-navigation/native";
import { Image, Pressable, StyleSheet, View } from "react-native";

interface Props {
  movie: Movie;
  width?: number;
  height?: number;
}

export const MoviePoster = ({ movie, width = 300, height = 420 }: Props) => {
  const navigation = useNavigation<NavigationProp<RootStackParams>>();
  return (
    <Pressable
      style={({ pressed }) => ({
        width,
        height,
        marginHorizontal: 4,
        paddingBottom: 20,
        paddingHorizontal: 5,
        opacity: pressed ? 0.9 : 1,
      })}
      onPress={() => navigation.navigate("Details", { movieId: movie.id })}
    >
      <View style={styles.imageContainer}>
        <Image style={styles.image} source={{ uri: movie.poster }} />
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  image: {
    flex: 1,
    borderRadius: 18,
  },
  imageContainer: {
    flex: 1,
    borderRadius: 18,
    shadowColor: "#000",
    shadowOffset: {
      width: 7,
      height: 7,
    },
    shadowOpacity: 0.24,
    shadowRadius: 7,

    elevation: 9,
  },
});
