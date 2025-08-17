// Simple test to verify app structure
console.log('Testing Family Manager App structure...');

// Test imports
try {
  const React = require('react');
  console.log('✅ React import successful');
} catch (error) {
  console.log('❌ React import failed:', error.message);
}

try {
  const { NavigationContainer } = require('@react-navigation/native');
  console.log('✅ React Navigation import successful');
} catch (error) {
  console.log('❌ React Navigation import failed:', error.message);
}

try {
  const { Provider } = require('react-native-paper');
  console.log('✅ React Native Paper import successful');
} catch (error) {
  console.log('❌ React Native Paper import failed:', error.message);
}

console.log('Test completed. Check for any ❌ errors above.');
