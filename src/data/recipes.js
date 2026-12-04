const recipes = [
  {
    id: 1,
    name: "Spaghetti and Meatballs",
    category: "Dinner",
    time: 40,
    servings: 4,
    description: "Classic spaghetti with meatballs and tomato sauce.",
    ingredients: [
      "1 lb ground beef",
      "1 lb spaghetti",
      "2 cups marinara sauce",
      "1 egg",
      "1/2 cup breadcrumbs",
      "1/4 cup parmesan cheese"
    ],
    instructions: [
      "Mix ground beef, egg, breadcrumbs, and parmesan.",
      "Shape the mixture into meatballs.",
      "Cook meatballs in a skillet until fully cooked.",
      "Add marinara sauce and simmer.",
      "Cook spaghetti according to package directions.",
      "Serve meatballs and sauce over spaghetti."
    ]
  },
  {
    id: 2,
    name: "Chicken Tacos",
    category: "Dinner",
    time: 25,
    servings: 4,
    description: "Seasoned chicken tacos with fresh toppings.",
    ingredients: [
      "1 lb chicken breast",
      "8 tortillas",
      "2 tbsp taco seasoning",
      "1 cup shredded lettuce",
      "1 cup shredded cheese",
      "1/2 cup salsa"
    ],
    instructions: [
      "Cut chicken into small pieces.",
      "Season chicken with taco seasoning.",
      "Cook chicken in a skillet until fully cooked.",
      "Warm the tortillas.",
      "Fill tortillas with chicken, lettuce, cheese, and salsa."
    ]
  },
  {
    id: 3,
    name: "Chocolate Chip Cookies",
    category: "Dessert",
    time: 30,
    servings: 12,
    description: "Soft chocolate chip cookies.",
    ingredients: [
      "2 cups flour",
      "1 cup butter",
      "1 cup brown sugar",
      "2 eggs",
      "1 tsp baking soda",
      "1 cup chocolate chips"
    ],
    instructions: [
      "Preheat oven to 350 degrees Fahrenheit.",
      "Mix butter, sugar, and eggs.",
      "Add flour and baking soda.",
      "Stir in chocolate chips.",
      "Place spoonfuls of dough on a baking sheet.",
      "Bake for 10 to 12 minutes."
    ]
  },
  {
    id: 4,
    name: "Caesar Salad",
    category: "Lunch",
    time: 15,
    servings: 2,
    description: "A simple salad with romaine and Caesar dressing.",
    ingredients: [
      "1 head romaine lettuce",
      "1/2 cup croutons",
      "1/4 cup parmesan cheese",
      "1/4 cup Caesar dressing"
    ],
    instructions: [
      "Wash and chop the lettuce.",
      "Place lettuce in a large bowl.",
      "Add croutons and parmesan cheese.",
      "Toss with Caesar dressing and serve."
    ]
  },
  {
    id: 5,
    name: "Blueberry Pancakes",
    category: "Breakfast",
    time: 20,
    servings: 4,
    description: "Fluffy pancakes filled with blueberries.",
    ingredients: [
      "2 cups flour",
      "2 tsp baking powder",
      "2 eggs",
      "1 1/2 cups milk",
      "1 cup blueberries",
      "2 tbsp sugar"
    ],
    instructions: [
      "Mix flour, baking powder, and sugar.",
      "Add eggs and milk.",
      "Stir until combined.",
      "Fold in blueberries.",
      "Pour batter onto a heated skillet.",
      "Cook both sides until golden brown."
    ]
  },
  {
    id: 6,
    name: "Grilled Cheese Sandwich",
    category: "Lunch",
    time: 10,
    servings: 1,
    description: "A toasted sandwich with melted cheese.",
    ingredients: [
      "2 slices bread",
      "2 slices cheddar cheese",
      "1 tbsp butter"
    ],
    instructions: [
      "Butter one side of each bread slice.",
      "Place cheese between the bread slices.",
      "Cook in a skillet over medium heat.",
      "Flip and cook until both sides are golden brown."
    ]
  },
  {
    id: 7,
    name: "Chicken Alfredo",
    category: "Dinner",
    time: 35,
    servings: 4,
    description: "Creamy Alfredo pasta with chicken.",
    ingredients: [
      "1 lb chicken breast",
      "1 lb fettuccine",
      "1 cup heavy cream",
      "1 cup parmesan cheese",
      "2 tbsp butter",
      "2 cloves garlic"
    ],
    instructions: [
      "Cook pasta according to package directions.",
      "Cook chicken in a skillet until fully cooked.",
      "Melt butter and add minced garlic.",
      "Add heavy cream and parmesan cheese.",
      "Stir until the sauce thickens.",
      "Combine pasta, chicken, and sauce."
    ]
  },
  {
    id: 8,
    name: "Vegetable Stir Fry",
    category: "Dinner",
    time: 20,
    servings: 3,
    description: "Mixed vegetables cooked in a savory sauce.",
    ingredients: [
      "1 cup broccoli",
      "1 bell pepper",
      "1 carrot",
      "1 cup mushrooms",
      "3 tbsp soy sauce",
      "1 tbsp vegetable oil"
    ],
    instructions: [
      "Chop all vegetables.",
      "Heat oil in a large skillet.",
      "Add vegetables and cook until tender.",
      "Add soy sauce and stir.",
      "Serve warm with rice if desired."
    ]
  },
  {
    id: 9,
    name: "Strawberry Smoothie",
    category: "Breakfast",
    time: 5,
    servings: 2,
    description: "A refreshing strawberry and banana smoothie.",
    ingredients: [
      "1 cup strawberries",
      "1 banana",
      "1 cup milk",
      "1/2 cup yogurt",
      "1 tbsp honey"
    ],
    instructions: [
      "Add all ingredients to a blender.",
      "Blend until smooth.",
      "Pour into glasses and serve."
    ]
  },
  {
    id: 10,
    name: "Homemade Pizza",
    category: "Dinner",
    time: 30,
    servings: 4,
    description: "Homemade pizza with mozzarella and pepperoni.",
    ingredients: [
      "1 prepared pizza dough",
      "1/2 cup pizza sauce",
      "2 cups mozzarella cheese",
      "1/2 cup pepperoni"
    ],
    instructions: [
      "Preheat oven to 425 degrees Fahrenheit.",
      "Roll out the pizza dough.",
      "Spread pizza sauce over the dough.",
      "Add mozzarella cheese and pepperoni.",
      "Bake for 12 to 15 minutes.",
      "Allow pizza to cool slightly before slicing."
    ]
  }
];

export default recipes;