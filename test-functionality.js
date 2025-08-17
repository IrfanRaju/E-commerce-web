// Test file to verify Family Manager app functionality
console.log('🧪 Testing Family Manager App Functionality...\n');

// Test 1: Check if React Native components can be imported
try {
  const React = require('react');
  console.log('✅ React import: SUCCESS');
} catch (error) {
  console.log('❌ React import: FAILED -', error.message);
}

// Test 2: Check if navigation works
try {
  const { NavigationContainer } = require('@react-navigation/native');
  console.log('✅ React Navigation import: SUCCESS');
} catch (error) {
  console.log('❌ React Navigation import: FAILED -', error.message);
}

// Test 3: Check if UI components work
try {
  const { Button, TextInput } = require('react-native-paper');
  console.log('✅ React Native Paper import: SUCCESS');
} catch (error) {
  console.log('❌ React Native Paper import: FAILED -', error.message);
}

// Test 4: Check if storage utility works
try {
  const storage = require('./src/utils/storage.js');
  console.log('✅ Storage utility import: SUCCESS');
  
  // Test storage methods
  if (typeof storage.addMember === 'function') {
    console.log('✅ Storage.addMember method: SUCCESS');
  } else {
    console.log('❌ Storage.addMember method: FAILED - Method not found');
  }
} catch (error) {
  console.log('❌ Storage utility import: FAILED -', error.message);
}

// Test 5: Check if screens can be imported
try {
  const DashboardScreen = require('./src/screens/DashboardScreen.js');
  console.log('✅ DashboardScreen import: SUCCESS');
} catch (error) {
  console.log('❌ DashboardScreen import: FAILED -', error.message);
}

console.log('\n🎯 Test completed! Check for any ❌ errors above.');
console.log('\n📱 To run the app: npm start');
console.log('🌐 To run on web: npm run web');
