import songs from "@/constants/songs";
import React from "react";
import { Text, View } from "react-native";

const SongList = () => {
  const renderList = () => {
    return songs.map((song, index) => <Text key={index}>{song}</Text>);
  };

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>SongList</Text>

      <Text>Some Song</Text>
      {renderList()}
    </View>
  );
};

export default SongList