import React, {useState} from 'react';

import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';

import {launchImageLibrary} from 'react-native-image-picker';
import {submitLostItem} from '../../services/lostItemServices';
export default function ReportLostScreen({route}:any) {
  const token=route.params?.token;

  const [itemName, setItemName] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [imageUri, setImageUri] = useState<string | null>(null);

  const selectImage = async () => {
  const result = await launchImageLibrary({
    mediaType: 'photo',
    quality: 0.8,
  });

  if (result.assets && result.assets.length > 0) {
    setImageUri(result.assets[0].uri ?? null);
  }
};



const handleSubmit = async () => {
  if (!itemName.trim()) {
    Alert.alert('Required', 'Please enter the item name.');
    return;
  }

  if (itemName.trim().length < 2) {
    Alert.alert(
      'Invalid Item Name',
      'Item name must contain at least 2 characters.',
    );
    return;
  }

  if (!description.trim()) {
    Alert.alert('Required', 'Please enter the description.');
    return;
  }

  if (description.trim().length < 5) {
    Alert.alert(
      'Invalid Description',
      'Description must contain at least 5 characters.',
    );
    return;
  }

  if (!location.trim()) {
    Alert.alert('Required', 'Please enter the location.');
    return;
  }

  if (!token) {
    Alert.alert('Authentication Error', 'Please log in again.');
    return;
  }

  try {
    await submitLostItem(
      {
        itemName: itemName.trim(),
        description: description.trim(),
        location: location.trim(),
      },
      token,
    );

    Alert.alert('Success', 'Lost item report submitted successfully!');

    setItemName('');
    setDescription('');
    setLocation('');
    setImageUri(null);

  } catch (error: any) {
    Alert.alert(
      'Submission Failed',
      error.message || 'Something went wrong. Please try again.',
    );
  }
};

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Report Lost Item</Text>

      <Text style={styles.subtitle}>
        Report an item you lost on campus.
      </Text>

      <Text style={styles.label}>Item Name</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter item name"
        placeholderTextColor="#888888"
        value={itemName}
        onChangeText={setItemName}
      />

      <Text style={styles.label}>Description</Text>
      <TextInput
        style={[styles.input, styles.descriptionInput]}
        placeholder="Describe your lost item"
        placeholderTextColor="#888888"
        value={description}
        onChangeText={setDescription}
        multiline
      />
      
      <Text style={styles.label}>Item Image</Text>

      <TouchableOpacity style={styles.imageButton} onPress={selectImage}>
      <Text style={styles.imageButtonText}>Choose Image</Text>
      </TouchableOpacity>

      {imageUri && (
        <Image
          source={{uri: imageUri}}
          style={styles.previewImage}
        />
      )}

      <Text style={styles.label}>Location</Text>
      <TextInput
        style={styles.input}
        placeholder="Where did you lose it?"
        placeholderTextColor="#888888"
        value={location}
        onChangeText={setLocation}
      />
      <TouchableOpacity
          style={styles.submitButton}
          onPress={handleSubmit}>
          <Text style={styles.submitButtonText}>Submit Report</Text>
       </TouchableOpacity>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#171717',
    padding: 20,
  },

  title: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 20,
  },

  subtitle: {
    color: '#AAAAAA',
    fontSize: 15,
    marginTop: 10,
    marginBottom: 25,
  },

  label: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 8,
    marginTop: 15,
  },

  input: {
    backgroundColor: '#252525',
    color: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#444444',
    borderRadius: 8,
    padding: 14,
    fontSize: 15,
  },

  descriptionInput: {
    height: 100,
    textAlignVertical: 'top',
  },

  imageButton: {
  backgroundColor: '#333333',
  padding: 14,
  borderRadius: 8,
  alignItems: 'center',
  borderWidth: 1,
  borderColor: '#666666',
  },

  imageButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },

  previewImage: {
    width: '100%',
    height: 200,
    borderRadius: 8,
    marginTop: 12,
    resizeMode: 'cover',
  },
   
  submitButton: {
  backgroundColor: '#E94B64',
  padding: 16,
  borderRadius: 8,
  alignItems: 'center',
  marginTop: 25,
  marginBottom: 30,
  },

  submitButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
