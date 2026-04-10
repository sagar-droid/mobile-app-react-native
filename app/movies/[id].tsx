import { fetchMovieDetails } from "@/services/api";
import useFetch from "@/services/useFetch";
import { useLocalSearchParams } from "expo-router";
import { Image, StyleSheet, Text, View } from "react-native";

const MovieDetails = () => {
  const { id } = useLocalSearchParams();

  const {
    data: movie,
    loading,
    error,
  } = useFetch(() => fetchMovieDetails(id as string));

  if (loading) return <Text>Loading...</Text>;
  if (error) return <Text>Error: {error.message}</Text>;
  if (!movie) return <Text>Movie not found</Text>;

  return (
    <View>
      <Image
        source={{
          uri: movie.backdrop_path
            ? `https://image.tmdb.org/t/p/w500${movie.backdrop_path}`
            : "https://via.placeholder.com/500x281?text=No+Image",
        }}
        style={{ width: "100%", height: 300 }}
      />
      <Text>{movie.title}</Text>
      <View style={styles.flex}>
        <Text style={styles.pillRed}>{movie.adult === false ? "18+" : ""}</Text>
        <Text style={styles.pillGreen}>{movie.status}</Text>
      </View>
    </View>
  );
};

export default MovieDetails;

const styles = StyleSheet.create({
  pillRed: {
    backgroundColor: "red",
    color: "#fff",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 50,
  },
  pillGreen: {
    backgroundColor: "green",
    color: "#fff",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 50,
  },
  flex: {
    display: "flex",
    flexDirection: "row",
    gap: 10,
    paddingHorizontal: 10,
  },
});
