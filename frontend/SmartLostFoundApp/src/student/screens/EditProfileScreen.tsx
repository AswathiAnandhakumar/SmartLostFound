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
  ActivityIndicator,
} from 'react-native';

import {launchImageLibrary} from 'react-native-image-picker';
import {updateStudentProfile} from '../../services/authService';

export default function EditProfileScreen({route, navigation}: any) {
  const {user, token} = route.params;

  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [college, setCollege] = useState(user?.college || '');
  const [department, setDepartment] = useState(user?.department || '');
  const [semester, setSemester] = useState(user?.semester || '');

  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const chooseProfileImage = async () => {
    const result = await launchImageLibrary({
      mediaType: 'photo',
      quality: 0.7,
    });

    if (result.assets && result.assets.length > 0) {
      setProfileImage(result.assets[0].uri || null);
    }
  };

  const handleSave = async () => {
    if (!name.trim() || !email.trim() || !phone.trim() ||
        !college.trim() || !department.trim() || !semester.trim()) {
      Alert.alert('Missing Information', 'Please fill in all fields.');
      return;
    }

    if (!/^[0-9]{10}$/.test(phone.trim())) {
      Alert.alert('Invalid Phone Number', 'Enter a valid 10-digit phone number.');
      return;
    }

    try {
      setLoading(true);

      const response = await updateStudentProfile(
        {
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          college: college.trim(),
          department: department.trim(),
          semester: semester.trim(),
        },
        token,
      );

      Alert.alert('Success', 'Your profile has been updated.');

      navigation.navigate('MainTabs', {
        user: response.user,
        token: response.token,
      });
    } catch (error: any) {
      Alert.alert(
        'Update Failed',
        error.message || 'Unable to update profile.',
      );
    } finally {
      setLoading(false);
    }
  };

  const InputField = ({label, value, onChangeText, keyboardType}: any) => (
    <View style={styles.inputContainer}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        keyboardType={keyboardType || 'default'}
        placeholder={`Enter ${label.toLowerCase()}`}
        placeholderTextColor="#777777"
      />
    </View>
  );

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}>
          <Text style={styles.backText}>‹  Back to Profile</Text>
        </TouchableOpacity>

        <Text style={styles.heading}>Edit Profile</Text>
        <Text style={styles.subtitle}>
          Update your personal and academic information.
        </Text>

        <TouchableOpacity
          style={styles.imageContainer}
          onPress={chooseProfileImage}>
          {profileImage ? (
            <Image source={{uri: profileImage}} style={styles.profileImage} />
          ) : (
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {name.charAt(0).toUpperCase()}
              </Text>
            </View>
          )}

          <View style={styles.cameraIcon}>
            <Text style={styles.cameraText}>📷</Text>
          </View>
        </TouchableOpacity>

        <Text style={styles.photoHint}>Change Profile Photo</Text>

        <Text style={styles.sectionTitle}>Personal Information</Text>

        <InputField label="Full Name" value={name} onChangeText={setName} />
        <InputField
          label="Email Address"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
        />
        <InputField
          label="Phone Number"
          value={phone}
          onChangeText={setPhone}
          keyboardType="phone-pad"
        />

        <Text style={styles.sectionTitle}>Academic Information</Text>

        <InputField label="College" value={college} onChangeText={setCollege} />
        <InputField
          label="Department"
          value={department}
          onChangeText={setDepartment}
        />
        <InputField
          label="Semester"
          value={semester}
          onChangeText={setSemester}
        />

        <TouchableOpacity
          style={styles.saveButton}
          onPress={handleSave}
          disabled={loading}>
          {loading ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.saveText}>Save Changes</Text>
          )}
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#171717',
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  backButton: {
    marginBottom: 20,
  },
  backText: {
    color: '#AAAAAA',
    fontSize: 16,
  },
  heading: {
    color: '#FFFFFF',
    fontSize: 27,
    fontWeight: 'bold',
  },
  subtitle: {
    color: '#999999',
    fontSize: 14,
    marginTop: 6,
    marginBottom: 25,
  },
  imageContainer: {
    alignSelf: 'center',
    marginBottom: 8,
  },
  avatar: {
    width: 105,
    height: 105,
    borderRadius: 55,
    backgroundColor: '#444444',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 40,
    fontWeight: 'bold',
  },
  profileImage: {
    width: 105,
    height: 105,
    borderRadius: 55,
  },
  cameraIcon: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#444444',
    borderRadius: 20,
    padding: 7,
  },
  cameraText: {
    fontSize: 16,
  },
  photoHint: {
    color: '#AAAAAA',
    textAlign: 'center',
    marginBottom: 25,
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    marginTop: 10,
  },
  inputContainer: {
    marginBottom: 16,
  },
  label: {
    color: '#AAAAAA',
    fontSize: 14,
    marginBottom: 7,
  },
  input: {
    backgroundColor: '#252525',
    color: '#FFFFFF',
    padding: 14,
    borderRadius: 10,
    fontSize: 15,
    borderWidth: 1,
    borderColor: '#383838',
  },
  saveButton: {
    backgroundColor: '#3478F6',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20,
  },
  saveText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});