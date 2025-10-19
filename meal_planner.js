// Meal Planner JavaScript
class MealPlanner {
    constructor() {
        this.selectedIngredients = new Set();
        this.recipes = this.initializeRecipes();
        this.savedRecipes = this.loadSavedRecipes();
        this.quickAddIngredients = [
            'chicken', 'beef', 'pork', 'fish', 'eggs', 'milk', 'cheese', 'butter',
            'rice', 'pasta', 'bread', 'potatoes', 'onions', 'garlic', 'tomatoes',
            'carrots', 'broccoli', 'spinach', 'lettuce', 'bell peppers', 'mushrooms',
            'olive oil', 'salt', 'pepper', 'flour', 'sugar', 'lemon', 'lime'
        ];
        
        this.initializeEventListeners();
        this.populateQuickAddButtons();
    }

    initializeRecipes() {
        return [
            {
                name: "Chicken Stir Fry",
                type: "Main Course",
                ingredients: ["chicken", "rice", "bell peppers", "onions", "garlic", "soy sauce"],
                missing: [],
                description: "A quick and healthy stir fry with tender chicken and fresh vegetables over rice.",
                difficulty: 2
            },
            {
                name: "Spaghetti Carbonara",
                type: "Main Course",
                ingredients: ["pasta", "eggs", "cheese", "bacon", "garlic", "black pepper"],
                missing: ["bacon"],
                description: "Classic Italian pasta dish with creamy egg and cheese sauce.",
                difficulty: 3
            },
            {
                name: "Grilled Chicken Salad",
                type: "Salad",
                ingredients: ["chicken", "lettuce", "tomatoes", "cucumber", "olive oil", "lemon"],
                missing: ["cucumber"],
                description: "Fresh and light salad with grilled chicken and homemade dressing.",
                difficulty: 1
            },
            {
                name: "Beef Tacos",
                type: "Main Course",
                ingredients: ["beef", "tortillas", "onions", "garlic", "cheese", "lettuce", "tomatoes"],
                missing: ["tortillas"],
                description: "Flavorful ground beef tacos with fresh toppings.",
                difficulty: 2
            },
            {
                name: "Scrambled Eggs",
                type: "Breakfast",
                ingredients: ["eggs", "butter", "salt", "pepper"],
                missing: [],
                description: "Simple and delicious scrambled eggs, perfect for breakfast.",
                difficulty: 1
            },
            {
                name: "Pasta with Tomato Sauce",
                type: "Main Course",
                ingredients: ["pasta", "tomatoes", "garlic", "onions", "olive oil", "basil"],
                missing: ["basil"],
                description: "Simple pasta with homemade tomato sauce.",
                difficulty: 2
            },
            {
                name: "Chicken and Rice",
                type: "Main Course",
                ingredients: ["chicken", "rice", "onions", "garlic", "salt", "pepper"],
                missing: [],
                description: "Comforting one-pot meal with seasoned chicken and rice.",
                difficulty: 1
            },
            {
                name: "Fish and Chips",
                type: "Main Course",
                ingredients: ["fish", "potatoes", "flour", "oil", "salt", "pepper"],
                missing: ["oil"],
                description: "Classic British dish with crispy fish and golden fries.",
                difficulty: 3
            },
            {
                name: "Vegetable Soup",
                type: "Soup",
                ingredients: ["carrots", "onions", "garlic", "potatoes", "vegetable broth", "salt", "pepper"],
                missing: ["vegetable broth"],
                description: "Hearty and nutritious vegetable soup, perfect for any season.",
                difficulty: 2
            },
            {
                name: "Pancakes",
                type: "Breakfast",
                ingredients: ["flour", "eggs", "milk", "butter", "sugar", "baking powder"],
                missing: ["baking powder"],
                description: "Fluffy and delicious pancakes for a perfect breakfast.",
                difficulty: 2
            },
            {
                name: "Chicken Noodle Soup",
                type: "Soup",
                ingredients: ["chicken", "noodles", "carrots", "onions", "celery", "chicken broth"],
                missing: ["noodles", "celery", "chicken broth"],
                description: "Comforting soup with tender chicken and vegetables.",
                difficulty: 2
            },
            {
                name: "Grilled Cheese Sandwich",
                type: "Lunch",
                ingredients: ["bread", "cheese", "butter"],
                missing: [],
                description: "Classic grilled cheese sandwich, crispy on the outside and gooey inside.",
                difficulty: 1
            },
            {
                name: "Beef Stew",
                type: "Main Course",
                ingredients: ["beef", "potatoes", "carrots", "onions", "garlic", "beef broth"],
                missing: ["beef broth"],
                description: "Hearty beef stew with vegetables, perfect for cold days.",
                difficulty: 3
            },
            {
                name: "Caesar Salad",
                type: "Salad",
                ingredients: ["lettuce", "cheese", "croutons", "lemon", "garlic", "olive oil"],
                missing: ["croutons"],
                description: "Classic Caesar salad with crisp lettuce and tangy dressing.",
                difficulty: 2
            },
            {
                name: "Fried Rice",
                type: "Main Course",
                ingredients: ["rice", "eggs", "onions", "garlic", "soy sauce", "oil"],
                missing: ["soy sauce", "oil"],
                description: "Quick and easy fried rice with eggs and vegetables.",
                difficulty: 2
            }
        ];
    }

