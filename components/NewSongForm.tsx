import React, { useState } from "react";
import {
    Alert,
    Modal,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

const NewSongForm = ({
  showForm,
  onAddSong,
  onCancel,
}: {
  showForm: boolean;
  onAddSong: (song: string) => void;
  onCancel: () => void;
}) => {
  const [songName, setSongName] = useState("");

  const onSubmitPress = () => {
    if (songName.trim() === "") {
      Alert.alert("Error", "Song name cannot be empty.");
      return;
    }

    onAddSong(songName);
    setSongName(""); // Clear the input after adding
  };

  const onCancelPress = () => {
    setSongName(""); // Clear the input
    onCancel();
  };

  return (
    <Modal
      visible={showForm}
      animationType='slide'
      transparent={false}
      style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
      onRequestClose={onCancelPress}
      onDismiss={onCancelPress}
    >
      <View
        style={{
          flex: 1,
          justifyContent: "flex-start",
          alignItems: "center",
          //   backgroundColor: "rgba(0,0,0,0.5)",
        }}
      >
        <Text style={{ marginTop: 20, fontSize: 20, fontWeight: "bold" }}>
          New Song Form
        </Text>

        <View style={{ flex: 1, marginTop: 20 }}>
          <TextInput
            placeholder='Enter song name'
            value={songName}
            onChangeText={setSongName}
            // onSubmitEditing={onSubmitPress}
            style={{
              height: 40,
              borderColor: "gray",
              borderWidth: 1,
              paddingHorizontal: 10,
              width: 200,
            }}
          />
        </View>
        <View style={{ flexDirection: "row", marginBottom: 20 }}>
          <TouchableOpacity
            style={{
              marginTop: 20,
              padding: 10,
              backgroundColor: "lightgreen",
            }}
            onPress={onSubmitPress}
          >
            <Text>Add Song</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={{
              marginTop: 20,
              padding: 10,
              backgroundColor: "lightcoral",
              marginLeft: 10,
            }}
            onPress={onCancelPress}
          >
            <Text>Cancel</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

export default NewSongForm;
