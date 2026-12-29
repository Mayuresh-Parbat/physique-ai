import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Brain,
  Calculator,
  Check,
  ChevronRight,
  Clock3,
  Droplets,
  Flame,
  Leaf,
  RefreshCw,
  Sparkles,
  Target,
  Utensils,
} from "lucide-react";


function DietPlan() {
  /* =========================================================
     USER INPUTS
  ========================================================= */

  const [weight, setWeight] = useState(76);
  const [height, setHeight] = useState(175);
  const [age, setAge] = useState(21);

  const [gender, setGender] = useState("Male");

  const [activity, setActivity] = useState(
    "Moderately Active"
  );

  const [goal, setGoal] = useState("Muscle Gain");

  const [diet, setDiet] = useState("Vegetarian");

  const [mealsPerDay, setMealsPerDay] = useState(4);

  const [budget, setBudget] = useState("Moderate");

  const [cookingTime, setCookingTime] = useState(
    "30 minutes"
  );

  const [avoidFoods, setAvoidFoods] = useState("");

  const [generated, setGenerated] = useState(true);

  const [completedMeals, setCompletedMeals] = useState({});


  /* =========================================================
     CALCULATIONS
  ========================================================= */

  const activityMultiplier = {
    Sedentary: 1.2,
    "Lightly Active": 1.375,
    "Moderately Active": 1.55,
    "Very Active": 1.725,
    "Extremely Active": 1.9,
  };

  const safeWeight = Math.max(
    30,
    Number(weight) || 30
  );

  const safeHeight = Math.max(
    120,
    Number(height) || 120
  );

  const safeAge = Math.max(
    15,
    Number(age) || 15
  );


  const bmr = useMemo(() => {
    const base =
      10 * safeWeight +
      6.25 * safeHeight -
      5 * safeAge;

    return Math.round(
      gender === "Male"
        ? base + 5
        : base - 161
    );
  }, [
    safeWeight,
    safeHeight,
    safeAge,
    gender,
  ]);


  const maintenanceCalories = Math.round(
    bmr *
      (activityMultiplier[activity] || 1.55)
  );


  const targetCalories = useMemo(() => {
    if (goal === "Muscle Gain") {
      return Math.round(
        maintenanceCalories + 250
      );
    }

    if (goal === "Fat Loss") {
      return Math.round(
        maintenanceCalories - 400
      );
    }

    return maintenanceCalories;
  }, [
    maintenanceCalories,
    goal,
  ]);


  const protein = useMemo(() => {
    if (goal === "Muscle Gain") {
      return Math.round(safeWeight * 1.8);
    }

    if (goal === "Fat Loss") {
      return Math.round(safeWeight * 2);
    }

    return Math.round(safeWeight * 1.6);
  }, [
    safeWeight,
    goal,
  ]);


  const fat = Math.round(
    (targetCalories * 0.27) / 9
  );


  const carbs = Math.max(
    0,
    Math.round(
      (targetCalories -
        protein * 4 -
        fat * 9) /
        4
    )
  );


  const water = Math.round(
    safeWeight * 35
  );


  /* =========================================================
     MEAL DATABASE
  ========================================================= */

  const mealDatabase = {
    Vegetarian: {
      breakfast: [
        {
          name: "Protein Oats Bowl",
          foods: [
            "60g oats",
            "250ml milk",
            "Greek yogurt",
            "Chia seeds",
            "Almonds",
          ],
          calories: 520,
          protein: 28,
          carbs: 58,
          fats: 19,
        },
        {
          name: "Paneer Egg Breakfast",
          foods: [
            "2 eggs",
            "100g paneer",
            "2 whole wheat toast",
            "Vegetables",
          ],
          calories: 560,
          protein: 35,
          carbs: 42,
          fats: 26,
        },
        {
          name: "High-Protein Poha",
          foods: [
            "Poha",
            "Peanuts",
            "Greek yogurt",
            "Vegetables",
            "2 eggs",
          ],
          calories: 480,
          protein: 25,
          carbs: 62,
          fats: 15,
        },
      ],

      lunch: [
        {
          name: "Paneer Dal Rice Bowl",
          foods: [
            "150g cooked rice",
            "1 bowl dal",
            "120g paneer",
            "Mixed vegetables",
            "Salad",
          ],
          calories: 690,
          protein: 38,
          carbs: 82,
          fats: 23,
        },
        {
          name: "Rajma Paneer Bowl",
          foods: [
            "Rajma",
            "Rice",
            "100g paneer",
            "Cucumber salad",
          ],
          calories: 650,
          protein: 34,
          carbs: 86,
          fats: 18,
        },
        {
          name: "Roti Paneer Plate",
          foods: [
            "3 rotis",
            "Paneer bhurji",
            "Dal",
            "Mixed vegetables",
          ],
          calories: 670,
          protein: 37,
          carbs: 74,
          fats: 22,
        },
      ],
