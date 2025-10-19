# 🍽️ Smart Meal Planner Website

A modern, responsive web application that helps you discover delicious meals based on the ingredients you have available in your kitchen.

## ✨ Features

- **Ingredient Input**: Add ingredients by typing or using quick-add buttons
- **Smart Suggestions**: Get meal recommendations based on your available ingredients
- **Recipe Database**: 15+ popular recipes with difficulty ratings
- **Match Percentage**: See how well your ingredients match each recipe
- **Missing Ingredients**: Know exactly what you need to buy
- **Save Recipes**: Save your favorite recipes to your device
- **Recipe Management**: View, organize, and manage your saved recipes
- **Export/Import**: Export recipes to JSON files or import from files
- **Persistent Storage**: Recipes saved using browser localStorage
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **Modern UI**: Beautiful gradient design with smooth animations

## 🚀 Quick Start

### Option 1: Simple File Opening
1. Open `meal_planner.html` in your web browser
2. Start adding ingredients and discovering meals!

### Option 2: Local Server (Recommended)
1. Run the local server:
   ```bash
   python3 serve_website.py
   ```
2. Open your browser to `http://localhost:8000/meal_planner.html`

## 📁 Files Structure

```
meal_planner/
├── meal_planner.html          # Main HTML file
├── meal_planner.css          # Styling and responsive design
├── meal_planner.js           # JavaScript functionality
├── serve_website.py          # Local development server
└── MEAL_PLANNER_README.md    # This documentation
```

## 🎯 How to Use

### 1. Add Ingredients
- **Type ingredients**: Use the input field to type any ingredient
- **Quick Add**: Click on common ingredients like "chicken", "rice", "tomatoes"
- **Remove ingredients**: Click the ❌ button on any ingredient tag

### 2. Find Meals
- Click the "Find Meals" button to get suggestions
- View recipes sorted by match percentage
- See which ingredients you have and what you need

### 3. Recipe Information
Each meal suggestion shows:
- **Recipe name and type** (Main Course, Breakfast, etc.)
- **Your available ingredients** ✅
- **Missing ingredients** 🛒
- **Difficulty rating** (1-5 stars)
- **Match percentage** (how well your ingredients match)
- **Description** of the dish
- **Save Recipe button** 💾 (save to your device)

### 4. Save and Manage Recipes
- **Save Recipes**: Click "Save Recipe" on any meal card
- **View Saved**: Click "Saved Recipes" to see all your saved recipes
- **Remove Recipes**: Remove recipes from your saved collection
- **Export Recipes**: Download your saved recipes as a JSON file
- **Import Recipes**: Upload previously exported recipe files

## 🍳 Recipe Database

The website includes 15+ popular recipes:

### Main Courses
- Chicken Stir Fry
- Spaghetti Carbonara
- Beef Tacos
- Pasta with Tomato Sauce
- Chicken and Rice
- Fish and Chips
- Beef Stew
- Fried Rice

### Breakfast
- Scrambled Eggs
- Pancakes

### Salads
- Grilled Chicken Salad
- Caesar Salad

### Soups
- Vegetable Soup
- Chicken Noodle Soup

### Lunch
- Grilled Cheese Sandwich

## 🎨 Design Features

### Visual Design
- **Gradient Background**: Beautiful purple-blue gradient
- **Glass Morphism**: Frosted glass effect on cards
- **Smooth Animations**: Hover effects and transitions
- **Color Coding**: Green for available ingredients, red for missing ones
- **Icons**: Font Awesome icons throughout the interface

### Responsive Layout
- **Desktop**: Two-column layout with ingredient input and meal suggestions
- **Tablet**: Stacked layout with full-width sections
- **Mobile**: Optimized for touch interaction with larger buttons

### User Experience
- **Real-time Updates**: Instant feedback when adding/removing ingredients
- **Smart Suggestions**: Only shows meals with 50%+ ingredient match
- **Quick Actions**: One-click ingredient addition
- **Visual Feedback**: Clear indication of what you have vs. what you need
- **Save Functionality**: One-click recipe saving with visual feedback
- **Persistent Storage**: Recipes saved automatically to your device
- **Export/Import**: Easy backup and sharing of recipe collections

## 🔧 Technical Details

### Frontend Technologies
- **HTML5**: Semantic structure with accessibility features
- **CSS3**: Modern styling with flexbox, grid, and animations
- **Vanilla JavaScript**: No external dependencies, pure ES6+
- **Font Awesome**: Professional icons

### Key JavaScript Features
- **Class-based Architecture**: Clean, maintainable code structure
- **Event Handling**: Responsive user interactions
- **Algorithm**: Smart matching based on ingredient availability
- **Dynamic Content**: Real-time DOM updates

### Browser Compatibility
- ✅ Chrome 60+
- ✅ Firefox 55+
- ✅ Safari 12+
- ✅ Edge 79+

## 🚀 Deployment Options

### 1. Static Hosting
Upload the files to any static hosting service:
- **Netlify**: Drag and drop the files
- **Vercel**: Connect your GitHub repository
- **GitHub Pages**: Push to a GitHub repository
- **AWS S3**: Upload to an S3 bucket with static hosting

### 2. Local Development
Use the included Python server for local development:
```bash
python3 serve_website.py
```

### 3. Custom Server
The website works with any web server that serves static files.

## 🎯 Future Enhancements

### Potential Features
- **User Accounts**: Save favorite recipes and ingredient lists
- **Recipe Import**: Add your own recipes
- **Nutritional Info**: Calories and nutritional data
- **Shopping Lists**: Generate shopping lists for missing ingredients
- **Meal Planning**: Plan meals for the week
- **Dietary Restrictions**: Filter by dietary preferences
- **Cooking Instructions**: Step-by-step cooking guides
- **Photo Gallery**: Recipe photos and user uploads

### Technical Improvements
- **Backend API**: Connect to a recipe database
- **Search Functionality**: Search recipes by name or ingredients
- **Favorites System**: Save and organize favorite recipes
- **Social Features**: Share recipes with friends
- **Offline Support**: Progressive Web App features

## 🐛 Troubleshooting

### Common Issues
1. **Ingredients not adding**: Make sure to click "Add" or press Enter
2. **No meal suggestions**: Try adding more ingredients
3. **Styling issues**: Ensure all CSS files are loaded properly
4. **JavaScript errors**: Check browser console for errors

### Browser Requirements
- Enable JavaScript
- Allow local file access (for file:// protocol)
- Use a modern browser for best experience

## 📱 Mobile Usage

The website is fully responsive and works great on mobile devices:
- **Touch-friendly**: Large buttons and touch targets
- **Swipe gestures**: Easy ingredient management
- **Portrait/landscape**: Adapts to device orientation
- **Fast loading**: Optimized for mobile networks

## 🎨 Customization

### Styling
Edit `meal_planner.css` to customize:
- Colors and gradients
- Fonts and typography
- Layout and spacing
- Animations and transitions

### Functionality
Modify `meal_planner.js` to:
- Add new recipes
- Change matching algorithm
- Add new features
- Integrate with APIs

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Feel free to contribute by:
- Adding new recipes
- Improving the UI/UX
- Adding new features
- Fixing bugs
- Improving documentation

## 📞 Support

If you encounter any issues or have suggestions:
1. Check the troubleshooting section
2. Review the browser console for errors
3. Ensure all files are in the same directory
4. Try using the local server instead of opening files directly

---

**Enjoy cooking with your Smart Meal Planner! 🍽️✨**


