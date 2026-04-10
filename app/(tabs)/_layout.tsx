import { icons } from "@/constants/icons";
import { images } from "@/constants/images";
import { Tabs } from "expo-router";
import React from "react";
import { Image, ImageBackground, StyleSheet, Text, View } from "react-native";

const _layout = () => {
  return (
    <Tabs
      screenOptions={{
        tabBarShowLabel: false,
        tabBarItemStyle: {
          width: "100%",
          height: "100%",
          justifyContent: "center",
          alignItems: "center",
        },
        tabBarStyle: {
          backgroundColor: "#000",
          borderRadius: 50,
          marginHorizontal: 10,
          marginBottom: 36,
          height: 40,
          paddingVertical: 40,
          position: "absolute",
          overflow: "hidden",
          borderWidth: 1,
          borderColor: "#000",
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          headerShown: false,
          tabBarIcon: ({ focused }) =>
            focused ? (
              <ImageBackground
                style={styles.imageBackground}
                source={images.highlight}
              >
                <Image
                  source={icons.home}
                  style={styles.icon}
                  tintColor="#151312"
                />
                <Text style={styles.label}>Home</Text>
              </ImageBackground>
            ) : (
              <View style={styles.imageBackground}>
                <Image
                  source={icons.home}
                  style={styles.icon}
                  tintColor="#999"
                />
              </View>
            ),
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          title: "Search",
          headerShown: false,
          tabBarIcon: ({ focused }) =>
            focused ? (
              <ImageBackground
                style={styles.imageBackground}
                source={images.highlight}
              >
                <Image
                  source={icons.search}
                  style={styles.icon}
                  tintColor="#151312"
                />
                <Text style={styles.label}>Search</Text>
              </ImageBackground>
            ) : (
              <View style={styles.imageBackground}>
                <Image
                  source={icons.search}
                  style={styles.icon}
                  tintColor="#999"
                />
              </View>
            ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          headerShown: false,
          tabBarIcon: ({ focused }) =>
            focused ? (
              <ImageBackground
                style={styles.imageBackground}
                source={images.highlight}
              >
                <Image
                  source={icons.person}
                  style={styles.icon}
                  tintColor="#151312"
                />
                <Text style={styles.label}>Profile</Text>
              </ImageBackground>
            ) : (
              <View style={styles.imageBackground}>
                <Image
                  source={icons.person}
                  style={styles.icon}
                  tintColor="#999"
                />
              </View>
            ),
        }}
      />
      <Tabs.Screen
        name="saved"
        options={{
          title: "Saved",
          headerShown: false,
          tabBarIcon: ({ focused }) =>
            focused ? (
              <ImageBackground
                style={styles.imageBackground}
                source={images.highlight}
              >
                <Image
                  source={icons.save}
                  style={styles.icon}
                  tintColor="#151312"
                />
                <Text style={styles.label}>Saved</Text>
              </ImageBackground>
            ) : (
              <View style={styles.imageBackground}>
                <Image
                  source={icons.save}
                  style={styles.icon}
                  tintColor="#999"
                />
              </View>
            ),
        }}
      />
    </Tabs>
  );
};

export default _layout;

const styles = StyleSheet.create({
  label: {
    fontSize: 11,
    fontWeight: "500",
    color: "#151312",
  },
  imageBackground: {
    flexDirection: "row",
    width: 100,

    minHeight: 50,
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
    gap: 6,
    overflow: "hidden",
  },
  icon: {
    width: 20,
    height: 20,
    resizeMode: "contain",
  },
});
