import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { StatusBar } from 'expo-status-bar';
import { Provider as PaperProvider } from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';

// Import screens
import DashboardScreen from './src/screens/DashboardScreen';
import MembersScreen from './src/screens/MembersScreen';
import FinanceScreen from './src/screens/FinanceScreen';
import EventsScreen from './src/screens/EventsScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import AddMemberScreen from './src/screens/AddMemberScreen';
import AddExpenseScreen from './src/screens/AddExpenseScreen';
import AddIncomeScreen from './src/screens/AddIncomeScreen';
import AddEventScreen from './src/screens/AddEventScreen';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

// Stack navigators for each tab
const MembersStack = () => (
  <Stack.Navigator>
    <Stack.Screen name="MembersList" component={MembersScreen} options={{ title: 'Family Members' }} />
    <Stack.Screen name="AddMember" component={AddMemberScreen} options={{ title: 'Add Member' }} />
  </Stack.Navigator>
);

const FinanceStack = () => (
  <Stack.Navigator>
    <Stack.Screen name="FinanceMain" component={FinanceScreen} options={{ title: 'Income & Expenses' }} />
    <Stack.Screen name="AddExpense" component={AddExpenseScreen} options={{ title: 'Add Expense' }} />
    <Stack.Screen name="AddIncome" component={AddIncomeScreen} options={{ title: 'Add Income' }} />
  </Stack.Navigator>
);

const EventsStack = () => (
  <Stack.Navigator>
    <Stack.Screen name="EventsList" component={EventsScreen} options={{ title: 'Family Events' }} />
    <Stack.Screen name="AddEvent" component={AddEventScreen} options={{ title: 'Add Event' }} />
  </Stack.Navigator>
);

export default function App() {
  return (
    <PaperProvider>
      <NavigationContainer>
        <StatusBar style="auto" />
        <Tab.Navigator
          screenOptions={({ route }) => ({
            tabBarIcon: ({ focused, color, size }) => {
              let iconName;

              if (route.name === 'Dashboard') {
                iconName = focused ? 'home' : 'home-outline';
              } else if (route.name === 'Members') {
                iconName = focused ? 'people' : 'people-outline';
              } else if (route.name === 'Finance') {
                iconName = focused ? 'wallet' : 'wallet-outline';
              } else if (route.name === 'Events') {
                iconName = focused ? 'calendar' : 'calendar-outline';
              } else if (route.name === 'Profile') {
                iconName = focused ? 'person' : 'person-outline';
              }

              return <Ionicons name={iconName} size={size} color={color} />;
            },
            tabBarActiveTintColor: '#007AFF',
            tabBarInactiveTintColor: 'gray',
            headerShown: false,
          })}
        >
          <Tab.Screen name="Dashboard" component={DashboardScreen} />
          <Tab.Screen name="Members" component={MembersStack} />
          <Tab.Screen name="Finance" component={FinanceStack} />
          <Tab.Screen name="Events" component={EventsStack} />
          <Tab.Screen name="Profile" component={ProfileScreen} />
        </Tab.Navigator>
      </NavigationContainer>
    </PaperProvider>
  );
}
