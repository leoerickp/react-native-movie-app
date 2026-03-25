import { Cast } from "@/core/entities/cast.entity";
import { Image, StyleSheet, Text, View } from "react-native";

interface Props {
  cast: Cast;
}

export const CastActor = ({ cast }: Props) => {
  return (
    <View style={styles.container}>
      <Image
        style={{ width: 100, height: 150, borderRadius: 10 }}
        source={{ uri: cast.avatar }}
      />
      <View style={styles.castInfo}>
        <Text style={{ fontSize: 15, fontWeight: "bold" }}>{cast.name}</Text>
        <Text style={{ fontSize: 12, opacity: 0.7 }}>{cast.character}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginLeft: 10,
    paddingLeft: 10,
    display: "flex",
    flexDirection: "column",
    width: 100,
  },
  castInfo: {
    marginLeft: 10,
    marginTop: 4,
  },
});
