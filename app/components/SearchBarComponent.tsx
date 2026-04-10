import React, { forwardRef } from "react";
import { StyleSheet, TextInput, View } from "react-native";

interface Props {
  placeholder?: string;
  value?: string;
  onChangeText?: (text: string) => void;
  onPress?: () => void;
}

const SearchBarComponent = forwardRef<TextInput, Props>(
  ({ placeholder, value, onChangeText, onPress }, ref) => {
    return (
      <View style={styles.searchContainer}>
        {/* <Image style={styles.searchIcon} source={icons.search}></Image> */}
        <TextInput
          ref={ref}
          onPress={onPress}
          value={value}
          onChangeText={onChangeText}
          style={styles.searchText}
          placeholder={placeholder}
          placeholderTextColor={"#fff"}
        />
      </View>
    );
  },
);

export default SearchBarComponent;

const styles = StyleSheet.create({
  searchContainer: {
    display: "flex",
    position: "relative",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
    gap: 10,
  },
  searchIcon: {
    position: "absolute",
    left: 10,
  },
  searchText: {
    color: "#fff",
    borderColor: "#fff",
    borderWidth: 1,
    width: 222,
    borderRadius: 12,
    paddingLeft: 40,
  },
  valueText: {
    color: "#fff",
  },
});
