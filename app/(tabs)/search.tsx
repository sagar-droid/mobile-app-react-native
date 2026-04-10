import { icons } from "@/constants/icons";
import { images } from "@/constants/images";
import { fetchPopularMovies } from "@/services/api";
import useFetch from "@/services/useFetch";
import { useFocusEffect } from "@react-navigation/native";
import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import MovieCards from "../components/MovieCards";
import SearchBarComponent from "../components/SearchBarComponent";

const search = () => {
  const [searchQuery, setSearchQuery] = useState<string>("");
  const searchInputRef = useRef<TextInput>(null);

  const fetchMovies = useCallback(
    () => fetchPopularMovies({ query: searchQuery }),
    [searchQuery],
  );

  const {
    data: movies,
    loading: moviesLoading,
    error: moviesError,
    refetch: loadMovies,
    reset,
  } = useFetch(fetchMovies, false);

  useEffect(() => {
    const timeoutId = setTimeout(async () => {
      if (searchQuery.trim()) {
        await loadMovies();
      } else {
        reset();
      }
    }, 1000);

    return () => clearTimeout(timeoutId);
  }, [searchQuery]);

  useFocusEffect(
    useCallback(() => {
      // Focus the search input every time the screen comes into focus
      const timer = setTimeout(() => {
        searchInputRef.current?.focus();
      }, 100); // Small delay to ensure the component is fully rendered

      return () => clearTimeout(timer);
    }, []),
  );

  const renderItem = useCallback(
    ({ item }: { item: any }) => <MovieCards {...item} />,
    [],
  );

  if (moviesError) {
    return (
      <View style={styles.container}>
        <Text>Error: {moviesError?.message}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {moviesLoading ? (
        <ActivityIndicator
          size="large"
          color="#0000ff"
          style={styles.loadingIndicator}
        />
      ) : null}
      <View style={styles.headerContainer}>
        <Image style={styles.backgroundImageContainer} source={images.bg} />
        <Image source={icons.logo} style={styles.logo} />
        <View style={{ marginTop: 15 }}>
          <SearchBarComponent
            ref={searchInputRef}
            placeholder="Search for a movie"
            value={searchQuery}
            onChangeText={(text: any) => setSearchQuery(text)}
          />
          {searchQuery.trim() ? (
            <Text style={styles.text}>Search results for "{searchQuery}"</Text>
          ) : null}
        </View>
      </View>
      <FlatList
        numColumns={3}
        columnWrapperStyle={{ justifyContent: "space-between" }}
        data={movies}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{
          paddingVertical: 20,
          paddingHorizontal: 10,
        }}
        keyboardShouldPersistTaps="handled"
        removeClippedSubviews={true}
        maxToRenderPerBatch={10}
        updateCellsBatchingPeriod={50}
        ListEmptyComponent={
          !moviesLoading && !moviesError ? (
            <View style={styles.textCenter}>
              <Text style={styles.textCenter}>
                {searchQuery.trim() ? "No Movies found" : "Search for movie"}
              </Text>
            </View>
          ) : null
        }
      />
    </View>
  );
};

export default search;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: "relative",
    backgroundColor: "#1b1b1b",
  },

  text: {
    fontSize: 20,
    fontWeight: 600,
    color: "#fff",
    padding: 4,
  },
  textCenter: {
    justifyContent: "center",
    alignContent: "center",
    fontSize: 20,
    fontWeight: 600,
    color: "#fff",
    padding: 4,
  },
  logo: {
    width: 36,
    height: 36,
    marginTop: 20,
    marginHorizontal: "auto",
  },
  backgroundImageContainer: {
    position: "absolute",
    width: "100%",
    zIndex: 0,
  },
  loadingIndicator: {
    marginVertical: 10,
  },
  headerContainer: {
    paddingHorizontal: 10,
  },
});
