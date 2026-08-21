import songs from "@/constants/songs";
import React, { useEffect, useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import NewSongForm from "./NewSongForm";

const SongList = () => {
  const [songsList, setSongsList] = useState<string[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [age, setAge] = useState(0);

  // Load songs from the constant when the component mounts and watch for changes in the songsList state
  useEffect(() => {
    setSongsList(songs);
    console.log("Songs list updated:", songsList);
  }, [songsList]);

  // Log age changes
  useEffect(() => {
    console.log("Age updated:", age);
  }, [age]);

  const renderList = () => {
    return songsList.map((song, index) => <Text key={index}>{song}</Text>);
  };

  const handleButtonClick = () => {
    setShowForm(!showForm);
    // console.log("Button clicked, showForm:", !showForm);
  };

  const handleAddSong = (newSong: string) => {
    setSongsList((prevSongs) => [...prevSongs, newSong]);
    setShowForm(false);
  };

  const handleCancel = () => {
    setShowForm(false);
  };

  const handleIncrementAge = () => {
    setAge((prevAge) => prevAge + 1);
  };

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>SongList</Text>

      <Text>Some Song</Text>
      {renderList()}

      <NewSongForm showForm={showForm} onAddSong={handleAddSong} onCancel={handleCancel} />

      <TouchableOpacity
        style={{ marginTop: 20, padding: 10, backgroundColor: "lightblue" }}
        onPress={handleButtonClick}
      >
        <Text>Add New Song</Text>
      </TouchableOpacity>

        <TouchableOpacity
          style={{ marginTop: 20, padding: 10, backgroundColor: "lightcoral" }}
          onPress={handleIncrementAge}
        >
          <Text>Increment Age {age}</Text>
        </TouchableOpacity>
    </View>
  );
};

export default SongList;