    initializeEventListeners() {
        const ingredientInput = document.getElementById('ingredientInput');
        const addButton = document.getElementById('addIngredient');
        const findMealsButton = document.getElementById('findMeals');

        // Add ingredient on button click
        addButton.addEventListener('click', () => this.addIngredient());

        // Add ingredient on Enter key press
        ingredientInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.addIngredient();
            }
        });

        // Find meals button
        findMealsButton.addEventListener('click', () => this.findMeals());

        // View saved recipes button
        document.getElementById('viewSaved').addEventListener('click', () => this.showSavedRecipes());

        // Modal close button
        document.querySelector('.close-modal').addEventListener('click', () => this.closeModal());

        // Export recipes button
        document.getElementById('exportRecipes').addEventListener('click', () => this.exportRecipes());

        // Import recipes button
        document.getElementById('importRecipes').addEventListener('click', () => document.getElementById('importFile').click());
        document.getElementById('importFile').addEventListener('change', (e) => this.importRecipes(e));

        // Close modal when clicking outside
        document.getElementById('savedRecipesModal').addEventListener('click', (e) => {
            if (e.target.id === 'savedRecipesModal') {
                this.closeModal();
            }
        });

        // Update find meals button state
        this.updateFindMealsButton();
    }

    populateQuickAddButtons() {
        const quickAddContainer = document.getElementById('quickAddButtons');
        quickAddContainer.innerHTML = '';

        this.quickAddIngredients.forEach(ingredient => {
            const button = document.createElement('button');
            button.className = 'quick-add-btn';
            button.textContent = ingredient;
            button.addEventListener('click', () => {
                document.getElementById('ingredientInput').value = ingredient;
                this.addIngredient();
            });
            quickAddContainer.appendChild(button);
        });
    }

    addIngredient() {
        const input = document.getElementById('ingredientInput');
        const ingredient = input.value.trim().toLowerCase();

        if (ingredient && !this.selectedIngredients.has(ingredient)) {
            this.selectedIngredients.add(ingredient);
            this.updateIngredientList();
            this.updateFindMealsButton();
            input.value = '';
            input.focus();
        }
    }

    removeIngredient(ingredient) {
        this.selectedIngredients.delete(ingredient);
        this.updateIngredientList();
        this.updateFindMealsButton();
    }

    updateIngredientList() {
        const ingredientList = document.getElementById('ingredientList');
        
        if (this.selectedIngredients.size === 0) {
            ingredientList.innerHTML = '<p class="no-ingredients">No ingredients added yet. Start typing above!</p>';
            return;
        }

        ingredientList.innerHTML = '';
        this.selectedIngredients.forEach(ingredient => {
            const tag = document.createElement('div');
            tag.className = 'ingredient-tag';
            tag.innerHTML = `
                ${ingredient}
                <button class="remove-btn" onclick="mealPlanner.removeIngredient('${ingredient}')">
                    <i class="fas fa-times"></i>
                </button>
            `;
            ingredientList.appendChild(tag);
        });
    }

    updateFindMealsButton() {
        const findMealsButton = document.getElementById('findMeals');
        findMealsButton.disabled = this.selectedIngredients.size === 0;
    }

    findMeals() {
        const results = this.getMealSuggestions();
        this.displayMealResults(results);
    }

    getMealSuggestions() {
        const suggestions = [];
        
        this.recipes.forEach(recipe => {
            const availableIngredients = recipe.ingredients.filter(ingredient => 
                this.selectedIngredients.has(ingredient)
            );
            
            const missingIngredients = recipe.ingredients.filter(ingredient => 
                !this.selectedIngredients.has(ingredient)
            );

            // Calculate match percentage
            const matchPercentage = (availableIngredients.length / recipe.ingredients.length) * 100;
            
            // Only suggest meals with at least 50% of ingredients available
            if (matchPercentage >= 50) {
                suggestions.push({
                    ...recipe,
                    availableIngredients,
                    missingIngredients,
                    matchPercentage: Math.round(matchPercentage)
                });
            }
        });

        // Sort by match percentage (highest first)
        return suggestions.sort((a, b) => b.matchPercentage - a.matchPercentage);
    }

    displayMealResults(suggestions) {
        const resultsContainer = document.getElementById('mealResults');
        
        if (suggestions.length === 0) {
            resultsContainer.innerHTML = `
                <div class="welcome-message">
                    <i class="fas fa-search"></i>
                    <p>No meals found with your current ingredients. Try adding more ingredients!</p>
                </div>
            `;
            return;
        }

        resultsContainer.innerHTML = '';
        
        suggestions.forEach(meal => {
            const mealCard = document.createElement('div');
            mealCard.className = 'meal-card';
            
            const difficultyStars = '★'.repeat(meal.difficulty) + '☆'.repeat(5 - meal.difficulty);
            
            const isSaved = this.isRecipeSaved(meal.name);
            
            mealCard.innerHTML = `
                <div class="meal-type">${meal.type}</div>
                <h3>${meal.name}</h3>
                <div class="ingredients-used">
                    <i class="fas fa-check-circle"></i> 
                    You have: ${meal.availableIngredients.join(', ')}
                </div>
                ${meal.missingIngredients.length > 0 ? `
                    <div class="missing-ingredients">
                        <i class="fas fa-shopping-cart"></i> 
                        Need: ${meal.missingIngredients.join(', ')}
                    </div>
                ` : ''}
                <div class="description">${meal.description}</div>
                <div class="meal-card-actions">
                    <div class="difficulty">
                        <span>Difficulty:</span>
                        <span class="difficulty-stars">${difficultyStars}</span>
                        <span>(${meal.matchPercentage}% match)</span>
                    </div>
                    <button class="btn btn-save btn-small ${isSaved ? 'saved' : ''}" 
                            onclick="mealPlanner.toggleSaveRecipe('${meal.name}')">
                        <i class="fas fa-${isSaved ? 'bookmark' : 'bookmark'}"></i>
                        ${isSaved ? 'Saved' : 'Save Recipe'}
                    </button>
                </div>
            `;
            
            resultsContainer.appendChild(mealCard);
        });
    }

    // Saved Recipes Functionality
    loadSavedRecipes() {
        const saved = localStorage.getItem('mealPlanner_savedRecipes');
        return saved ? JSON.parse(saved) : [];
    }

    saveRecipesToStorage() {
        localStorage.setItem('mealPlanner_savedRecipes', JSON.stringify(this.savedRecipes));
    }

    isRecipeSaved(recipeName) {
        return this.savedRecipes.some(recipe => recipe.name === recipeName);
    }

    toggleSaveRecipe(recipeName) {
        const existingIndex = this.savedRecipes.findIndex(recipe => recipe.name === recipeName);
        
        if (existingIndex > -1) {
            // Remove from saved recipes
            this.savedRecipes.splice(existingIndex, 1);
        } else {
            // Add to saved recipes
            const recipe = this.recipes.find(r => r.name === recipeName);
            if (recipe) {
                this.savedRecipes.push({
                    ...recipe,
                    savedDate: new Date().toISOString(),
                    id: Date.now() + Math.random()
                });
            }
        }
        
        this.saveRecipesToStorage();
        this.findMeals(); // Refresh the meal display
    }

    showSavedRecipes() {
        const modal = document.getElementById('savedRecipesModal');
        modal.style.display = 'block';
        this.displaySavedRecipes();
    }

    closeModal() {
        const modal = document.getElementById('savedRecipesModal');
        modal.style.display = 'none';
    }

    displaySavedRecipes() {
        const container = document.getElementById('savedRecipesList');
        
        if (this.savedRecipes.length === 0) {
            container.innerHTML = `
                <div class="no-saved-recipes">
                    <i class="fas fa-bookmark"></i>
                    <p>No saved recipes yet. Save some recipes to see them here!</p>
                </div>
            `;
            return;
        }

        container.innerHTML = '';
        
        this.savedRecipes.forEach(recipe => {
            const recipeItem = document.createElement('div');
            recipeItem.className = 'saved-recipe-item';
            
            const savedDate = new Date(recipe.savedDate).toLocaleDateString();
            
            recipeItem.innerHTML = `
                <div class="saved-recipe-header">
                    <h3 class="saved-recipe-name">${recipe.name}</h3>
                    <span class="saved-recipe-date">Saved on ${savedDate}</span>
                </div>
                <div class="saved-recipe-details">
                    <div class="meal-type">${recipe.type}</div>
                    <div class="description">${recipe.description}</div>
                    <div class="ingredients-list">
                        <strong>Ingredients:</strong> ${recipe.ingredients.join(', ')}
                    </div>
                    <div class="difficulty">
                        <span>Difficulty:</span>
                        <span class="difficulty-stars">${'★'.repeat(recipe.difficulty)}${'☆'.repeat(5 - recipe.difficulty)}</span>
                    </div>
                </div>
                <div class="saved-recipe-actions">
                    <button class="btn btn-save btn-small" onclick="mealPlanner.toggleSaveRecipe('${recipe.name}')">
                        <i class="fas fa-trash"></i> Remove
                    </button>
                </div>
            `;
            
            container.appendChild(recipeItem);
        });
    }

    exportRecipes() {
        if (this.savedRecipes.length === 0) {
            alert('No saved recipes to export!');
            return;
        }

        const dataStr = JSON.stringify(this.savedRecipes, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        
        const link = document.createElement('a');
        link.href = URL.createObjectURL(dataBlob);
        link.download = `saved-recipes-${new Date().toISOString().split('T')[0]}.json`;
        link.click();
    }

    importRecipes(event) {
        const file = event.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const importedRecipes = JSON.parse(e.target.result);
                if (Array.isArray(importedRecipes)) {
                    this.savedRecipes = [...this.savedRecipes, ...importedRecipes];
                    this.saveRecipesToStorage();
                    this.displaySavedRecipes();
                    alert(`Successfully imported ${importedRecipes.length} recipes!`);
                } else {
                    alert('Invalid file format!');
                }
            } catch (error) {
                alert('Error importing recipes: ' + error.message);
            }
        };
        reader.readAsText(file);
        
        // Reset file input
        event.target.value = '';
    }
}

