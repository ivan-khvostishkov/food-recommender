# Food Recommender by NoSocial.Net

**Food Recommender by NoSocial.Net** is a generative AI approach to a balanced diet. The intelligent app that tells you what to buy in a grocery store when you don't know what to buy.

[https://food.nosocial.net/](https://food.nosocial.net/)

## Screenshots

Taken by `scripts/screenshots.js` in the Deploy workflow, which commits them here after each build.

<!-- screenshots:start -->
<table>
  <tr>
    <td><img src="screenshots/main-swipe-interface.png" width="250" alt="Main Swipe Interface"><br><em>Main Swipe Interface</em></td>
    <td><img src="screenshots/search-and-database.png" width="250" alt="Search and Database"><br><em>Search and Database</em></td>
    <td><img src="screenshots/shopping-list.png" width="250" alt="Shopping List"><br><em>Shopping List</em></td>
  </tr>
  <tr>
    <td><img src="screenshots/cleaning-list.png" width="250" alt="Spotless Shift (/?cleaning)"><br><em>Spotless Shift (/?cleaning)</em></td>
    <td><img src="screenshots/cooking-list.png" width="250" alt="Mise en Place (/?cooking)"><br><em>Mise en Place (/?cooking)</em></td>
  </tr>
</table>
<!-- screenshots:end -->

## Features

### 🍎 Smart Food Discovery
- **Swipe Interface**: Tinder-like swipe gestures for food recommendations
- **Seasonal Awareness**: Displays seasonal foods with month indicators
- **Comprehensive Database**: 500+ food items including HICP monitored categories
- **Forget System**: Temporarily hide rejected items for 30 days

### 🛒 Shopping List Management
- **One-Touch Adding**: Add items to shopping list with right swipe or green button
- **Visual Cart Counter**: Real-time shopping list count in header
- **Strike-Through Items**: Tap item names to mark as collected with cross-through effect
- **Easy Removal**: Delete items from shopping list with trash button
- **Persistent Storage**: Shopping list saved locally across sessions

### 🔍 Advanced Search & Customization
- **Real-time Search**: Find specific foods instantly
- **Custom Items**: Add your own food items to the database
- **Item Management**: Delete unwanted items from the food database
- **Smart Filtering**: Search results update as you type

### 📱 Mobile-First Design
- **Touch Gestures**: Swipe left (reject), right (accept), down (rotate)
- **Responsive Layout**: Optimized for mobile and desktop
- **Intuitive Controls**: Action buttons for non-touch interactions
- **Text Selection**: Double-tap or long-press to select food names

### ⚙️ User Preferences
- **Skip Confirmations**: "Don't ask again" options for faster workflow
- **Data Reset**: Complete app reset functionality
- **Local Storage**: All preferences saved locally
- **Privacy First**: No data sent to external servers

## Preset Lists

Besides food, two prebuilt lists open from the address bar, each with its own shopping list and storage:

- [food.nosocial.net/?cleaning](https://food.nosocial.net/?cleaning) — **Spotless Shift**: professional cleaning, laundry and hand care
- [food.nosocial.net/?cooking](https://food.nosocial.net/?cooking) — **Mise en Place**: professional kitchen equipment, with a small dishwasher-safe gastronorm set that covers every common size and height (search `#gn`; oven-safe items are GN 2/3 or smaller)

Any other name, e.g. `/?garden`, opens an empty list of your own.

## How to Use

1. **Swipe or tap** to interact with food recommendations:
   - ➡️ Right swipe/green button: Add to shopping list
   - ⬅️ Left swipe/red button: Forget for 30 days
   - 🔄 Down swipe/rotate button: Get new recommendation

2. **Search** for specific items using the magnifying glass icon

3. **View shopping list** using the cart icon

4. **Customize** by adding or removing items from the database

## Technical Details

- **Frontend**: Vanilla JavaScript, HTML5, CSS3
- **Storage**: Browser LocalStorage
- **Deployment**: AWS S3 Static Website
- **Mobile Support**: Touch gestures, responsive design

## Support
For help and support contact [food@nosocial.net](mailto:food@nosocial.net).

## Changelog
See [CHANGELOG.md](CHANGELOG.md) for version history.
