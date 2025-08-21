### Step 1: Project Setup

First, create a new Expo project using a blank template.

```bash
npx create-expo-app rn-asyncstorage-tutorial --template blank
cd rn-asyncstorage-tutorial
```

### Step 2: Install Dependencies

Next, install the `@react-native-async-storage/async-storage` library.

```bash
npm install @react-native-async-storage/async-storage
```

### Step 3: Full Example Code (`App.js`)

Here is the full code for the `App.js` file.

```javascript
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
```

### Step 4: Explanation of Key Parts

*   **`useState`**: We use `useState` to manage the `noteText` (what's currently in the input field) and `storedNote` (what's loaded from `AsyncStorage` and displayed).
*   **`useEffect`**: The `useEffect` hook is used to call `loadNote()` once when the component mounts, ensuring that any previously saved note is displayed immediately.
*   **`AsyncStorage.setItem(key, value)`**: This asynchronous function is used to save data. It takes a `key` (a string to identify the data) and a `value` (also a string). Remember to `await` this call.
*   **`AsyncStorage.getItem(key)`**: This asynchronous function is used to retrieve data. It takes a `key` and returns the stored `value` as a string, or `null` if no data is found for that key. Remember to `await` this call.
*   **`AsyncStorage.removeItem(key)`**: This asynchronous function is used to delete data associated with a given `key`. Remember to `await` this call.
*   **Error Handling (`try...catch`)**: All `AsyncStorage` operations are asynchronous and can fail (e.g., due to disk space issues). It's crucial to wrap them in `try...catch` blocks to handle potential errors gracefully.

### Step 5: Teaching Notes + Practice Task

**What is AsyncStorage?**

`AsyncStorage` is a simple, unencrypted, asynchronous, persistent, key-value storage system for React Native. Think of it like a small, local database on the user's device where you can store simple pieces of information.

**When to Use AsyncStorage**

`AsyncStorage` is ideal for:

*   Storing user preferences (e.g., dark mode setting).
*   Caching small amounts of data (e.g., a user's last search query).
*   Storing authentication tokens.

**Limitations of AsyncStorage**

*   **Unencrypted**: Data stored in `AsyncStorage` is not encrypted by default, so it's not suitable for sensitive information like passwords or credit card numbers. For sensitive data, consider `expo-secure-store`.
*   **Key-Value Only**: It's a simple key-value store, not a full-fledged database. It's not designed for complex queries or large, structured datasets. For those, consider SQLite or Realm.
*   **Asynchronous**: All operations are asynchronous, meaning they return Promises. You must use `async/await` or `.then()` to handle the results.

**Common Mistakes**

*   **Forgetting `await`**: Since `AsyncStorage` methods are asynchronous, you *must* use `await` (or `.then()`) when calling them. Forgetting `await` will lead to unexpected behavior (e.g., `value` being a Promise instead of the actual data).
*   **Not Handling `null`**: `getItem` returns `null` if no data is found for a given key. Always check for `null` when retrieving data.
*   **Storing Non-String Data**: `AsyncStorage` only stores strings. If you want to store objects or arrays, you need to `JSON.stringify()` them before saving and `JSON.parse()` them after loading.

**Practice Task**

Modify the app to save and load multiple notes using an array stored in `AsyncStorage`.

1.  Change `NOTE_KEY` to `NOTES_KEY`.
2.  Modify `noteText` and `storedNote` states to be arrays of notes.
3.  When saving, `JSON.stringify()` the array of notes before `setItem`.
4.  When loading, `JSON.parse()` the retrieved string back into an array.
5.  Adjust the UI to display multiple notes (e.g., using a `FlatList`).
6.  Add functionality to add new notes to the array.