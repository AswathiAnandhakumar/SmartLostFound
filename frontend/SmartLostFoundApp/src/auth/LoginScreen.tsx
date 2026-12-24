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
} from 'react-native';

import {useNavigation} from '@react-navigation/native';

import {loginUser} from '../services/authService';

const LoginScreen = () => {
  const navigation = useNavigation<any>();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  // Login Function
  const handleLogin = async () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert(
        'Missing Information',
        'Please enter your email and password.',
      );
      return;
    }

    try {
      setLoading(true);

      const result = await loginUser({
        email: email.trim(),
        password: password,
      });

      Alert.alert('Login Successful', result.message);

const dashboardRoute =
  result.user.role === 'ADMIN' ? 'AdminTabs' : 'MainTabs';

navigation.reset({
  index: 0,
  routes: [
    {
      name: dashboardRoute,
      params: {
        user: result.user,
	token: result.token,
      },
    },
  ],
});

    } catch (error: any) {
      Alert.alert(
        'Login Failed',
        error.message || 'Unable to login. Please try again.',
      );
    } finally {
      setLoading(false);
    }
  };

  // Navigate to Registration
  const handleRegister = () => {
    navigation.navigate('Register');
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>

      <StatusBar barStyle="light-content" />

      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        keyboardShouldPersistTaps="handled">

        {/* Logo and App Name */}
        <View style={styles.header}>
          <View style={styles.logoContainer}>
            <Text style={styles.logo}>🔍</Text>
          </View>

          <Text style={styles.appName}>Smart Lost & Found</Text>

          <Text style={styles.subtitle}>
            Campus Item Recovery System
          </Text>
        </View>

        {/* Login Form */}
        <View style={styles.formContainer}>
          <Text style={styles.welcomeText}>Welcome Back!</Text>

          <Text style={styles.description}>
            Login to continue to your account
          </Text>

          {/* Email */}
          <Text style={styles.label}>Email Address</Text>

          <TextInput
            style={styles.input}
            placeholder="Enter your email"
            placeholderTextColor="#888888"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
          />

          {/* Password */}
          <Text style={styles.label}>Password</Text>

          <View style={styles.passwordContainer}>
            <TextInput
              style={styles.passwordInput}
              placeholder="Enter your password"
              placeholderTextColor="#888888"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
            />

            <TouchableOpacity
              onPress={() => setShowPassword(!showPassword)}>

              <Text style={styles.showPassword}>
                {showPassword ? 'Hide' : 'Show'}
              </Text>

            </TouchableOpacity>
          </View>

          {/* Forgot Password */}
          <TouchableOpacity
            style={styles.forgotContainer}
            onPress={() =>
              Alert.alert(
                'Forgot Password',
                'Password recovery will be available soon.',
              )
            }>

            <Text style={styles.forgotText}>Forgot Password?</Text>

          </TouchableOpacity>

          {/* Login Button */}
          <TouchableOpacity
            style={[
              styles.loginButton,
              loading && styles.disabledButton,
            ]}
            onPress={handleLogin}
            disabled={loading}>

            {loading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.loginButtonText}>LOGIN</Text>
            )}

          </TouchableOpacity>

          {/* Registration Navigation */}
          <View style={styles.registerContainer}>
            <Text style={styles.registerText}>
              Don't have an account?{' '}
            </Text>

            <TouchableOpacity onPress={handleRegister}>
              <Text style={styles.registerLink}>Register Now</Text>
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

  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 25,
    paddingVertical: 35,
  },

  header: {
    alignItems: 'center',
    marginBottom: 35,
  },

  logoContainer: {
    width: 85,
    height: 85,
    borderRadius: 25,
    backgroundColor: '#103B78',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },

  logo: {
    fontSize: 42,
  },

  appName: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },

  subtitle: {
    fontSize: 13,
    color: '#B8C5D6',
    marginTop: 7,
  },

  formContainer: {
    backgroundColor: '#102442',
    borderRadius: 20,
    padding: 22,
  },

  welcomeText: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 7,
  },

  description: {
    fontSize: 14,
    color: '#B8C5D6',
    marginBottom: 25,
  },

  label: {
    fontSize: 14,
    color: '#FFFFFF',
    fontWeight: '600',
    marginBottom: 8,
  },

  input: {
    height: 52,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    paddingHorizontal: 15,
    fontSize: 15,
    color: '#171717',
    marginBottom: 20,
  },

  passwordContainer: {
    height: 52,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
  },

  passwordInput: {
    flex: 1,
    fontSize: 15,
    color: '#171717',
  },

  showPassword: {
    color: '#1557D5',
    fontWeight: 'bold',
    fontSize: 13,
  },

  forgotContainer: {
    alignItems: 'flex-end',
    marginTop: 15,
    marginBottom: 25,
  },

  forgotText: {
    color: '#8DB7FF',
    fontSize: 13,
  },

  loginButton: {
    height: 52,
    backgroundColor: '#1557D5',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },

  disabledButton: {
    opacity: 0.6,
  },

  loginButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 1,
  },

  registerContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 25,
    flexWrap: 'wrap',
  },

  registerText: {
    color: '#B8C5D6',
    fontSize: 13,
  },

  registerLink: {
    color: '#8DB7FF',
    fontSize: 13,
    fontWeight: 'bold',
  },

  footer: {
    color: '#8292A8',
    textAlign: 'center',
    fontSize: 12,
    marginTop: 30,
  },
});

export default LoginScreen;