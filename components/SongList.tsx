import songs from "@/constants/songs";
import React, { useEffect, useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";

const SongList = () => {
  const [songsList, setSongsList] = useState<string[]>([]);

  useEffect(() => {
    setSongsList(songs);
  }, []);

  const renderList = () => {
    return songsList.map((song, index) => <Text key={index}>{song}</Text>);
  };

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>SongList</Text>

      <Text>Some Song</Text>
      {renderList()}

      <TouchableOpacity
        style={{ marginTop: 20, padding: 10, backgroundColor: "lightblue" }}
        onPress={() => {
          setSongsList((prevSongs) => [...prevSongs, "New Song"]);
        }}
      >
        <Text>Add New Song</Text>
      </TouchableOpacity>
    </View>
  );
};

export default SongList;
