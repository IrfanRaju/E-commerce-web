# Family Manager - React Native App

A comprehensive React Native (Expo) application for managing family life, including members, finances, and events.

## Features

### 🏠 Family Members Management
- Add, edit, and remove family members
- Profile pictures with camera/photo library integration
- Role-based categorization (Father, Mother, Child, Grandparent, etc.)
- Age tracking and member information

### 💰 Income & Expense Tracker
- Add monthly income sources (salary, business, freelance, etc.)
- Categorize expenses (food, utilities, education, transportation, etc.)
- Real-time balance calculation
- Monthly financial overview
- Visual charts and graphs for financial insights

### 📅 Events Management
- Add family events (birthdays, weddings, trips, anniversaries, etc.)
- Event photos and descriptions
- Date-based organization
- Upcoming vs. past events filtering
- Event type categorization

### 📊 Dashboard
- Monthly financial summary
- Family member count
- Upcoming events overview
- Interactive charts and graphs
- Pull-to-refresh functionality

### 🔧 Additional Features
- Local data storage using AsyncStorage
- Modern, clean UI with Material Design
- Responsive design for all screen sizes
- Search and filtering capabilities
- Data export and backup options

## Tech Stack

- **React Native** - Cross-platform mobile development
- **Expo** - Development platform and tools
- **React Navigation** - Navigation between screens
- **React Native Paper** - Material Design components
- **AsyncStorage** - Local data persistence
- **React Native Chart Kit** - Charts and graphs
- **Expo Image Picker** - Camera and photo library integration
- **Vector Icons** - Icon library

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- Expo CLI
- iOS Simulator (for iOS development) or Android Emulator

### Setup Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd family-manager
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start the development server**
   ```bash
   npm start
   # or
   expo start
   ```

4. **Run on device/simulator**
   - Press `i` for iOS simulator
   - Press `a` for Android emulator
   - Scan QR code with Expo Go app on your phone

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── MemberCard.js   # Family member display card
│   ├── FinanceCard.js  # Income/expense display card
│   └── EventCard.js    # Event display card
├── screens/            # Main app screens
│   ├── DashboardScreen.js    # Home dashboard
│   ├── MembersScreen.js      # Family members list
│   ├── FinanceScreen.js      # Income/expense management
│   ├── EventsScreen.js       # Events management
│   ├── ProfileScreen.js      # Settings and profile
│   ├── AddMemberScreen.js    # Add/edit family member
│   ├── AddExpenseScreen.js   # Add new expense
│   ├── AddIncomeScreen.js    # Add new income
│   └── AddEventScreen.js     # Add/edit event
└── utils/              # Utility functions
    └── storage.js      # AsyncStorage operations
```

## Usage Guide

### Adding Family Members
1. Navigate to the Members tab
2. Tap the + FAB button
3. Fill in name, age, and select role
4. Add a profile photo (optional)
5. Save the member

### Managing Finances
1. Go to the Finance tab
2. Choose between Overview, Income, or Expenses
3. Tap + to add new income or expense
4. Select category and enter amount
5. Add optional description

### Creating Events
1. Navigate to the Events tab
2. Tap the + FAB button
3. Enter event title and select type
4. Choose event date
5. Add description and photo (optional)
6. Save the event

### Dashboard Overview
- View monthly financial summary
- See upcoming events
- Check family member count
- Analyze expense categories with charts

## Data Storage

The app currently uses AsyncStorage for local data persistence. All data is stored locally on the device:

- **Family Members**: Names, ages, roles, photos
- **Income**: Amounts, categories, dates, descriptions
- **Expenses**: Amounts, categories, dates, descriptions  
- **Events**: Titles, types, dates, descriptions, photos

## Future Enhancements

- [ ] Backend integration (Node.js + MongoDB)
- [ ] Cloud data synchronization
- [ ] Push notifications for events
- [ ] Family sharing and collaboration
- [ ] Advanced financial analytics
- [ ] Calendar integration
- [ ] Export to PDF/Excel
- [ ] Multi-language support
- [ ] Dark mode theme
- [ ] Offline mode improvements

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation

## Screenshots

*Screenshots would be added here showing the app interface*

---

Built with ❤️ using React Native and Expo
