import { icons } from "@/constants/icons";
import { images } from "@/constants/images";
import { fetchPopularMovies, fetchTrendingMovies } from "@/services/api";
import useFetch from "@/services/useFetch";
import { useRouter } from "expo-router";
import { useCallback } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import MovieCards from "../components/MovieCards";
import SearchBarComponent from "../components/SearchBarComponent";
import TrendingCards from "../components/TrendingCards";

export default function Index() {
  const router = useRouter();
  const {
    data: popularMovies,
    loading: popularLoading,
    error: popularError,
  } = useFetch(() => fetchPopularMovies({ query: "" }));

  const {
    data: trendingMovies,
    loading: trendingLoading,
    error: trendingError,
  } = useFetch(fetchTrendingMovies);

  const renderPopularItem = useCallback(
    ({ item }: { item: any }) => <MovieCards {...item} />,
    [],
  );

  const renderTrendingItem = useCallback(
    ({ item }: { item: any }) => <TrendingCards {...item} />,
    [],
  );

  if (popularLoading || trendingLoading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  if (popularError || trendingError) {
    return (
      <View style={styles.container}>
        <Text>Error: {popularError?.message || trendingError?.message}</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Image style={styles.backgroundImageContainer} source={images.bg} />
      <View style={styles.content}>
        <Image source={icons.logo} style={styles.logo} />

        <View style={styles.searchContainer}>
          <SearchBarComponent
            placeholder="Search for a movie"
            onPress={() => router.push("/search")}
          />
        </View>

        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>Trending Movies</Text>
          <FlatList
            horizontal
            data={trendingMovies}
            renderItem={renderTrendingItem}
            keyExtractor={(item) => item.id.toString()}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.horizontalList}
          />
        </View>

        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>Popular Movies</Text>
          <FlatList
            numColumns={3}
            columnWrapperStyle={{ justifyContent: "space-between" }}
            data={popularMovies}
            renderItem={renderPopularItem}
            keyExtractor={(item) => item.id.toString()}
            contentContainerStyle={styles.gridList}
            scrollEnabled={false}
          />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1b1b1b",
  },
  content: {
    paddingHorizontal: 15,
    paddingVertical: 20,
  },
  logo: {
    width: 36,
    height: 36,
    alignSelf: "center",
    marginBottom: 20,
  },
  backgroundImageContainer: {
    position: "absolute",
    width: "100%",
    height: "100%",
    zIndex: 0,
  },
  searchContainer: {
    marginBottom: 20,
  },
  sectionContainer: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: "#fff",
    marginBottom: 15,
  },
  horizontalList: {
    paddingHorizontal: 5,
  },
  gridList: {
    paddingHorizontal: 5,
  },
});
