import React, {useState} from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
  ActivityIndicator,
  Modal,
} from 'react-native';

import {useNavigation} from '@react-navigation/native';

import {registerUser} from '../services/authService';


type DropdownFieldProps = {
  label: string;
  value: string;
  placeholder: string;
  options: string[];
  onSelect: (value: string) => void;
};

const DropdownField = ({
  label,
  value,
  placeholder,
  options,
  onSelect,
}: DropdownFieldProps) => {
  const [visible, setVisible] = useState(false);

  return (
    <>
      <Text style={styles.label}>{label}</Text>
      <TouchableOpacity
        style={styles.dropdown}
        activeOpacity={0.8}
        onPress={() => setVisible(true)}>
        <Text style={value ? styles.dropdownValue : styles.dropdownPlaceholder}>
          {value || placeholder}
        </Text>
        <Text style={styles.dropdownArrow}>▼</Text>
      </TouchableOpacity>

      <Modal
        visible={visible}
        transparent
        animationType="fade"
        onRequestClose={() => setVisible(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Select {label}</Text>
            <ScrollView showsVerticalScrollIndicator={false}>
              {options.map(option => (
                <TouchableOpacity
                  key={option}
                  style={styles.option}
                  onPress={() => {
                    onSelect(option);
                    setVisible(false);
                  }}>
                  <Text style={styles.optionText}>{option}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setVisible(false)}>
              <Text style={styles.closeButtonText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </>
  );
};

const DEPARTMENT_OPTIONS = [
  'Computer Science and Engineering',
  'Information Technology',
  'Electronics and Communication Engineering',
  'Electrical and Electronics Engineering',
  'Mechanical Engineering',
  'Civil Engineering',
  'Artificial Intelligence and Data Science',
  'Other',
];

const SEMESTER_OPTIONS = [
  'Semester 1',
  'Semester 2',
  'Semester 3',
  'Semester 4',
  'Semester 5',
  'Semester 6',
  'Semester 7',
  'Semester 8',
];

const COLLEGE_OPTIONS = [
  'Government Engineering College Idukki',
  'Other',
];

const RegisterScreen = () => {
  const navigation = useNavigation<any>();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [department, setDepartment] = useState('');
  const [semester, setSemester] = useState('');
  const [college, setCollege] = useState('');
  const [otherDepartment, setOtherDepartment] = useState('');
  const [otherCollege, setOtherCollege] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  // Registration Function
  const handleRegister = async () => {
    if (
      !name.trim() ||
      !email.trim() ||
      !phone.trim() ||
      !department.trim() ||
      !semester.trim() ||
      !college.trim() ||
      (department === 'Other' && !otherDepartment.trim()) ||
      (college === 'Other' && !otherCollege.trim()) ||
      !password ||
      !confirmPassword
    ) {
      Alert.alert('Missing Information', 'Please fill in all fields.');
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email.trim())) {
      Alert.alert('Invalid Email', 'Please enter a valid email address.');
      return;
    }

    if (!/^\d{10}$/.test(phone.trim())) {
      Alert.alert('Invalid Phone Number', 'Enter a valid 10-digit phone number.');
      return;
    }

    if (password.length < 8) {
      Alert.alert('Weak Password', 'Password must contain at least 8 characters.');
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert('Password Mismatch', 'Both passwords must match.');
      return;
    }

    try {
      setLoading(true);

      const result = await registerUser({
        name: name.trim(),
        email: email.trim().toLowerCase(),
        phone: phone.trim(),
        department: (department === 'Other' ? otherDepartment : department).trim(),
        semester: semester.trim(),
        college: (college === 'Other' ? otherCollege : college).trim(),
        password: password,
      });

      Alert.alert(
        'Registration Successful',
        result.message || 'Your account has been created successfully.',
        [
          {
            text: 'Go to Login',
            onPress: () => navigation.navigate('Login'),
          },
        ],
      );

    } catch (error: any) {
      Alert.alert(
        'Registration Failed',
        error.message || 'Unable to create your account. Please try again.',
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>

      <StatusBar barStyle="light-content" />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>

        {/* Logo */}
        <View style={styles.logoContainer}>
          <Text style={styles.logo}>🔍</Text>
        </View>

        <Text style={styles.appName}>Smart Lost & Found</Text>

        <Text style={styles.subtitle}>
          Campus Item Recovery System
        </Text>

        {/* Registration Form */}
        <View style={styles.card}>

          <Text style={styles.heading}>Create Account</Text>

          <Text style={styles.description}>
            Register to access the Smart Lost & Found System
          </Text>

          {/* Full Name */}
          <Text style={styles.label}>Full Name</Text>

          <TextInput
            style={styles.input}
            placeholder="Enter your full name"
            placeholderTextColor="#8290A5"
            value={name}
            onChangeText={setName}
          />

          {/* Email */}
          <Text style={styles.label}>Email Address</Text>

          <TextInput
            style={styles.input}
            placeholder="Enter your email"
            placeholderTextColor="#8290A5"
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            value={email}
            onChangeText={setEmail}
          />

          {/* Phone */}
          <Text style={styles.label}>Phone Number</Text>

          <TextInput
            style={styles.input}
            placeholder="Enter your phone number"
            placeholderTextColor="#8290A5"
            keyboardType="phone-pad"
            maxLength={10}
            value={phone}
            onChangeText={setPhone}
          />

          {/* Department Dropdown */}
          <DropdownField
            label="Department"
            value={department}
            placeholder="Select your department"
            options={DEPARTMENT_OPTIONS}
            onSelect={value => {
              setDepartment(value);
              if (value !== 'Other') setOtherDepartment('');
            }}
          />

          {department === 'Other' && (
            <>
              <Text style={styles.label}>Enter Department Name</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter your department"
                placeholderTextColor="#8290A5"
                value={otherDepartment}
                onChangeText={setOtherDepartment}
              />
            </>
          )}

          {/* Semester Dropdown */}
          <DropdownField
            label="Semester"
            value={semester}
            placeholder="Select your semester"
            options={SEMESTER_OPTIONS}
            onSelect={setSemester}
          />

          {/* College Dropdown */}
          <DropdownField
            label="College"
            value={college}
            placeholder="Select your college"
            options={COLLEGE_OPTIONS}
            onSelect={value => {
              setCollege(value);
              if (value !== 'Other') setOtherCollege('');
            }}
          />

          {college === 'Other' && (
            <>
              <Text style={styles.label}>Enter College Name</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter your college name"
                placeholderTextColor="#8290A5"
                value={otherCollege}
                onChangeText={setOtherCollege}
              />
            </>
          )}

          {/* Password */}
          <Text style={styles.label}>Password</Text>

          <View style={styles.passwordContainer}>
            <TextInput
              style={styles.passwordInput}
              placeholder="Create a password"
              placeholderTextColor="#8290A5"
              secureTextEntry={!showPassword}
              value={password}
              onChangeText={setPassword}
            />

            <TouchableOpacity
              onPress={() => setShowPassword(!showPassword)}>

              <Text style={styles.showText}>
                {showPassword ? 'Hide' : 'Show'}
              </Text>

            </TouchableOpacity>
          </View>

          {/* Confirm Password */}
          <Text style={styles.label}>Confirm Password</Text>

          <View style={styles.passwordContainer}>
            <TextInput
              style={styles.passwordInput}
              placeholder="Re-enter your password"
              placeholderTextColor="#8290A5"
              secureTextEntry={!showConfirmPassword}
              value={confirmPassword}
              onChangeText={setConfirmPassword}
            />

            <TouchableOpacity
              onPress={() =>
                setShowConfirmPassword(!showConfirmPassword)
              }>

              <Text style={styles.showText}>
                {showConfirmPassword ? 'Hide' : 'Show'}
              </Text>

            </TouchableOpacity>
          </View>

          {/* Register Button */}
          <TouchableOpacity
            style={[
              styles.registerButton,
              loading && styles.disabledButton,
            ]}
            onPress={handleRegister}
            disabled={loading}>

            {loading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.registerButtonText}>
                CREATE ACCOUNT
              </Text>
            )}

          </TouchableOpacity>

          {/* Login Navigation */}
          <View style={styles.loginContainer}>
            <Text style={styles.loginText}>
              Already have an account?{' '}
            </Text>

            <TouchableOpacity
              onPress={() => navigation.navigate('Login')}>

              <Text style={styles.loginLink}>Login</Text>

            </TouchableOpacity>
          </View>

        </View>

        {/* Footer */}
        <Text style={styles.footer}>
          Smart Campus • Smart Recovery
        </Text>

      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#07152E',
  },

  scrollContent: {
    flexGrow: 1,
    alignItems: 'center',
    paddingVertical: 35,
    paddingHorizontal: 20,
  },

  logoContainer: {
    width: 65,
    height: 65,
    backgroundColor: '#1769E0',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },

  logo: {
    fontSize: 32,
  },

  appName: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
  },

  subtitle: {
    color: '#AAB8CC',
    fontSize: 13,
    marginTop: 5,
    marginBottom: 25,
  },

  card: {
    width: '100%',
    backgroundColor: '#102442',
    borderRadius: 18,
    padding: 22,
  },

  heading: {
    color: '#FFFFFF',
    fontSize: 23,
    fontWeight: 'bold',
    marginBottom: 7,
  },

  description: {
    color: '#AAB8CC',
    fontSize: 13,
    marginBottom: 22,
  },

  label: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
    marginTop: 12,
  },

  input: {
    height: 48,
    backgroundColor: '#1A3458',
    borderRadius: 9,
    paddingHorizontal: 14,
    color: '#FFFFFF',
    fontSize: 14,
    borderWidth: 1,
    borderColor: '#29466D',
  },

  passwordContainer: {
    height: 48,
    backgroundColor: '#1A3458',
    borderRadius: 9,
    borderWidth: 1,
    borderColor: '#29466D',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
  },

  passwordInput: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 14,
  },

  showText: {
    color: '#4D9AFF',
    fontWeight: '600',
    fontSize: 13,
  },

  registerButton: {
    height: 50,
    backgroundColor: '#1769E0',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 28,
  },

  disabledButton: {
    opacity: 0.6,
  },

  registerButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
    letterSpacing: 1,
  },

  loginContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 22,
    flexWrap: 'wrap',
  },

  loginText: {
    color: '#AAB8CC',
    fontSize: 13,
  },

  loginLink: {
    color: '#4D9AFF',
    fontSize: 13,
    fontWeight: 'bold',
  },

  footer: {
    color: '#71829B',
    fontSize: 12,
    marginTop: 25,
  },

  dropdown: {
    minHeight: 48,
    backgroundColor: '#1A3458',
    borderRadius: 9,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: '#29466D',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  dropdownValue: {
    color: '#FFFFFF',
    fontSize: 14,
    flex: 1,
  },

  dropdownPlaceholder: {
    color: '#8290A5',
    fontSize: 14,
    flex: 1,
  },

  dropdownArrow: {
    color: '#AAB8CC',
    fontSize: 12,
    marginLeft: 10,
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.65)',
    justifyContent: 'center',
    padding: 24,
  },

  modalCard: {
    maxHeight: '75%',
    backgroundColor: '#102442',
    borderRadius: 16,
    padding: 18,
  },

  modalTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
  },

  option: {
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#29466D',
  },

  optionText: {
    color: '#FFFFFF',
    fontSize: 14,
  },

  closeButton: {
    alignSelf: 'flex-end',
    paddingHorizontal: 18,
    paddingVertical: 10,
    marginTop: 10,
  },

  closeButtonText: {
    color: '#4D9AFF',
    fontWeight: 'bold',
  },

});

export default RegisterScreen;