// AI Chatbot Class
class AIChatbot {
    constructor(mealPlanner) {
        this.mealPlanner = mealPlanner;
        this.isOpen = false;
        this.conversationHistory = [];
        this.initializeChatbot();
    }

    initializeChatbot() {
        // Get DOM elements
        this.chatToggle = document.getElementById('chatToggle');
        this.chatInterface = document.getElementById('chatInterface');
        this.chatClose = document.getElementById('chatClose');
        this.chatInput = document.getElementById('chatInput');
        this.chatSend = document.getElementById('chatSend');
        this.chatMessages = document.getElementById('chatMessages');
        this.suggestionButtons = document.querySelectorAll('.suggestion-btn');

        // Add event listeners
        this.chatToggle.addEventListener('click', () => this.toggleChat());
        this.chatClose.addEventListener('click', () => this.closeChat());
        this.chatSend.addEventListener('click', () => this.sendMessage());
        this.chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.sendMessage();
            }
        });

        // Suggestion buttons
        this.suggestionButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const suggestion = e.target.getAttribute('data-suggestion');
                this.chatInput.value = suggestion;
                this.sendMessage();
            });
        });
    }

    toggleChat() {
        if (this.isOpen) {
            this.closeChat();
        } else {
            this.openChat();
        }
    }

    openChat() {
        this.chatInterface.classList.add('open');
        this.isOpen = true;
        this.chatInput.focus();
    }

    closeChat() {
        this.chatInterface.classList.remove('open');
        this.isOpen = false;
    }

    sendMessage() {
        const message = this.chatInput.value.trim();
        if (!message) return;

        // Add user message to chat
        this.addMessage(message, 'user');
        this.chatInput.value = '';

        // Add to conversation history
        this.conversationHistory.push({ role: 'user', content: message });

        // Show typing indicator
        this.showTypingIndicator();

        // Generate AI response
        setTimeout(() => {
            this.hideTypingIndicator();
            const response = this.generateAIResponse(message);
            this.addMessage(response, 'bot');
            this.conversationHistory.push({ role: 'assistant', content: response });
        }, 1000 + Math.random() * 1000); // Random delay between 1-2 seconds
    }

    addMessage(content, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `chat-message ${sender}-message`;

        const avatar = document.createElement('div');
        avatar.className = 'message-avatar';
        avatar.innerHTML = sender === 'user' ? '<i class="fas fa-user"></i>' : '<i class="fas fa-robot"></i>';

        const messageContent = document.createElement('div');
        messageContent.className = 'message-content';
        messageContent.innerHTML = this.formatMessage(content);

        messageDiv.appendChild(avatar);
        messageDiv.appendChild(messageContent);
        this.chatMessages.appendChild(messageDiv);

        // Scroll to bottom
        this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
    }

    formatMessage(content) {
        // Convert line breaks to HTML
        return content.replace(/\n/g, '<br>');
    }

    showTypingIndicator() {
        const typingDiv = document.createElement('div');
        typingDiv.className = 'chat-message bot-message typing-message';
        typingDiv.innerHTML = `
            <div class="message-avatar">
                <i class="fas fa-robot"></i>
            </div>
            <div class="typing-indicator">
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
            </div>
        `;
        this.chatMessages.appendChild(typingDiv);
        this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
    }

    hideTypingIndicator() {
        const typingMessage = this.chatMessages.querySelector('.typing-message');
        if (typingMessage) {
            typingMessage.remove();
        }
    }

    generateAIResponse(userMessage) {
        const message = userMessage.toLowerCase();
        
        // Recipe suggestions based on ingredients
        if (message.includes('what can i make') || message.includes('recipe') || message.includes('cook')) {
            const ingredients = this.mealPlanner.selectedIngredients;
            if (ingredients.size > 0) {
                const ingredientList = Array.from(ingredients).join(', ');
                const suggestions = this.mealPlanner.getMealSuggestions();
                
                if (suggestions.length > 0) {
                    let response = `Based on your ingredients (${ingredientList}), here are some great options:\n\n`;
                    suggestions.slice(0, 3).forEach((meal, index) => {
                        response += `${index + 1}. **${meal.name}** (${meal.matchPercentage}% match)\n`;
                        response += `   ${meal.description}\n`;
                        if (meal.missingIngredients.length > 0) {
                            response += `   You'll need: ${meal.missingIngredients.join(', ')}\n`;
                        }
                        response += '\n';
                    });
                    return response;
                } else {
                    return `I can see you have ${ingredientList}, but I don't have any recipes that match well. Try adding more ingredients or ask me for cooking tips!`;
                }
            } else {
                return "I'd love to help you find recipes! First, add some ingredients to your list using the ingredient input above, then I can suggest meals you can make.";
            }
        }

        // Cooking tips and techniques
        if (message.includes('tip') || message.includes('how to') || message.includes('technique')) {
            const tips = [
                "**Knife Skills**: Keep your knives sharp! A sharp knife is safer than a dull one. Use a honing steel regularly.",
                "**Seasoning**: Taste as you go! Season your food in layers - start with salt and build from there.",
                "**Heat Control**: Don't overcrowd your pan. Food needs space to brown properly.",
                "**Prep Work**: Mise en place - have everything ready before you start cooking. It makes everything smoother!",
                "**Resting Meat**: Let meat rest after cooking. This allows juices to redistribute for juicier results."
            ];
            return tips[Math.floor(Math.random() * tips.length)];
        }

        // Storage advice
        if (message.includes('store') || message.includes('storage') || message.includes('fresh')) {
            return "**Fresh Vegetable Storage Tips:**\n\n• **Leafy greens**: Wrap in damp paper towels and store in the fridge\n• **Root vegetables**: Store in cool, dark places (not the fridge)\n• **Tomatoes**: Keep at room temperature until ripe, then refrigerate\n• **Herbs**: Stand in water like flowers, or freeze in oil\n• **Onions/Garlic**: Store in a cool, dry, well-ventilated area";
        }

        // Healthy eating advice
        if (message.includes('healthy') || message.includes('nutrition') || message.includes('diet')) {
            return "**Healthy Eating Tips:**\n\n• **Color your plate**: Aim for a rainbow of vegetables\n• **Protein balance**: Include lean proteins like chicken, fish, beans\n• **Whole grains**: Choose brown rice, quinoa, whole wheat pasta\n• **Healthy fats**: Use olive oil, nuts, and avocados\n• **Portion control**: Use your hand as a guide - palm for protein, fist for carbs";
        }

        // Meal planning advice
        if (message.includes('meal plan') || message.includes('planning') || message.includes('prep')) {
            return "**Meal Planning Strategies:**\n\n• **Batch cooking**: Cook large portions and freeze for later\n• **Prep ingredients**: Wash and chop vegetables in advance\n• **Theme nights**: Taco Tuesday, Pasta Wednesday, etc.\n• **Leftover creativity**: Turn last night's chicken into today's salad\n• **Plan for 3-4 days**: Fresh food tastes better than week-old meals";
        }

        // Breakfast ideas
        if (message.includes('breakfast') || message.includes('morning')) {
            return "**Quick & Healthy Breakfast Ideas:**\n\n• **Overnight oats**: Mix oats, milk, and toppings the night before\n• **Smoothie bowls**: Blend frozen fruit with yogurt, top with granola\n• **Avocado toast**: Mash avocado on whole grain bread, add seasonings\n• **Greek yogurt parfait**: Layer yogurt with berries and nuts\n• **Egg muffins**: Bake eggs with vegetables in muffin tins";
        }

        // General cooking encouragement
        if (message.includes('help') || message.includes('beginner') || message.includes('start')) {
            return "**Getting Started in the Kitchen:**\n\n• **Start simple**: Master basic techniques like sautéing and roasting\n• **Read recipes fully** before you begin\n• **Don't be afraid to experiment**: Cooking is creative!\n• **Learn from mistakes**: Every chef burns things sometimes\n• **Practice knife skills**: They're the foundation of good cooking\n\nRemember, even professional chefs started somewhere. You've got this! 🍳";
        }

        // Default responses
        const defaultResponses = [
            "That's a great question! I'm here to help with cooking tips, recipe suggestions, and meal planning advice. What specific area would you like to explore?",
            "I'd love to help you with that! I can assist with recipes, cooking techniques, ingredient storage, or meal planning. What would you like to know more about?",
            "Great question! I'm your AI cooking assistant. I can help you find recipes based on your ingredients, give cooking tips, or help with meal planning. What's on your mind?",
            "I'm here to help make your cooking journey easier! Whether you need recipe ideas, cooking tips, or meal planning advice, just ask. What can I help you with today?"
        ];
        
        return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
    }
}

// Initialize the meal planner when the page loads
let mealPlanner;
let chatbot;
document.addEventListener('DOMContentLoaded', () => {
    mealPlanner = new MealPlanner();
    chatbot = new AIChatbot(mealPlanner);
});


