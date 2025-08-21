// App.js
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
  Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const NOTE_KEY = 'my_note'; // A unique key to store our note under

export default function App() {
  const [noteText, setNoteText] = useState(''); // State for the TextInput
  const [storedNote, setStoredNote] = useState(''); // State for the displayed stored note

  // useEffect to load the note when the component mounts
  useEffect(() => {
    loadNote();
  }, []);

  // Function to save the note to AsyncStorage
  const saveNote = async () => {
    try {
      await AsyncStorage.setItem(NOTE_KEY, noteText);
      Alert.alert('Success', 'Note saved successfully!');
      setStoredNote(noteText); // Update displayed note immediately
    } catch (error) {
      Alert.alert('Error', 'Failed to save the note.');
      console.error('Error saving note:', error);
    }
  };

  // Function to load the note from AsyncStorage
  const loadNote = async () => {
    try {
      const value = await AsyncStorage.getItem(NOTE_KEY);
      if (value !== null) {
        setStoredNote(value);
        setNoteText(value); // Also set the TextInput to the loaded value
        Alert.alert('Success', 'Note loaded successfully!');
      } else {
        setStoredNote('No note stored.');
        setNoteText('');
        Alert.alert('Info', 'No note found.');
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to load the note.');
      console.error('Error loading note:', error);
    }
  };

  // Function to clear the note from AsyncStorage
  const clearNote = async () => {
    try {
      await AsyncStorage.removeItem(NOTE_KEY);
      setNoteText('');
      setStoredNote('No note stored.');
      Alert.alert('Success', 'Note cleared successfully!');
    } catch (error) {
      Alert.alert('Error', 'Failed to clear the note.');
      console.error('Error clearing note:', error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>AsyncStorage Demo</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter your note here"
        value={noteText}
        onChangeText={setNoteText}
        multiline
      />

      <View style={styles.buttonContainer}>
        <Button title="Save Note" onPress={saveNote} />
        <Button title="Load Note" onPress={loadNote} />
        <Button title="Clear Note" onPress={clearNote} color="red" />
      </View>

      <Text style={styles.storedNoteLabel}>Stored Note:</Text>
      <Text style={styles.storedNoteText}>{storedNote}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    paddingTop: 50,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    height: 100,
    borderColor: 'gray',
    borderWidth: 1,
    borderRadius: 5,
    marginBottom: 20,
    paddingHorizontal: 10,
    paddingVertical: 10,
    textAlignVertical: 'top',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 30,
  },
  storedNoteLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  storedNoteText: {
    fontSize: 16,
    color: '#555',
  },
});