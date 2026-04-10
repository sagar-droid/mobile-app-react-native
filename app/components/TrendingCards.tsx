import { Link } from "expo-router";
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity } from "react-native";

const TrendingCards = ({ title, poster_path, id }: Movie) => {
  return (
    <Link href={`/movies/${id}`} asChild>
      <TouchableOpacity style={styles.box}>
        <Image
          style={styles.image}
          source={{
            uri: poster_path
              ? `https://image.tmdb.org/t/p/w500${poster_path}`
              : "https://via.placeholder.com/500x750?text=No+Image",
          }}
          resizeMode="cover"
        />
        <Text style={styles.text}>{title}</Text>
      </TouchableOpacity>
    </Link>
  );
};

export default TrendingCards;

const styles = StyleSheet.create({
  box: {
    flex: 1,
    margin: 5,
  },

  image: {
    width: "100%",
    height: 150,
    borderRadius: 10,
  },

  text: {
    color: "#fff",
    marginTop: 5,
  },
});
