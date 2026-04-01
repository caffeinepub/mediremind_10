import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import {
  Apple,
  Beef,
  CheckCircle2,
  Droplets,
  Fish,
  Flame,
  Leaf,
  Search,
  Star,
  Trash2,
  Wheat,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import AppHeader from "../components/AppHeader";

type NutritionData = {
  foodName: string;
  ingredients: string[];
  quantity: string;
  waterPercent: number;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  fiber: number;
  sugar: number;
  vitamins: { name: string; amount: string; unit: string }[];
  minerals: { name: string; amount: string; unit: string }[];
  healthRating: number;
  confidence: number;
  description: string;
};

type ProteinLogEntry = { date: string; foodName: string; protein: number };

const FOOD_DATABASE: Record<string, NutritionData> = {
  apple: {
    foodName: "Apple",
    ingredients: [
      "Fructose",
      "Dietary fiber",
      "Vitamin C",
      "Potassium",
      "Water",
    ],
    quantity: "1 medium apple (182g)",
    waterPercent: 86,
    calories: 95,
    protein: 0.5,
    carbs: 25,
    fats: 0.3,
    fiber: 4.4,
    sugar: 19,
    vitamins: [
      { name: "Vitamin A", amount: "5", unit: "µg" },
      { name: "Vitamin B", amount: "0.04", unit: "mg" },
      { name: "Vitamin C", amount: "8.4", unit: "mg" },
      { name: "Vitamin D", amount: "0", unit: "µg" },
      { name: "Vitamin E", amount: "0.33", unit: "mg" },
      { name: "Vitamin K", amount: "4", unit: "µg" },
    ],
    minerals: [
      { name: "Calcium", amount: "11", unit: "mg" },
      { name: "Iron", amount: "0.22", unit: "mg" },
      { name: "Potassium", amount: "195", unit: "mg" },
      { name: "Magnesium", amount: "9", unit: "mg" },
      { name: "Sodium", amount: "2", unit: "mg" },
      { name: "Zinc", amount: "0.07", unit: "mg" },
    ],
    healthRating: 9,
    confidence: 97,
    description:
      "Fresh whole apple, excellent source of fiber and antioxidants.",
  },
  banana: {
    foodName: "Banana",
    ingredients: [
      "Natural sugars",
      "Resistant starch",
      "Potassium",
      "Vitamin B6",
      "Water",
    ],
    quantity: "1 medium banana (118g)",
    waterPercent: 75,
    calories: 105,
    protein: 1.3,
    carbs: 27,
    fats: 0.4,
    fiber: 3.1,
    sugar: 14,
    vitamins: [
      { name: "Vitamin A", amount: "4", unit: "µg" },
      { name: "Vitamin B", amount: "0.43", unit: "mg" },
      { name: "Vitamin C", amount: "10.3", unit: "mg" },
      { name: "Vitamin D", amount: "0", unit: "µg" },
      { name: "Vitamin E", amount: "0.12", unit: "mg" },
      { name: "Vitamin K", amount: "0.6", unit: "µg" },
    ],
    minerals: [
      { name: "Calcium", amount: "6", unit: "mg" },
      { name: "Iron", amount: "0.31", unit: "mg" },
      { name: "Potassium", amount: "422", unit: "mg" },
      { name: "Magnesium", amount: "32", unit: "mg" },
      { name: "Sodium", amount: "1", unit: "mg" },
      { name: "Zinc", amount: "0.18", unit: "mg" },
    ],
    healthRating: 8,
    confidence: 98,
    description: "Energy-rich fruit, high in potassium and B vitamins.",
  },
  orange: {
    foodName: "Orange",
    ingredients: ["Vitamin C", "Citric acid", "Fiber", "Folate", "Water"],
    quantity: "1 medium orange (131g)",
    waterPercent: 87,
    calories: 62,
    protein: 1.2,
    carbs: 15.4,
    fats: 0.2,
    fiber: 3.1,
    sugar: 12.2,
    vitamins: [
      { name: "Vitamin A", amount: "14", unit: "µg" },
      { name: "Vitamin B", amount: "0.09", unit: "mg" },
      { name: "Vitamin C", amount: "69.7", unit: "mg" },
      { name: "Vitamin D", amount: "0", unit: "µg" },
      { name: "Vitamin E", amount: "0.18", unit: "mg" },
      { name: "Vitamin K", amount: "0", unit: "µg" },
    ],
    minerals: [
      { name: "Calcium", amount: "52", unit: "mg" },
      { name: "Iron", amount: "0.13", unit: "mg" },
      { name: "Potassium", amount: "237", unit: "mg" },
      { name: "Magnesium", amount: "13", unit: "mg" },
      { name: "Sodium", amount: "0", unit: "mg" },
      { name: "Zinc", amount: "0.09", unit: "mg" },
    ],
    healthRating: 9,
    confidence: 97,
    description: "Citrus fruit rich in Vitamin C, immune booster.",
  },
  mango: {
    foodName: "Mango",
    ingredients: ["Fructose", "Vitamin C", "Folate", "Beta-carotene", "Water"],
    quantity: "1 cup sliced (165g)",
    waterPercent: 83,
    calories: 99,
    protein: 1.4,
    carbs: 24.7,
    fats: 0.6,
    fiber: 2.6,
    sugar: 22.5,
    vitamins: [
      { name: "Vitamin A", amount: "89", unit: "µg" },
      { name: "Vitamin B", amount: "0.2", unit: "mg" },
      { name: "Vitamin C", amount: "60.1", unit: "mg" },
      { name: "Vitamin D", amount: "0", unit: "µg" },
      { name: "Vitamin E", amount: "1.8", unit: "mg" },
      { name: "Vitamin K", amount: "6.9", unit: "µg" },
    ],
    minerals: [
      { name: "Calcium", amount: "18", unit: "mg" },
      { name: "Iron", amount: "0.27", unit: "mg" },
      { name: "Potassium", amount: "277", unit: "mg" },
      { name: "Magnesium", amount: "15", unit: "mg" },
      { name: "Sodium", amount: "2", unit: "mg" },
      { name: "Zinc", amount: "0.08", unit: "mg" },
    ],
    healthRating: 8,
    confidence: 96,
    description: "Tropical fruit with high Vitamin C and antioxidants.",
  },
  grapes: {
    foodName: "Grapes",
    ingredients: [
      "Resveratrol",
      "Anthocyanins",
      "Natural sugars",
      "Fiber",
      "Water",
    ],
    quantity: "1 cup (92g)",
    waterPercent: 81,
    calories: 62,
    protein: 0.6,
    carbs: 16.1,
    fats: 0.3,
    fiber: 0.8,
    sugar: 14.9,
    vitamins: [
      { name: "Vitamin A", amount: "5", unit: "µg" },
      { name: "Vitamin B", amount: "0.07", unit: "mg" },
      { name: "Vitamin C", amount: "3.7", unit: "mg" },
      { name: "Vitamin D", amount: "0", unit: "µg" },
      { name: "Vitamin E", amount: "0.19", unit: "mg" },
      { name: "Vitamin K", amount: "14.6", unit: "µg" },
    ],
    minerals: [
      { name: "Calcium", amount: "15", unit: "mg" },
      { name: "Iron", amount: "0.54", unit: "mg" },
      { name: "Potassium", amount: "176", unit: "mg" },
      { name: "Magnesium", amount: "7", unit: "mg" },
      { name: "Sodium", amount: "2", unit: "mg" },
      { name: "Zinc", amount: "0.11", unit: "mg" },
    ],
    healthRating: 8,
    confidence: 95,
    description: "Rich in antioxidants, supports heart health.",
  },
  strawberry: {
    foodName: "Strawberry",
    ingredients: ["Vitamin C", "Anthocyanins", "Fiber", "Folate", "Water"],
    quantity: "1 cup (152g)",
    waterPercent: 91,
    calories: 49,
    protein: 1.0,
    carbs: 11.7,
    fats: 0.5,
    fiber: 3.0,
    sugar: 7.4,
    vitamins: [
      { name: "Vitamin A", amount: "2", unit: "µg" },
      { name: "Vitamin B", amount: "0.08", unit: "mg" },
      { name: "Vitamin C", amount: "89.4", unit: "mg" },
      { name: "Vitamin D", amount: "0", unit: "µg" },
      { name: "Vitamin E", amount: "0.42", unit: "mg" },
      { name: "Vitamin K", amount: "3.7", unit: "µg" },
    ],
    minerals: [
      { name: "Calcium", amount: "27", unit: "mg" },
      { name: "Iron", amount: "0.68", unit: "mg" },
      { name: "Potassium", amount: "254", unit: "mg" },
      { name: "Magnesium", amount: "22", unit: "mg" },
      { name: "Sodium", amount: "2", unit: "mg" },
      { name: "Zinc", amount: "0.29", unit: "mg" },
    ],
    healthRating: 9,
    confidence: 98,
    description: "Low-calorie berry, high in Vitamin C and antioxidants.",
  },
  watermelon: {
    foodName: "Watermelon",
    ingredients: [
      "Lycopene",
      "Citrulline",
      "Vitamin C",
      "Water",
      "Natural sugars",
    ],
    quantity: "1 cup diced (152g)",
    waterPercent: 92,
    calories: 46,
    protein: 0.9,
    carbs: 11.5,
    fats: 0.2,
    fiber: 0.6,
    sugar: 9.4,
    vitamins: [
      { name: "Vitamin A", amount: "43", unit: "µg" },
      { name: "Vitamin B", amount: "0.07", unit: "mg" },
      { name: "Vitamin C", amount: "12.3", unit: "mg" },
      { name: "Vitamin D", amount: "0", unit: "µg" },
      { name: "Vitamin E", amount: "0.05", unit: "mg" },
      { name: "Vitamin K", amount: "0.1", unit: "µg" },
    ],
    minerals: [
      { name: "Calcium", amount: "11", unit: "mg" },
      { name: "Iron", amount: "0.24", unit: "mg" },
      { name: "Potassium", amount: "170", unit: "mg" },
      { name: "Magnesium", amount: "15", unit: "mg" },
      { name: "Sodium", amount: "2", unit: "mg" },
      { name: "Zinc", amount: "0.1", unit: "mg" },
    ],
    healthRating: 8,
    confidence: 97,
    description: "Refreshing hydrating fruit with lycopene for heart health.",
  },
  pineapple: {
    foodName: "Pineapple",
    ingredients: [
      "Bromelain",
      "Vitamin C",
      "Manganese",
      "Natural sugars",
      "Water",
    ],
    quantity: "1 cup chunks (165g)",
    waterPercent: 86,
    calories: 82,
    protein: 0.9,
    carbs: 21.6,
    fats: 0.2,
    fiber: 2.3,
    sugar: 16.2,
    vitamins: [
      { name: "Vitamin A", amount: "6", unit: "µg" },
      { name: "Vitamin B", amount: "0.18", unit: "mg" },
      { name: "Vitamin C", amount: "78.9", unit: "mg" },
      { name: "Vitamin D", amount: "0", unit: "µg" },
      { name: "Vitamin E", amount: "0.02", unit: "mg" },
      { name: "Vitamin K", amount: "1.2", unit: "µg" },
    ],
    minerals: [
      { name: "Calcium", amount: "21", unit: "mg" },
      { name: "Iron", amount: "0.48", unit: "mg" },
      { name: "Potassium", amount: "180", unit: "mg" },
      { name: "Magnesium", amount: "19", unit: "mg" },
      { name: "Sodium", amount: "2", unit: "mg" },
      { name: "Zinc", amount: "0.2", unit: "mg" },
    ],
    healthRating: 8,
    confidence: 96,
    description: "Tropical fruit with bromelain aiding digestion.",
  },
  avocado: {
    foodName: "Avocado",
    ingredients: [
      "Healthy monounsaturated fats",
      "Fiber",
      "Potassium",
      "Folate",
      "Vitamin K",
    ],
    quantity: "1/2 medium (68g)",
    waterPercent: 73,
    calories: 114,
    protein: 1.3,
    carbs: 6.0,
    fats: 10.5,
    fiber: 4.6,
    sugar: 0.4,
    vitamins: [
      { name: "Vitamin A", amount: "7", unit: "µg" },
      { name: "Vitamin B", amount: "0.29", unit: "mg" },
      { name: "Vitamin C", amount: "5.0", unit: "mg" },
      { name: "Vitamin D", amount: "0", unit: "µg" },
      { name: "Vitamin E", amount: "1.3", unit: "mg" },
      { name: "Vitamin K", amount: "14", unit: "µg" },
    ],
    minerals: [
      { name: "Calcium", amount: "9", unit: "mg" },
      { name: "Iron", amount: "0.28", unit: "mg" },
      { name: "Potassium", amount: "364", unit: "mg" },
      { name: "Magnesium", amount: "19", unit: "mg" },
      { name: "Sodium", amount: "5", unit: "mg" },
      { name: "Zinc", amount: "0.38", unit: "mg" },
    ],
    healthRating: 9,
    confidence: 97,
    description: "Superfood rich in healthy fats and potassium.",
  },
  blueberry: {
    foodName: "Blueberry",
    ingredients: ["Anthocyanins", "Vitamin C", "Fiber", "Manganese", "Water"],
    quantity: "1 cup (148g)",
    waterPercent: 84,
    calories: 84,
    protein: 1.1,
    carbs: 21.4,
    fats: 0.5,
    fiber: 3.6,
    sugar: 14.7,
    vitamins: [
      { name: "Vitamin A", amount: "5", unit: "µg" },
      { name: "Vitamin B", amount: "0.05", unit: "mg" },
      { name: "Vitamin C", amount: "14.4", unit: "mg" },
      { name: "Vitamin D", amount: "0", unit: "µg" },
      { name: "Vitamin E", amount: "0.84", unit: "mg" },
      { name: "Vitamin K", amount: "28.6", unit: "µg" },
    ],
    minerals: [
      { name: "Calcium", amount: "9", unit: "mg" },
      { name: "Iron", amount: "0.41", unit: "mg" },
      { name: "Potassium", amount: "114", unit: "mg" },
      { name: "Magnesium", amount: "9", unit: "mg" },
      { name: "Sodium", amount: "1", unit: "mg" },
      { name: "Zinc", amount: "0.24", unit: "mg" },
    ],
    healthRating: 10,
    confidence: 97,
    description: "Antioxidant-rich berry, excellent for brain health.",
  },
  kiwi: {
    foodName: "Kiwi",
    ingredients: ["Vitamin C", "Vitamin K", "Fiber", "Actinidin", "Water"],
    quantity: "1 medium kiwi (69g)",
    waterPercent: 84,
    calories: 42,
    protein: 0.8,
    carbs: 10.1,
    fats: 0.4,
    fiber: 2.1,
    sugar: 6.2,
    vitamins: [
      { name: "Vitamin A", amount: "6", unit: "µg" },
      { name: "Vitamin B", amount: "0.04", unit: "mg" },
      { name: "Vitamin C", amount: "64", unit: "mg" },
      { name: "Vitamin D", amount: "0", unit: "µg" },
      { name: "Vitamin E", amount: "1.0", unit: "mg" },
      { name: "Vitamin K", amount: "27.8", unit: "µg" },
    ],
    minerals: [
      { name: "Calcium", amount: "26", unit: "mg" },
      { name: "Iron", amount: "0.31", unit: "mg" },
      { name: "Potassium", amount: "215", unit: "mg" },
      { name: "Magnesium", amount: "12", unit: "mg" },
      { name: "Sodium", amount: "3", unit: "mg" },
      { name: "Zinc", amount: "0.14", unit: "mg" },
    ],
    healthRating: 9,
    confidence: 96,
    description: "High Vitamin C content, supports immune system.",
  },
  papaya: {
    foodName: "Papaya",
    ingredients: ["Papain enzyme", "Vitamin C", "Vitamin A", "Folate", "Water"],
    quantity: "1 cup cubed (145g)",
    waterPercent: 88,
    calories: 62,
    protein: 0.7,
    carbs: 15.7,
    fats: 0.4,
    fiber: 2.5,
    sugar: 11.3,
    vitamins: [
      { name: "Vitamin A", amount: "68", unit: "µg" },
      { name: "Vitamin B", amount: "0.06", unit: "mg" },
      { name: "Vitamin C", amount: "86.5", unit: "mg" },
      { name: "Vitamin D", amount: "0", unit: "µg" },
      { name: "Vitamin E", amount: "0.47", unit: "mg" },
      { name: "Vitamin K", amount: "3.6", unit: "µg" },
    ],
    minerals: [
      { name: "Calcium", amount: "29", unit: "mg" },
      { name: "Iron", amount: "0.25", unit: "mg" },
      { name: "Potassium", amount: "286", unit: "mg" },
      { name: "Magnesium", amount: "14", unit: "mg" },
      { name: "Sodium", amount: "4", unit: "mg" },
      { name: "Zinc", amount: "0.08", unit: "mg" },
    ],
    healthRating: 9,
    confidence: 95,
    description: "Tropical fruit with digestive enzyme papain.",
  },
  peach: {
    foodName: "Peach",
    ingredients: ["Vitamin C", "Niacin", "Fiber", "Carotenoids", "Water"],
    quantity: "1 medium peach (150g)",
    waterPercent: 89,
    calories: 58,
    protein: 1.4,
    carbs: 14.3,
    fats: 0.4,
    fiber: 2.3,
    sugar: 12.9,
    vitamins: [
      { name: "Vitamin A", amount: "28", unit: "µg" },
      { name: "Vitamin B", amount: "0.96", unit: "mg" },
      { name: "Vitamin C", amount: "9.9", unit: "mg" },
      { name: "Vitamin D", amount: "0", unit: "µg" },
      { name: "Vitamin E", amount: "1.09", unit: "mg" },
      { name: "Vitamin K", amount: "3.9", unit: "µg" },
    ],
    minerals: [
      { name: "Calcium", amount: "9", unit: "mg" },
      { name: "Iron", amount: "0.38", unit: "mg" },
      { name: "Potassium", amount: "285", unit: "mg" },
      { name: "Magnesium", amount: "14", unit: "mg" },
      { name: "Sodium", amount: "0", unit: "mg" },
      { name: "Zinc", amount: "0.28", unit: "mg" },
    ],
    healthRating: 8,
    confidence: 95,
    description: "Sweet stone fruit, good source of vitamins A and C.",
  },
  pear: {
    foodName: "Pear",
    ingredients: ["Fiber", "Vitamin C", "Copper", "Natural sugars", "Water"],
    quantity: "1 medium pear (178g)",
    waterPercent: 84,
    calories: 101,
    protein: 0.6,
    carbs: 27.1,
    fats: 0.2,
    fiber: 5.5,
    sugar: 17.4,
    vitamins: [
      { name: "Vitamin A", amount: "2", unit: "µg" },
      { name: "Vitamin B", amount: "0.05", unit: "mg" },
      { name: "Vitamin C", amount: "7.7", unit: "mg" },
      { name: "Vitamin D", amount: "0", unit: "µg" },
      { name: "Vitamin E", amount: "0.19", unit: "mg" },
      { name: "Vitamin K", amount: "7.5", unit: "µg" },
    ],
    minerals: [
      { name: "Calcium", amount: "16", unit: "mg" },
      { name: "Iron", amount: "0.29", unit: "mg" },
      { name: "Potassium", amount: "206", unit: "mg" },
      { name: "Magnesium", amount: "12", unit: "mg" },
      { name: "Sodium", amount: "2", unit: "mg" },
      { name: "Zinc", amount: "0.18", unit: "mg" },
    ],
    healthRating: 8,
    confidence: 95,
    description: "High fiber fruit, supports gut health.",
  },
  cherry: {
    foodName: "Cherry",
    ingredients: ["Anthocyanins", "Melatonin", "Vitamin C", "Fiber", "Water"],
    quantity: "1 cup (154g)",
    waterPercent: 82,
    calories: 97,
    protein: 1.6,
    carbs: 24.7,
    fats: 0.3,
    fiber: 3.2,
    sugar: 19.7,
    vitamins: [
      { name: "Vitamin A", amount: "9", unit: "µg" },
      { name: "Vitamin B", amount: "0.09", unit: "mg" },
      { name: "Vitamin C", amount: "10.8", unit: "mg" },
      { name: "Vitamin D", amount: "0", unit: "µg" },
      { name: "Vitamin E", amount: "0.1", unit: "mg" },
      { name: "Vitamin K", amount: "2.9", unit: "µg" },
    ],
    minerals: [
      { name: "Calcium", amount: "20", unit: "mg" },
      { name: "Iron", amount: "0.57", unit: "mg" },
      { name: "Potassium", amount: "342", unit: "mg" },
      { name: "Magnesium", amount: "16", unit: "mg" },
      { name: "Sodium", amount: "0", unit: "mg" },
      { name: "Zinc", amount: "0.1", unit: "mg" },
    ],
    healthRating: 9,
    confidence: 95,
    description: "Anti-inflammatory fruit, promotes better sleep.",
  },
  // Vegetables
  spinach: {
    foodName: "Spinach (Raw)",
    ingredients: ["Iron", "Folate", "Vitamin K", "Carotenoids", "Water"],
    quantity: "1 cup raw (30g)",
    waterPercent: 91,
    calories: 7,
    protein: 0.9,
    carbs: 1.1,
    fats: 0.1,
    fiber: 0.7,
    sugar: 0.1,
    vitamins: [
      { name: "Vitamin A", amount: "141", unit: "µg" },
      { name: "Vitamin B", amount: "0.06", unit: "mg" },
      { name: "Vitamin C", amount: "8.4", unit: "mg" },
      { name: "Vitamin D", amount: "0", unit: "µg" },
      { name: "Vitamin E", amount: "0.61", unit: "mg" },
      { name: "Vitamin K", amount: "145", unit: "µg" },
    ],
    minerals: [
      { name: "Calcium", amount: "30", unit: "mg" },
      { name: "Iron", amount: "0.81", unit: "mg" },
      { name: "Potassium", amount: "167", unit: "mg" },
      { name: "Magnesium", amount: "24", unit: "mg" },
      { name: "Sodium", amount: "24", unit: "mg" },
      { name: "Zinc", amount: "0.16", unit: "mg" },
    ],
    healthRating: 10,
    confidence: 97,
    description:
      "Super green leaf, exceptional source of iron, vitamin K and antioxidants.",
  },
  broccoli: {
    foodName: "Broccoli",
    ingredients: ["Sulforaphane", "Vitamin C", "Vitamin K", "Fiber", "Folate"],
    quantity: "1 cup chopped (91g)",
    waterPercent: 89,
    calories: 31,
    protein: 2.6,
    carbs: 6.0,
    fats: 0.3,
    fiber: 2.4,
    sugar: 1.5,
    vitamins: [
      { name: "Vitamin A", amount: "60", unit: "µg" },
      { name: "Vitamin B", amount: "0.19", unit: "mg" },
      { name: "Vitamin C", amount: "81.2", unit: "mg" },
      { name: "Vitamin D", amount: "0", unit: "µg" },
      { name: "Vitamin E", amount: "0.74", unit: "mg" },
      { name: "Vitamin K", amount: "92.5", unit: "µg" },
    ],
    minerals: [
      { name: "Calcium", amount: "43", unit: "mg" },
      { name: "Iron", amount: "0.66", unit: "mg" },
      { name: "Potassium", amount: "288", unit: "mg" },
      { name: "Magnesium", amount: "19", unit: "mg" },
      { name: "Sodium", amount: "30", unit: "mg" },
      { name: "Zinc", amount: "0.37", unit: "mg" },
    ],
    healthRating: 10,
    confidence: 98,
    description: "Cruciferous superfood, anti-cancer properties.",
  },
  carrot: {
    foodName: "Carrot",
    ingredients: [
      "Beta-carotene",
      "Fiber",
      "Vitamin K",
      "Potassium",
      "Antioxidants",
    ],
    quantity: "1 medium carrot (61g)",
    waterPercent: 88,
    calories: 25,
    protein: 0.6,
    carbs: 5.8,
    fats: 0.1,
    fiber: 1.7,
    sugar: 2.9,
    vitamins: [
      { name: "Vitamin A", amount: "509", unit: "µg" },
      { name: "Vitamin B", amount: "0.1", unit: "mg" },
      { name: "Vitamin C", amount: "3.6", unit: "mg" },
      { name: "Vitamin D", amount: "0", unit: "µg" },
      { name: "Vitamin E", amount: "0.4", unit: "mg" },
      { name: "Vitamin K", amount: "8.1", unit: "µg" },
    ],
    minerals: [
      { name: "Calcium", amount: "20", unit: "mg" },
      { name: "Iron", amount: "0.18", unit: "mg" },
      { name: "Potassium", amount: "195", unit: "mg" },
      { name: "Magnesium", amount: "7", unit: "mg" },
      { name: "Sodium", amount: "42", unit: "mg" },
      { name: "Zinc", amount: "0.15", unit: "mg" },
    ],
    healthRating: 9,
    confidence: 98,
    description: "Excellent source of beta-carotene and eye health.",
  },
  tomato: {
    foodName: "Tomato",
    ingredients: ["Lycopene", "Vitamin C", "Potassium", "Folate", "Water"],
    quantity: "1 medium tomato (123g)",
    waterPercent: 95,
    calories: 22,
    protein: 1.1,
    carbs: 4.8,
    fats: 0.2,
    fiber: 1.5,
    sugar: 3.2,
    vitamins: [
      { name: "Vitamin A", amount: "42", unit: "µg" },
      { name: "Vitamin B", amount: "0.62", unit: "mg" },
      { name: "Vitamin C", amount: "15.6", unit: "mg" },
      { name: "Vitamin D", amount: "0", unit: "µg" },
      { name: "Vitamin E", amount: "0.54", unit: "mg" },
      { name: "Vitamin K", amount: "9.7", unit: "µg" },
    ],
    minerals: [
      { name: "Calcium", amount: "12", unit: "mg" },
      { name: "Iron", amount: "0.27", unit: "mg" },
      { name: "Potassium", amount: "292", unit: "mg" },
      { name: "Magnesium", amount: "11", unit: "mg" },
      { name: "Sodium", amount: "6", unit: "mg" },
      { name: "Zinc", amount: "0.17", unit: "mg" },
    ],
    healthRating: 9,
    confidence: 97,
    description: "Rich in lycopene, supports heart and skin health.",
  },
  potato: {
    foodName: "Potato (Baked)",
    ingredients: ["Starch", "Potassium", "Vitamin C", "B vitamins", "Fiber"],
    quantity: "1 medium baked (173g)",
    waterPercent: 75,
    calories: 161,
    protein: 4.3,
    carbs: 36.6,
    fats: 0.2,
    fiber: 3.8,
    sugar: 1.9,
    vitamins: [
      { name: "Vitamin A", amount: "0", unit: "µg" },
      { name: "Vitamin B", amount: "0.37", unit: "mg" },
      { name: "Vitamin C", amount: "16.6", unit: "mg" },
      { name: "Vitamin D", amount: "0", unit: "µg" },
      { name: "Vitamin E", amount: "0.07", unit: "mg" },
      { name: "Vitamin K", amount: "3.5", unit: "µg" },
    ],
    minerals: [
      { name: "Calcium", amount: "26", unit: "mg" },
      { name: "Iron", amount: "1.87", unit: "mg" },
      { name: "Potassium", amount: "926", unit: "mg" },
      { name: "Magnesium", amount: "48", unit: "mg" },
      { name: "Sodium", amount: "17", unit: "mg" },
      { name: "Zinc", amount: "0.62", unit: "mg" },
    ],
    healthRating: 7,
    confidence: 96,
    description: "Filling starchy vegetable, high in potassium.",
  },
  "sweet potato": {
    foodName: "Sweet Potato (Baked)",
    ingredients: [
      "Beta-carotene",
      "Fiber",
      "Potassium",
      "Vitamin C",
      "Manganese",
    ],
    quantity: "1 medium (130g)",
    waterPercent: 76,
    calories: 112,
    protein: 2.1,
    carbs: 25.9,
    fats: 0.1,
    fiber: 3.9,
    sugar: 7.4,
    vitamins: [
      { name: "Vitamin A", amount: "961", unit: "µg" },
      { name: "Vitamin B", amount: "0.29", unit: "mg" },
      { name: "Vitamin C", amount: "22.3", unit: "mg" },
      { name: "Vitamin D", amount: "0", unit: "µg" },
      { name: "Vitamin E", amount: "0.26", unit: "mg" },
      { name: "Vitamin K", amount: "1.8", unit: "µg" },
    ],
    minerals: [
      { name: "Calcium", amount: "43", unit: "mg" },
      { name: "Iron", amount: "0.8", unit: "mg" },
      { name: "Potassium", amount: "541", unit: "mg" },
      { name: "Magnesium", amount: "33", unit: "mg" },
      { name: "Sodium", amount: "72", unit: "mg" },
      { name: "Zinc", amount: "0.3", unit: "mg" },
    ],
    healthRating: 10,
    confidence: 97,
    description: "Nutrient-dense sweet root vegetable, rich in beta-carotene.",
  },
  cucumber: {
    foodName: "Cucumber",
    ingredients: [
      "Water",
      "Vitamin K",
      "Cucurbitacins",
      "Silica",
      "Electrolytes",
    ],
    quantity: "1 cup sliced (119g)",
    waterPercent: 96,
    calories: 16,
    protein: 0.7,
    carbs: 3.8,
    fats: 0.1,
    fiber: 0.5,
    sugar: 1.8,
    vitamins: [
      { name: "Vitamin A", amount: "5", unit: "µg" },
      { name: "Vitamin B", amount: "0.04", unit: "mg" },
      { name: "Vitamin C", amount: "2.9", unit: "mg" },
      { name: "Vitamin D", amount: "0", unit: "µg" },
      { name: "Vitamin E", amount: "0.03", unit: "mg" },
      { name: "Vitamin K", amount: "17.1", unit: "µg" },
    ],
    minerals: [
      { name: "Calcium", amount: "19", unit: "mg" },
      { name: "Iron", amount: "0.28", unit: "mg" },
      { name: "Potassium", amount: "193", unit: "mg" },
      { name: "Magnesium", amount: "13", unit: "mg" },
      { name: "Sodium", amount: "2", unit: "mg" },
      { name: "Zinc", amount: "0.2", unit: "mg" },
    ],
    healthRating: 7,
    confidence: 96,
    description: "Ultra-hydrating vegetable, cooling and refreshing.",
  },
  onion: {
    foodName: "Onion",
    ingredients: [
      "Quercetin",
      "Sulfur compounds",
      "Fiber",
      "Vitamin C",
      "Allicin",
    ],
    quantity: "1 medium onion (110g)",
    waterPercent: 89,
    calories: 44,
    protein: 1.2,
    carbs: 10.3,
    fats: 0.1,
    fiber: 1.9,
    sugar: 4.7,
    vitamins: [
      { name: "Vitamin A", amount: "0", unit: "µg" },
      { name: "Vitamin B", amount: "0.12", unit: "mg" },
      { name: "Vitamin C", amount: "7.4", unit: "mg" },
      { name: "Vitamin D", amount: "0", unit: "µg" },
      { name: "Vitamin E", amount: "0.02", unit: "mg" },
      { name: "Vitamin K", amount: "0.4", unit: "µg" },
    ],
    minerals: [
      { name: "Calcium", amount: "25", unit: "mg" },
      { name: "Iron", amount: "0.24", unit: "mg" },
      { name: "Potassium", amount: "161", unit: "mg" },
      { name: "Magnesium", amount: "11", unit: "mg" },
      { name: "Sodium", amount: "4", unit: "mg" },
      { name: "Zinc", amount: "0.2", unit: "mg" },
    ],
    healthRating: 8,
    confidence: 95,
    description: "Rich in quercetin, supports immune and heart health.",
  },
  garlic: {
    foodName: "Garlic",
    ingredients: [
      "Allicin",
      "Sulfur compounds",
      "Vitamin C",
      "Manganese",
      "Selenium",
    ],
    quantity: "3 cloves (9g)",
    waterPercent: 59,
    calories: 13,
    protein: 0.6,
    carbs: 3.0,
    fats: 0.05,
    fiber: 0.2,
    sugar: 0.1,
    vitamins: [
      { name: "Vitamin A", amount: "0", unit: "µg" },
      { name: "Vitamin B", amount: "0.04", unit: "mg" },
      { name: "Vitamin C", amount: "2.8", unit: "mg" },
      { name: "Vitamin D", amount: "0", unit: "µg" },
      { name: "Vitamin E", amount: "0.01", unit: "mg" },
      { name: "Vitamin K", amount: "0.5", unit: "µg" },
    ],
    minerals: [
      { name: "Calcium", amount: "16", unit: "mg" },
      { name: "Iron", amount: "0.15", unit: "mg" },
      { name: "Potassium", amount: "36", unit: "mg" },
      { name: "Magnesium", amount: "2", unit: "mg" },
      { name: "Sodium", amount: "2", unit: "mg" },
      { name: "Zinc", amount: "0.1", unit: "mg" },
    ],
    healthRating: 9,
    confidence: 97,
    description: "Potent anti-inflammatory and antimicrobial properties.",
  },
  "bell pepper": {
    foodName: "Bell Pepper",
    ingredients: ["Vitamin C", "Carotenoids", "Capsaicin", "Fiber", "Folate"],
    quantity: "1 medium pepper (119g)",
    waterPercent: 92,
    calories: 31,
    protein: 1.0,
    carbs: 7.2,
    fats: 0.3,
    fiber: 2.1,
    sugar: 3.7,
    vitamins: [
      { name: "Vitamin A", amount: "157", unit: "µg" },
      { name: "Vitamin B", amount: "0.43", unit: "mg" },
      { name: "Vitamin C", amount: "127.7", unit: "mg" },
      { name: "Vitamin D", amount: "0", unit: "µg" },
      { name: "Vitamin E", amount: "1.58", unit: "mg" },
      { name: "Vitamin K", amount: "4.9", unit: "µg" },
    ],
    minerals: [
      { name: "Calcium", amount: "10", unit: "mg" },
      { name: "Iron", amount: "0.43", unit: "mg" },
      { name: "Potassium", amount: "251", unit: "mg" },
      { name: "Magnesium", amount: "12", unit: "mg" },
      { name: "Sodium", amount: "4", unit: "mg" },
      { name: "Zinc", amount: "0.25", unit: "mg" },
    ],
    healthRating: 9,
    confidence: 96,
    description: "Extremely high in Vitamin C, excellent for immunity.",
  },
  cauliflower: {
    foodName: "Cauliflower",
    ingredients: ["Glucosinolates", "Vitamin C", "Fiber", "Choline", "Folate"],
    quantity: "1 cup chopped (107g)",
    waterPercent: 92,
    calories: 27,
    protein: 2.1,
    carbs: 5.3,
    fats: 0.3,
    fiber: 2.1,
    sugar: 2.0,
    vitamins: [
      { name: "Vitamin A", amount: "0", unit: "µg" },
      { name: "Vitamin B", amount: "0.35", unit: "mg" },
      { name: "Vitamin C", amount: "51.6", unit: "mg" },
      { name: "Vitamin D", amount: "0", unit: "µg" },
      { name: "Vitamin E", amount: "0.08", unit: "mg" },
      { name: "Vitamin K", amount: "16.6", unit: "µg" },
    ],
    minerals: [
      { name: "Calcium", amount: "22", unit: "mg" },
      { name: "Iron", amount: "0.42", unit: "mg" },
      { name: "Potassium", amount: "320", unit: "mg" },
      { name: "Magnesium", amount: "15", unit: "mg" },
      { name: "Sodium", amount: "32", unit: "mg" },
      { name: "Zinc", amount: "0.28", unit: "mg" },
    ],
    healthRating: 9,
    confidence: 96,
    description: "Versatile cruciferous vegetable, cancer protective.",
  },
  corn: {
    foodName: "Corn (Cooked)",
    ingredients: ["Starch", "Fiber", "Lutein", "Zeaxanthin", "B vitamins"],
    quantity: "1 ear (77g)",
    waterPercent: 73,
    calories: 77,
    protein: 2.9,
    carbs: 17.1,
    fats: 1.1,
    fiber: 1.8,
    sugar: 2.9,
    vitamins: [
      { name: "Vitamin A", amount: "9", unit: "µg" },
      { name: "Vitamin B", amount: "1.5", unit: "mg" },
      { name: "Vitamin C", amount: "6.2", unit: "mg" },
      { name: "Vitamin D", amount: "0", unit: "µg" },
      { name: "Vitamin E", amount: "0.09", unit: "mg" },
      { name: "Vitamin K", amount: "0.4", unit: "µg" },
    ],
    minerals: [
      { name: "Calcium", amount: "2", unit: "mg" },
      { name: "Iron", amount: "0.45", unit: "mg" },
      { name: "Potassium", amount: "218", unit: "mg" },
      { name: "Magnesium", amount: "26", unit: "mg" },
      { name: "Sodium", amount: "15", unit: "mg" },
      { name: "Zinc", amount: "0.45", unit: "mg" },
    ],
    healthRating: 7,
    confidence: 95,
    description: "Good energy source with eye-protective lutein.",
  },
  peas: {
    foodName: "Green Peas",
    ingredients: ["Plant protein", "Fiber", "Vitamin K", "Manganese", "Folate"],
    quantity: "1/2 cup cooked (80g)",
    waterPercent: 79,
    calories: 67,
    protein: 4.3,
    carbs: 12.5,
    fats: 0.2,
    fiber: 4.4,
    sugar: 4.4,
    vitamins: [
      { name: "Vitamin A", amount: "38", unit: "µg" },
      { name: "Vitamin B", amount: "0.19", unit: "mg" },
      { name: "Vitamin C", amount: "11.4", unit: "mg" },
      { name: "Vitamin D", amount: "0", unit: "µg" },
      { name: "Vitamin E", amount: "0.13", unit: "mg" },
      { name: "Vitamin K", amount: "24", unit: "µg" },
    ],
    minerals: [
      { name: "Calcium", amount: "22", unit: "mg" },
      { name: "Iron", amount: "1.23", unit: "mg" },
      { name: "Potassium", amount: "217", unit: "mg" },
      { name: "Magnesium", amount: "23", unit: "mg" },
      { name: "Sodium", amount: "2", unit: "mg" },
      { name: "Zinc", amount: "0.6", unit: "mg" },
    ],
    healthRating: 9,
    confidence: 96,
    description: "Plant-based protein powerhouse, rich in fiber.",
  },
  lettuce: {
    foodName: "Lettuce (Romaine)",
    ingredients: ["Vitamin K", "Folate", "Vitamin A", "Water", "Fiber"],
    quantity: "1 cup shredded (47g)",
    waterPercent: 95,
    calories: 8,
    protein: 0.6,
    carbs: 1.4,
    fats: 0.1,
    fiber: 0.9,
    sugar: 0.7,
    vitamins: [
      { name: "Vitamin A", amount: "205", unit: "µg" },
      { name: "Vitamin B", amount: "0.06", unit: "mg" },
      { name: "Vitamin C", amount: "11.3", unit: "mg" },
      { name: "Vitamin D", amount: "0", unit: "µg" },
      { name: "Vitamin E", amount: "0.12", unit: "mg" },
      { name: "Vitamin K", amount: "57.3", unit: "µg" },
    ],
    minerals: [
      { name: "Calcium", amount: "18", unit: "mg" },
      { name: "Iron", amount: "0.47", unit: "mg" },
      { name: "Potassium", amount: "138", unit: "mg" },
      { name: "Magnesium", amount: "7", unit: "mg" },
      { name: "Sodium", amount: "4", unit: "mg" },
      { name: "Zinc", amount: "0.1", unit: "mg" },
    ],
    healthRating: 7,
    confidence: 95,
    description: "Low calorie salad green, high in Vitamin K.",
  },
  mushroom: {
    foodName: "Mushroom",
    ingredients: [
      "Beta-glucans",
      "Selenium",
      "B vitamins",
      "Ergothioneine",
      "Fiber",
    ],
    quantity: "1 cup sliced (70g)",
    waterPercent: 92,
    calories: 15,
    protein: 2.2,
    carbs: 2.3,
    fats: 0.2,
    fiber: 0.7,
    sugar: 1.4,
    vitamins: [
      { name: "Vitamin A", amount: "0", unit: "µg" },
      { name: "Vitamin B", amount: "2.26", unit: "mg" },
      { name: "Vitamin C", amount: "2.0", unit: "mg" },
      { name: "Vitamin D", amount: "0.1", unit: "µg" },
      { name: "Vitamin E", amount: "0.01", unit: "mg" },
      { name: "Vitamin K", amount: "0", unit: "µg" },
    ],
    minerals: [
      { name: "Calcium", amount: "3", unit: "mg" },
      { name: "Iron", amount: "0.35", unit: "mg" },
      { name: "Potassium", amount: "223", unit: "mg" },
      { name: "Magnesium", amount: "7", unit: "mg" },
      { name: "Sodium", amount: "4", unit: "mg" },
      { name: "Zinc", amount: "0.35", unit: "mg" },
    ],
    healthRating: 9,
    confidence: 95,
    description: "Immune-boosting fungi with unique antioxidants.",
  },
  // Proteins / Meat
  chicken: {
    foodName: "Chicken Breast (Cooked)",
    ingredients: [
      "Protein",
      "Healthy fats",
      "B vitamins",
      "Phosphorus",
      "Selenium",
    ],
    quantity: "100g cooked",
    waterPercent: 65,
    calories: 165,
    protein: 31,
    carbs: 0,
    fats: 3.6,
    fiber: 0,
    sugar: 0,
    vitamins: [
      { name: "Vitamin A", amount: "9", unit: "µg" },
      { name: "Vitamin B", amount: "1.16", unit: "mg" },
      { name: "Vitamin C", amount: "0", unit: "mg" },
      { name: "Vitamin D", amount: "0.1", unit: "µg" },
      { name: "Vitamin E", amount: "0.27", unit: "mg" },
      { name: "Vitamin K", amount: "0", unit: "µg" },
    ],
    minerals: [
      { name: "Calcium", amount: "15", unit: "mg" },
      { name: "Iron", amount: "1.04", unit: "mg" },
      { name: "Potassium", amount: "256", unit: "mg" },
      { name: "Magnesium", amount: "29", unit: "mg" },
      { name: "Sodium", amount: "74", unit: "mg" },
      { name: "Zinc", amount: "1.0", unit: "mg" },
    ],
    healthRating: 9,
    confidence: 96,
    description:
      "Lean protein powerhouse, excellent for muscle building and recovery.",
  },
  egg: {
    foodName: "Egg (Whole, Boiled)",
    ingredients: [
      "Complete protein",
      "Healthy fats",
      "Choline",
      "Lutein",
      "Zeaxanthin",
    ],
    quantity: "1 large egg (50g)",
    waterPercent: 75,
    calories: 78,
    protein: 6.3,
    carbs: 0.6,
    fats: 5.3,
    fiber: 0,
    sugar: 0.6,
    vitamins: [
      { name: "Vitamin A", amount: "80", unit: "µg" },
      { name: "Vitamin B", amount: "0.14", unit: "mg" },
      { name: "Vitamin C", amount: "0", unit: "mg" },
      { name: "Vitamin D", amount: "1.1", unit: "µg" },
      { name: "Vitamin E", amount: "0.52", unit: "mg" },
      { name: "Vitamin K", amount: "0.1", unit: "µg" },
    ],
    minerals: [
      { name: "Calcium", amount: "25", unit: "mg" },
      { name: "Iron", amount: "0.59", unit: "mg" },
      { name: "Potassium", amount: "63", unit: "mg" },
      { name: "Magnesium", amount: "5", unit: "mg" },
      { name: "Sodium", amount: "62", unit: "mg" },
      { name: "Zinc", amount: "0.53", unit: "mg" },
    ],
    healthRating: 9,
    confidence: 99,
    description: "Nutritional powerhouse with all essential amino acids.",
  },
  beef: {
    foodName: "Beef (Lean, Cooked)",
    ingredients: ["Complete protein", "Iron", "Zinc", "B12", "Creatine"],
    quantity: "100g cooked",
    waterPercent: 60,
    calories: 250,
    protein: 26,
    carbs: 0,
    fats: 15,
    fiber: 0,
    sugar: 0,
    vitamins: [
      { name: "Vitamin A", amount: "0", unit: "µg" },
      { name: "Vitamin B", amount: "4.8", unit: "mg" },
      { name: "Vitamin C", amount: "0", unit: "mg" },
      { name: "Vitamin D", amount: "0.1", unit: "µg" },
      { name: "Vitamin E", amount: "0.27", unit: "mg" },
      { name: "Vitamin K", amount: "1.5", unit: "µg" },
    ],
    minerals: [
      { name: "Calcium", amount: "18", unit: "mg" },
      { name: "Iron", amount: "2.7", unit: "mg" },
      { name: "Potassium", amount: "318", unit: "mg" },
      { name: "Magnesium", amount: "21", unit: "mg" },
      { name: "Sodium", amount: "72", unit: "mg" },
      { name: "Zinc", amount: "6.3", unit: "mg" },
    ],
    healthRating: 7,
    confidence: 95,
    description: "High-quality protein, rich in iron and B12.",
  },
  salmon: {
    foodName: "Salmon (Cooked)",
    ingredients: [
      "Omega-3 fatty acids",
      "Protein",
      "Vitamin D",
      "B12",
      "Selenium",
    ],
    quantity: "100g cooked",
    waterPercent: 59,
    calories: 208,
    protein: 20,
    carbs: 0,
    fats: 13,
    fiber: 0,
    sugar: 0,
    vitamins: [
      { name: "Vitamin A", amount: "59", unit: "µg" },
      { name: "Vitamin B", amount: "7.8", unit: "mg" },
      { name: "Vitamin C", amount: "0", unit: "mg" },
      { name: "Vitamin D", amount: "9.0", unit: "µg" },
      { name: "Vitamin E", amount: "1.96", unit: "mg" },
      { name: "Vitamin K", amount: "0.1", unit: "µg" },
    ],
    minerals: [
      { name: "Calcium", amount: "13", unit: "mg" },
      { name: "Iron", amount: "0.8", unit: "mg" },
      { name: "Potassium", amount: "628", unit: "mg" },
      { name: "Magnesium", amount: "29", unit: "mg" },
      { name: "Sodium", amount: "75", unit: "mg" },
      { name: "Zinc", amount: "0.64", unit: "mg" },
    ],
    healthRating: 10,
    confidence: 97,
    description: "Fatty fish with heart-healthy omega-3 fatty acids.",
  },
  tuna: {
    foodName: "Tuna (Canned in Water)",
    ingredients: ["Lean protein", "Omega-3", "Selenium", "B12", "Niacin"],
    quantity: "100g drained",
    waterPercent: 73,
    calories: 116,
    protein: 25.5,
    carbs: 0,
    fats: 0.8,
    fiber: 0,
    sugar: 0,
    vitamins: [
      { name: "Vitamin A", amount: "20", unit: "µg" },
      { name: "Vitamin B", amount: "11.1", unit: "mg" },
      { name: "Vitamin C", amount: "0", unit: "mg" },
      { name: "Vitamin D", amount: "4.0", unit: "µg" },
      { name: "Vitamin E", amount: "0.45", unit: "mg" },
      { name: "Vitamin K", amount: "0", unit: "µg" },
    ],
    minerals: [
      { name: "Calcium", amount: "10", unit: "mg" },
      { name: "Iron", amount: "1.12", unit: "mg" },
      { name: "Potassium", amount: "237", unit: "mg" },
      { name: "Magnesium", amount: "31", unit: "mg" },
      { name: "Sodium", amount: "338", unit: "mg" },
      { name: "Zinc", amount: "0.77", unit: "mg" },
    ],
    healthRating: 9,
    confidence: 97,
    description: "Lean high-protein fish, excellent for weight management.",
  },
  tofu: {
    foodName: "Tofu (Firm)",
    ingredients: ["Soy protein", "Isoflavones", "Calcium", "Iron", "Water"],
    quantity: "100g firm tofu",
    waterPercent: 84,
    calories: 76,
    protein: 8.0,
    carbs: 1.9,
    fats: 4.8,
    fiber: 0.3,
    sugar: 0.6,
    vitamins: [
      { name: "Vitamin A", amount: "12", unit: "µg" },
      { name: "Vitamin B", amount: "0.16", unit: "mg" },
      { name: "Vitamin C", amount: "0.1", unit: "mg" },
      { name: "Vitamin D", amount: "0", unit: "µg" },
      { name: "Vitamin E", amount: "0.01", unit: "mg" },
      { name: "Vitamin K", amount: "2.4", unit: "µg" },
    ],
    minerals: [
      { name: "Calcium", amount: "350", unit: "mg" },
      { name: "Iron", amount: "2.7", unit: "mg" },
      { name: "Potassium", amount: "121", unit: "mg" },
      { name: "Magnesium", amount: "30", unit: "mg" },
      { name: "Sodium", amount: "7", unit: "mg" },
      { name: "Zinc", amount: "0.8", unit: "mg" },
    ],
    healthRating: 9,
    confidence: 95,
    description: "Complete plant protein, excellent dairy-free calcium source.",
  },
  lentils: {
    foodName: "Lentils (Cooked)",
    ingredients: ["Plant protein", "Complex carbs", "Iron", "Folate", "Fiber"],
    quantity: "1/2 cup cooked (99g)",
    waterPercent: 70,
    calories: 115,
    protein: 9.0,
    carbs: 20,
    fats: 0.4,
    fiber: 7.8,
    sugar: 1.8,
    vitamins: [
      { name: "Vitamin A", amount: "1", unit: "µg" },
      { name: "Vitamin B", amount: "0.17", unit: "mg" },
      { name: "Vitamin C", amount: "1.5", unit: "mg" },
      { name: "Vitamin D", amount: "0", unit: "µg" },
      { name: "Vitamin E", amount: "0.11", unit: "mg" },
      { name: "Vitamin K", amount: "1.7", unit: "µg" },
    ],
    minerals: [
      { name: "Calcium", amount: "19", unit: "mg" },
      { name: "Iron", amount: "3.3", unit: "mg" },
      { name: "Potassium", amount: "365", unit: "mg" },
      { name: "Magnesium", amount: "36", unit: "mg" },
      { name: "Sodium", amount: "2", unit: "mg" },
      { name: "Zinc", amount: "1.27", unit: "mg" },
    ],
    healthRating: 9,
    confidence: 96,
    description: "Budget superfood, high in protein and iron.",
  },
  shrimp: {
    foodName: "Shrimp (Cooked)",
    ingredients: [
      "Lean protein",
      "Iodine",
      "Selenium",
      "Astaxanthin",
      "Omega-3",
    ],
    quantity: "100g cooked",
    waterPercent: 77,
    calories: 99,
    protein: 24,
    carbs: 0.2,
    fats: 0.3,
    fiber: 0,
    sugar: 0,
    vitamins: [
      { name: "Vitamin A", amount: "54", unit: "µg" },
      { name: "Vitamin B", amount: "1.77", unit: "mg" },
      { name: "Vitamin C", amount: "1.9", unit: "mg" },
      { name: "Vitamin D", amount: "0.3", unit: "µg" },
      { name: "Vitamin E", amount: "1.32", unit: "mg" },
      { name: "Vitamin K", amount: "0.3", unit: "µg" },
    ],
    minerals: [
      { name: "Calcium", amount: "70", unit: "mg" },
      { name: "Iron", amount: "2.41", unit: "mg" },
      { name: "Potassium", amount: "220", unit: "mg" },
      { name: "Magnesium", amount: "34", unit: "mg" },
      { name: "Sodium", amount: "111", unit: "mg" },
      { name: "Zinc", amount: "1.34", unit: "mg" },
    ],
    healthRating: 9,
    confidence: 96,
    description: "Very lean seafood, exceptional protein-to-calorie ratio.",
  },
  turkey: {
    foodName: "Turkey Breast (Cooked)",
    ingredients: [
      "Lean protein",
      "Tryptophan",
      "B vitamins",
      "Zinc",
      "Selenium",
    ],
    quantity: "100g cooked",
    waterPercent: 64,
    calories: 189,
    protein: 29,
    carbs: 0,
    fats: 7.4,
    fiber: 0,
    sugar: 0,
    vitamins: [
      { name: "Vitamin A", amount: "0", unit: "µg" },
      { name: "Vitamin B", amount: "5.1", unit: "mg" },
      { name: "Vitamin C", amount: "0", unit: "mg" },
      { name: "Vitamin D", amount: "0.1", unit: "µg" },
      { name: "Vitamin E", amount: "0.19", unit: "mg" },
      { name: "Vitamin K", amount: "0", unit: "µg" },
    ],
    minerals: [
      { name: "Calcium", amount: "18", unit: "mg" },
      { name: "Iron", amount: "1.55", unit: "mg" },
      { name: "Potassium", amount: "298", unit: "mg" },
      { name: "Magnesium", amount: "24", unit: "mg" },
      { name: "Sodium", amount: "82", unit: "mg" },
      { name: "Zinc", amount: "2.66", unit: "mg" },
    ],
    healthRating: 9,
    confidence: 95,
    description: "Very lean poultry, high protein, low fat.",
  },
  // Grains / Carbs
  rice: {
    foodName: "White Rice (Cooked)",
    ingredients: ["Starch", "Water", "Trace minerals", "B vitamins"],
    quantity: "1 cup cooked (186g)",
    waterPercent: 68,
    calories: 242,
    protein: 4.4,
    carbs: 53,
    fats: 0.4,
    fiber: 0.6,
    sugar: 0.1,
    vitamins: [
      { name: "Vitamin A", amount: "0", unit: "µg" },
      { name: "Vitamin B", amount: "0.26", unit: "mg" },
      { name: "Vitamin C", amount: "0", unit: "mg" },
      { name: "Vitamin D", amount: "0", unit: "µg" },
      { name: "Vitamin E", amount: "0.04", unit: "mg" },
      { name: "Vitamin K", amount: "0", unit: "µg" },
    ],
    minerals: [
      { name: "Calcium", amount: "16", unit: "mg" },
      { name: "Iron", amount: "1.9", unit: "mg" },
      { name: "Potassium", amount: "55", unit: "mg" },
      { name: "Magnesium", amount: "19", unit: "mg" },
      { name: "Sodium", amount: "2", unit: "mg" },
      { name: "Zinc", amount: "0.77", unit: "mg" },
    ],
    healthRating: 6,
    confidence: 95,
    description: "Staple carbohydrate, provides quick energy but low in fiber.",
  },
  oats: {
    foodName: "Oats (Rolled, Cooked)",
    ingredients: [
      "Beta-glucan fiber",
      "Complex carbs",
      "Protein",
      "Iron",
      "Manganese",
    ],
    quantity: "1 cup cooked (234g)",
    waterPercent: 84,
    calories: 166,
    protein: 5.9,
    carbs: 28.1,
    fats: 3.6,
    fiber: 4.0,
    sugar: 0.6,
    vitamins: [
      { name: "Vitamin A", amount: "0", unit: "µg" },
      { name: "Vitamin B", amount: "0.75", unit: "mg" },
      { name: "Vitamin C", amount: "0", unit: "mg" },
      { name: "Vitamin D", amount: "0", unit: "µg" },
      { name: "Vitamin E", amount: "0.42", unit: "mg" },
      { name: "Vitamin K", amount: "0.5", unit: "µg" },
    ],
    minerals: [
      { name: "Calcium", amount: "21", unit: "mg" },
      { name: "Iron", amount: "2.1", unit: "mg" },
      { name: "Potassium", amount: "143", unit: "mg" },
      { name: "Magnesium", amount: "57", unit: "mg" },
      { name: "Sodium", amount: "9", unit: "mg" },
      { name: "Zinc", amount: "1.15", unit: "mg" },
    ],
    healthRating: 9,
    confidence: 96,
    description:
      "Heart-healthy whole grain, rich in cholesterol-lowering beta-glucan.",
  },
  bread: {
    foodName: "Whole Wheat Bread",
    ingredients: ["Whole wheat flour", "Fiber", "B vitamins", "Iron", "Yeast"],
    quantity: "2 slices (56g)",
    waterPercent: 38,
    calories: 138,
    protein: 5.9,
    carbs: 27.8,
    fats: 2.0,
    fiber: 3.8,
    sugar: 3.2,
    vitamins: [
      { name: "Vitamin A", amount: "0", unit: "µg" },
      { name: "Vitamin B", amount: "0.2", unit: "mg" },
      { name: "Vitamin C", amount: "0", unit: "mg" },
      { name: "Vitamin D", amount: "0", unit: "µg" },
      { name: "Vitamin E", amount: "0.27", unit: "mg" },
      { name: "Vitamin K", amount: "0", unit: "µg" },
    ],
    minerals: [
      { name: "Calcium", amount: "60", unit: "mg" },
      { name: "Iron", amount: "1.5", unit: "mg" },
      { name: "Potassium", amount: "142", unit: "mg" },
      { name: "Magnesium", amount: "46", unit: "mg" },
      { name: "Sodium", amount: "264", unit: "mg" },
      { name: "Zinc", amount: "1.0", unit: "mg" },
    ],
    healthRating: 7,
    confidence: 94,
    description: "Whole grain bread with good fiber and B vitamins.",
  },
  pasta: {
    foodName: "Pasta (Cooked)",
    ingredients: [
      "Semolina flour",
      "Complex carbs",
      "Protein",
      "B vitamins",
      "Iron",
    ],
    quantity: "1 cup cooked (140g)",
    waterPercent: 63,
    calories: 220,
    protein: 8.1,
    carbs: 43.2,
    fats: 1.3,
    fiber: 2.5,
    sugar: 0.6,
    vitamins: [
      { name: "Vitamin A", amount: "0", unit: "µg" },
      { name: "Vitamin B", amount: "0.1", unit: "mg" },
      { name: "Vitamin C", amount: "0", unit: "mg" },
      { name: "Vitamin D", amount: "0", unit: "µg" },
      { name: "Vitamin E", amount: "0.07", unit: "mg" },
      { name: "Vitamin K", amount: "0.1", unit: "µg" },
    ],
    minerals: [
      { name: "Calcium", amount: "10", unit: "mg" },
      { name: "Iron", amount: "1.8", unit: "mg" },
      { name: "Potassium", amount: "45", unit: "mg" },
      { name: "Magnesium", amount: "25", unit: "mg" },
      { name: "Sodium", amount: "1", unit: "mg" },
      { name: "Zinc", amount: "0.75", unit: "mg" },
    ],
    healthRating: 6,
    confidence: 94,
    description: "Energy-dense carbohydrate staple, moderate protein.",
  },
  quinoa: {
    foodName: "Quinoa (Cooked)",
    ingredients: [
      "Complete protein",
      "Complex carbs",
      "Fiber",
      "Iron",
      "Magnesium",
    ],
    quantity: "1 cup cooked (185g)",
    waterPercent: 72,
    calories: 222,
    protein: 8.1,
    carbs: 39.4,
    fats: 3.5,
    fiber: 5.2,
    sugar: 1.6,
    vitamins: [
      { name: "Vitamin A", amount: "0", unit: "µg" },
      { name: "Vitamin B", amount: "0.2", unit: "mg" },
      { name: "Vitamin C", amount: "0", unit: "mg" },
      { name: "Vitamin D", amount: "0", unit: "µg" },
      { name: "Vitamin E", amount: "1.17", unit: "mg" },
      { name: "Vitamin K", amount: "0", unit: "µg" },
    ],
    minerals: [
      { name: "Calcium", amount: "31", unit: "mg" },
      { name: "Iron", amount: "2.76", unit: "mg" },
      { name: "Potassium", amount: "318", unit: "mg" },
      { name: "Magnesium", amount: "118", unit: "mg" },
      { name: "Sodium", amount: "13", unit: "mg" },
      { name: "Zinc", amount: "2.0", unit: "mg" },
    ],
    healthRating: 9,
    confidence: 96,
    description: "One of few plant foods with complete protein profile.",
  },
  "wheat flour": {
    foodName: "Whole Wheat Flour",
    ingredients: [
      "Complex carbs",
      "Fiber",
      "Gluten protein",
      "B vitamins",
      "Iron",
    ],
    quantity: "1/4 cup (30g)",
    waterPercent: 12,
    calories: 102,
    protein: 4.0,
    carbs: 21.8,
    fats: 0.5,
    fiber: 3.6,
    sugar: 0.2,
    vitamins: [
      { name: "Vitamin A", amount: "0", unit: "µg" },
      { name: "Vitamin B", amount: "0.1", unit: "mg" },
      { name: "Vitamin C", amount: "0", unit: "mg" },
      { name: "Vitamin D", amount: "0", unit: "µg" },
      { name: "Vitamin E", amount: "0.27", unit: "mg" },
      { name: "Vitamin K", amount: "0.3", unit: "µg" },
    ],
    minerals: [
      { name: "Calcium", amount: "11", unit: "mg" },
      { name: "Iron", amount: "1.08", unit: "mg" },
      { name: "Potassium", amount: "107", unit: "mg" },
      { name: "Magnesium", amount: "34", unit: "mg" },
      { name: "Sodium", amount: "2", unit: "mg" },
      { name: "Zinc", amount: "0.85", unit: "mg" },
    ],
    healthRating: 7,
    confidence: 94,
    description: "Whole grain flour with fiber and essential nutrients.",
  },
  // Dairy
  milk: {
    foodName: "Whole Milk",
    ingredients: ["Water", "Fat", "Protein", "Lactose", "Calcium", "Vitamins"],
    quantity: "1 cup (244ml)",
    waterPercent: 88,
    calories: 149,
    protein: 8,
    carbs: 12,
    fats: 8,
    fiber: 0,
    sugar: 12,
    vitamins: [
      { name: "Vitamin A", amount: "112", unit: "µg" },
      { name: "Vitamin B", amount: "0.44", unit: "mg" },
      { name: "Vitamin C", amount: "0", unit: "mg" },
      { name: "Vitamin D", amount: "3.2", unit: "µg" },
      { name: "Vitamin E", amount: "0.12", unit: "mg" },
      { name: "Vitamin K", amount: "0.5", unit: "µg" },
    ],
    minerals: [
      { name: "Calcium", amount: "276", unit: "mg" },
      { name: "Iron", amount: "0.07", unit: "mg" },
      { name: "Potassium", amount: "322", unit: "mg" },
      { name: "Magnesium", amount: "24", unit: "mg" },
      { name: "Sodium", amount: "105", unit: "mg" },
      { name: "Zinc", amount: "0.98", unit: "mg" },
    ],
    healthRating: 8,
    confidence: 98,
    description: "Rich source of calcium and vitamin D for bone health.",
  },
  yogurt: {
    foodName: "Greek Yogurt (Plain)",
    ingredients: ["Protein", "Probiotics", "Calcium", "B12", "Potassium"],
    quantity: "1 cup (245g)",
    waterPercent: 81,
    calories: 130,
    protein: 17.3,
    carbs: 9.0,
    fats: 0.7,
    fiber: 0,
    sugar: 9.0,
    vitamins: [
      { name: "Vitamin A", amount: "4", unit: "µg" },
      { name: "Vitamin B", amount: "0.87", unit: "mg" },
      { name: "Vitamin C", amount: "0", unit: "mg" },
      { name: "Vitamin D", amount: "0", unit: "µg" },
      { name: "Vitamin E", amount: "0.05", unit: "mg" },
      { name: "Vitamin K", amount: "0.5", unit: "µg" },
    ],
    minerals: [
      { name: "Calcium", amount: "230", unit: "mg" },
      { name: "Iron", amount: "0.22", unit: "mg" },
      { name: "Potassium", amount: "354", unit: "mg" },
      { name: "Magnesium", amount: "22", unit: "mg" },
      { name: "Sodium", amount: "96", unit: "mg" },
      { name: "Zinc", amount: "1.34", unit: "mg" },
    ],
    healthRating: 9,
    confidence: 97,
    description: "Probiotic-rich dairy, excellent protein and gut health.",
  },
  cheese: {
    foodName: "Cheddar Cheese",
    ingredients: ["Protein", "Calcium", "Saturated fat", "B12", "Phosphorus"],
    quantity: "1 oz (28g)",
    waterPercent: 37,
    calories: 113,
    protein: 7.0,
    carbs: 0.4,
    fats: 9.3,
    fiber: 0,
    sugar: 0.1,
    vitamins: [
      { name: "Vitamin A", amount: "75", unit: "µg" },
      { name: "Vitamin B", amount: "0.02", unit: "mg" },
      { name: "Vitamin C", amount: "0", unit: "mg" },
      { name: "Vitamin D", amount: "0.1", unit: "µg" },
      { name: "Vitamin E", amount: "0.08", unit: "mg" },
      { name: "Vitamin K", amount: "2.8", unit: "µg" },
    ],
    minerals: [
      { name: "Calcium", amount: "202", unit: "mg" },
      { name: "Iron", amount: "0.19", unit: "mg" },
      { name: "Potassium", amount: "27", unit: "mg" },
      { name: "Magnesium", amount: "8", unit: "mg" },
      { name: "Sodium", amount: "174", unit: "mg" },
      { name: "Zinc", amount: "0.88", unit: "mg" },
    ],
    healthRating: 7,
    confidence: 96,
    description: "Good protein and calcium, but high in saturated fat.",
  },
  butter: {
    foodName: "Butter",
    ingredients: [
      "Saturated fat",
      "Vitamins A/D/E/K",
      "Fatty acids",
      "Cholesterol",
    ],
    quantity: "1 tablespoon (14g)",
    waterPercent: 17,
    calories: 102,
    protein: 0.1,
    carbs: 0,
    fats: 11.5,
    fiber: 0,
    sugar: 0,
    vitamins: [
      { name: "Vitamin A", amount: "97", unit: "µg" },
      { name: "Vitamin B", amount: "0", unit: "mg" },
      { name: "Vitamin C", amount: "0", unit: "mg" },
      { name: "Vitamin D", amount: "0.1", unit: "µg" },
      { name: "Vitamin E", amount: "0.33", unit: "mg" },
      { name: "Vitamin K", amount: "1.0", unit: "µg" },
    ],
    minerals: [
      { name: "Calcium", amount: "3", unit: "mg" },
      { name: "Iron", amount: "0", unit: "mg" },
      { name: "Potassium", amount: "3", unit: "mg" },
      { name: "Magnesium", amount: "0", unit: "mg" },
      { name: "Sodium", amount: "82", unit: "mg" },
      { name: "Zinc", amount: "0.01", unit: "mg" },
    ],
    healthRating: 5,
    confidence: 98,
    description: "High-calorie dairy fat, use in moderation.",
  },
  // Snacks / Others
  "peanut butter": {
    foodName: "Peanut Butter",
    ingredients: [
      "Peanut protein",
      "Healthy fats",
      "Fiber",
      "Magnesium",
      "Vitamin E",
    ],
    quantity: "2 tablespoons (32g)",
    waterPercent: 1,
    calories: 190,
    protein: 8.0,
    carbs: 7.0,
    fats: 16,
    fiber: 1.9,
    sugar: 3.0,
    vitamins: [
      { name: "Vitamin A", amount: "0", unit: "µg" },
      { name: "Vitamin B", amount: "4.4", unit: "mg" },
      { name: "Vitamin C", amount: "0", unit: "mg" },
      { name: "Vitamin D", amount: "0", unit: "µg" },
      { name: "Vitamin E", amount: "4.18", unit: "mg" },
      { name: "Vitamin K", amount: "0.2", unit: "µg" },
    ],
    minerals: [
      { name: "Calcium", amount: "17", unit: "mg" },
      { name: "Iron", amount: "0.6", unit: "mg" },
      { name: "Potassium", amount: "214", unit: "mg" },
      { name: "Magnesium", amount: "49", unit: "mg" },
      { name: "Sodium", amount: "152", unit: "mg" },
      { name: "Zinc", amount: "0.85", unit: "mg" },
    ],
    healthRating: 8,
    confidence: 96,
    description: "Protein and healthy fat rich spread, great energy source.",
  },
  almonds: {
    foodName: "Almonds",
    ingredients: [
      "Monounsaturated fats",
      "Protein",
      "Vitamin E",
      "Magnesium",
      "Fiber",
    ],
    quantity: "1 oz (28g, ~23 almonds)",
    waterPercent: 5,
    calories: 164,
    protein: 6.0,
    carbs: 6.1,
    fats: 14.1,
    fiber: 3.5,
    sugar: 1.2,
    vitamins: [
      { name: "Vitamin A", amount: "0", unit: "µg" },
      { name: "Vitamin B", amount: "0.12", unit: "mg" },
      { name: "Vitamin C", amount: "0", unit: "mg" },
      { name: "Vitamin D", amount: "0", unit: "µg" },
      { name: "Vitamin E", amount: "7.27", unit: "mg" },
      { name: "Vitamin K", amount: "0", unit: "µg" },
    ],
    minerals: [
      { name: "Calcium", amount: "76", unit: "mg" },
      { name: "Iron", amount: "1.05", unit: "mg" },
      { name: "Potassium", amount: "208", unit: "mg" },
      { name: "Magnesium", amount: "76", unit: "mg" },
      { name: "Sodium", amount: "0", unit: "mg" },
      { name: "Zinc", amount: "0.89", unit: "mg" },
    ],
    healthRating: 9,
    confidence: 97,
    description: "Nutrient-dense nut, excellent for heart and brain health.",
  },
  "dark chocolate": {
    foodName: "Dark Chocolate (70%+)",
    ingredients: [
      "Flavonoids",
      "Theobromine",
      "Magnesium",
      "Iron",
      "Cocoa butter",
    ],
    quantity: "1 oz (28g)",
    waterPercent: 2,
    calories: 170,
    protein: 2.2,
    carbs: 13,
    fats: 12.1,
    fiber: 3.1,
    sugar: 6.8,
    vitamins: [
      { name: "Vitamin A", amount: "2", unit: "µg" },
      { name: "Vitamin B", amount: "0.07", unit: "mg" },
      { name: "Vitamin C", amount: "0", unit: "mg" },
      { name: "Vitamin D", amount: "0", unit: "µg" },
      { name: "Vitamin E", amount: "0.74", unit: "mg" },
      { name: "Vitamin K", amount: "3.8", unit: "µg" },
    ],
    minerals: [
      { name: "Calcium", amount: "20", unit: "mg" },
      { name: "Iron", amount: "3.37", unit: "mg" },
      { name: "Potassium", amount: "203", unit: "mg" },
      { name: "Magnesium", amount: "64", unit: "mg" },
      { name: "Sodium", amount: "6", unit: "mg" },
      { name: "Zinc", amount: "0.93", unit: "mg" },
    ],
    healthRating: 8,
    confidence: 94,
    description: "Antioxidant-rich treat, heart and mood benefits.",
  },
  honey: {
    foodName: "Honey",
    ingredients: [
      "Fructose",
      "Glucose",
      "Enzymes",
      "Antioxidants",
      "Trace minerals",
    ],
    quantity: "1 tablespoon (21g)",
    waterPercent: 17,
    calories: 64,
    protein: 0.1,
    carbs: 17.3,
    fats: 0,
    fiber: 0,
    sugar: 17.2,
    vitamins: [
      { name: "Vitamin A", amount: "0", unit: "µg" },
      { name: "Vitamin B", amount: "0.008", unit: "mg" },
      { name: "Vitamin C", amount: "0.1", unit: "mg" },
      { name: "Vitamin D", amount: "0", unit: "µg" },
      { name: "Vitamin E", amount: "0.01", unit: "mg" },
      { name: "Vitamin K", amount: "0", unit: "µg" },
    ],
    minerals: [
      { name: "Calcium", amount: "1", unit: "mg" },
      { name: "Iron", amount: "0.09", unit: "mg" },
      { name: "Potassium", amount: "11", unit: "mg" },
      { name: "Magnesium", amount: "0", unit: "mg" },
      { name: "Sodium", amount: "1", unit: "mg" },
      { name: "Zinc", amount: "0.04", unit: "mg" },
    ],
    healthRating: 6,
    confidence: 96,
    description: "Natural sweetener with antimicrobial properties.",
  },
  "olive oil": {
    foodName: "Olive Oil (Extra Virgin)",
    ingredients: [
      "Oleic acid",
      "Polyphenols",
      "Vitamin E",
      "Vitamin K",
      "Omega-9",
    ],
    quantity: "1 tablespoon (13.5g)",
    waterPercent: 0,
    calories: 119,
    protein: 0,
    carbs: 0,
    fats: 13.5,
    fiber: 0,
    sugar: 0,
    vitamins: [
      { name: "Vitamin A", amount: "0", unit: "µg" },
      { name: "Vitamin B", amount: "0", unit: "mg" },
      { name: "Vitamin C", amount: "0", unit: "mg" },
      { name: "Vitamin D", amount: "0", unit: "µg" },
      { name: "Vitamin E", amount: "1.94", unit: "mg" },
      { name: "Vitamin K", amount: "8.1", unit: "µg" },
    ],
    minerals: [
      { name: "Calcium", amount: "0", unit: "mg" },
      { name: "Iron", amount: "0.07", unit: "mg" },
      { name: "Potassium", amount: "0", unit: "mg" },
      { name: "Magnesium", amount: "0", unit: "mg" },
      { name: "Sodium", amount: "0", unit: "mg" },
      { name: "Zinc", amount: "0", unit: "mg" },
    ],
    healthRating: 9,
    confidence: 97,
    description: "Heart-healthy fat, cornerstone of Mediterranean diet.",
  },
  pork: {
    foodName: "Pork (Lean)",
    ingredients: ["Protein", "B vitamins", "Zinc", "Selenium", "Creatine"],
    quantity: "100g cooked",
    waterPercent: 61,
    calories: 242,
    protein: 27.3,
    carbs: 0,
    fats: 14.3,
    fiber: 0,
    sugar: 0,
    vitamins: [
      { name: "Vitamin A", amount: "2", unit: "µg" },
      { name: "Vitamin B", amount: "0.9", unit: "mg" },
      { name: "Vitamin C", amount: "0", unit: "mg" },
      { name: "Vitamin D", amount: "0.8", unit: "µg" },
      { name: "Vitamin E", amount: "0.31", unit: "mg" },
      { name: "Vitamin K", amount: "0", unit: "µg" },
    ],
    minerals: [
      { name: "Calcium", amount: "19", unit: "mg" },
      { name: "Iron", amount: "0.87", unit: "mg" },
      { name: "Potassium", amount: "370", unit: "mg" },
      { name: "Magnesium", amount: "28", unit: "mg" },
      { name: "Sodium", amount: "62", unit: "mg" },
      { name: "Zinc", amount: "3.5", unit: "mg" },
    ],
    healthRating: 7,
    confidence: 96,
    description: "High-protein lean meat rich in B vitamins and zinc.",
  },
  lamb: {
    foodName: "Lamb",
    ingredients: ["Complete protein", "Heme iron", "B12", "Zinc", "Omega-3"],
    quantity: "100g cooked",
    waterPercent: 59,
    calories: 258,
    protein: 25.6,
    carbs: 0,
    fats: 16.5,
    fiber: 0,
    sugar: 0,
    vitamins: [
      { name: "Vitamin A", amount: "0", unit: "µg" },
      { name: "Vitamin B", amount: "0.14", unit: "mg" },
      { name: "Vitamin C", amount: "0", unit: "mg" },
      { name: "Vitamin D", amount: "0", unit: "µg" },
      { name: "Vitamin E", amount: "0.12", unit: "mg" },
      { name: "Vitamin K", amount: "0", unit: "µg" },
    ],
    minerals: [
      { name: "Calcium", amount: "17", unit: "mg" },
      { name: "Iron", amount: "2.55", unit: "mg" },
      { name: "Potassium", amount: "310", unit: "mg" },
      { name: "Magnesium", amount: "24", unit: "mg" },
      { name: "Sodium", amount: "77", unit: "mg" },
      { name: "Zinc", amount: "4.46", unit: "mg" },
    ],
    healthRating: 7,
    confidence: 95,
    description: "Red meat rich in iron and complete protein.",
  },
  sardine: {
    foodName: "Sardines",
    ingredients: [
      "Omega-3 fatty acids",
      "Calcium",
      "Vitamin D",
      "Protein",
      "Selenium",
    ],
    quantity: "100g",
    waterPercent: 60,
    calories: 208,
    protein: 24.6,
    carbs: 0,
    fats: 11.4,
    fiber: 0,
    sugar: 0,
    vitamins: [
      { name: "Vitamin A", amount: "54", unit: "µg" },
      { name: "Vitamin B", amount: "0.16", unit: "mg" },
      { name: "Vitamin C", amount: "0", unit: "mg" },
      { name: "Vitamin D", amount: "4.8", unit: "µg" },
      { name: "Vitamin E", amount: "2.04", unit: "mg" },
      { name: "Vitamin K", amount: "2.6", unit: "µg" },
    ],
    minerals: [
      { name: "Calcium", amount: "382", unit: "mg" },
      { name: "Iron", amount: "2.92", unit: "mg" },
      { name: "Potassium", amount: "397", unit: "mg" },
      { name: "Magnesium", amount: "39", unit: "mg" },
      { name: "Sodium", amount: "505", unit: "mg" },
      { name: "Zinc", amount: "1.28", unit: "mg" },
    ],
    healthRating: 9,
    confidence: 97,
    description: "Superfood fish: omega-3, calcium, and Vitamin D powerhouse.",
  },
  crab: {
    foodName: "Crab",
    ingredients: ["Lean protein", "B12", "Selenium", "Zinc", "Copper"],
    quantity: "100g cooked",
    waterPercent: 79,
    calories: 97,
    protein: 19.4,
    carbs: 0,
    fats: 1.6,
    fiber: 0,
    sugar: 0,
    vitamins: [
      { name: "Vitamin A", amount: "2", unit: "µg" },
      { name: "Vitamin B", amount: "0.05", unit: "mg" },
      { name: "Vitamin C", amount: "2.9", unit: "mg" },
      { name: "Vitamin D", amount: "0.4", unit: "µg" },
      { name: "Vitamin E", amount: "1.6", unit: "mg" },
      { name: "Vitamin K", amount: "0", unit: "µg" },
    ],
    minerals: [
      { name: "Calcium", amount: "89", unit: "mg" },
      { name: "Iron", amount: "0.74", unit: "mg" },
      { name: "Potassium", amount: "262", unit: "mg" },
      { name: "Magnesium", amount: "47", unit: "mg" },
      { name: "Sodium", amount: "395", unit: "mg" },
      { name: "Zinc", amount: "4.72", unit: "mg" },
    ],
    healthRating: 8,
    confidence: 94,
    description: "Low-calorie, high-protein seafood rich in minerals.",
  },
  kale: {
    foodName: "Kale",
    ingredients: ["Vitamin K", "Vitamin C", "Calcium", "Iron", "Antioxidants"],
    quantity: "100g raw",
    waterPercent: 84,
    calories: 49,
    protein: 4.3,
    carbs: 8.8,
    fats: 0.9,
    fiber: 3.6,
    sugar: 2.3,
    vitamins: [
      { name: "Vitamin A", amount: "500", unit: "µg" },
      { name: "Vitamin B", amount: "0.27", unit: "mg" },
      { name: "Vitamin C", amount: "120", unit: "mg" },
      { name: "Vitamin D", amount: "0", unit: "µg" },
      { name: "Vitamin E", amount: "1.54", unit: "mg" },
      { name: "Vitamin K", amount: "817", unit: "µg" },
    ],
    minerals: [
      { name: "Calcium", amount: "150", unit: "mg" },
      { name: "Iron", amount: "1.47", unit: "mg" },
      { name: "Potassium", amount: "491", unit: "mg" },
      { name: "Magnesium", amount: "47", unit: "mg" },
      { name: "Sodium", amount: "38", unit: "mg" },
      { name: "Zinc", amount: "0.56", unit: "mg" },
    ],
    healthRating: 10,
    confidence: 98,
    description: "Superfood leafy green packed with vitamins K, A, and C.",
  },
  chickpeas: {
    foodName: "Chickpeas (Cooked)",
    ingredients: ["Plant protein", "Fiber", "Folate", "Iron", "Complex carbs"],
    quantity: "100g cooked",
    waterPercent: 60,
    calories: 164,
    protein: 8.9,
    carbs: 27.4,
    fats: 2.6,
    fiber: 7.6,
    sugar: 4.8,
    vitamins: [
      { name: "Vitamin A", amount: "1", unit: "µg" },
      { name: "Vitamin B", amount: "0.54", unit: "mg" },
      { name: "Vitamin C", amount: "1.3", unit: "mg" },
      { name: "Vitamin D", amount: "0", unit: "µg" },
      { name: "Vitamin E", amount: "0.35", unit: "mg" },
      { name: "Vitamin K", amount: "4", unit: "µg" },
    ],
    minerals: [
      { name: "Calcium", amount: "49", unit: "mg" },
      { name: "Iron", amount: "2.89", unit: "mg" },
      { name: "Potassium", amount: "291", unit: "mg" },
      { name: "Magnesium", amount: "48", unit: "mg" },
      { name: "Sodium", amount: "7", unit: "mg" },
      { name: "Zinc", amount: "1.53", unit: "mg" },
    ],
    healthRating: 9,
    confidence: 97,
    description: "Versatile legume rich in plant protein and dietary fiber.",
  },
  "black beans": {
    foodName: "Black Beans",
    ingredients: ["Plant protein", "Anthocyanins", "Fiber", "Folate", "Iron"],
    quantity: "100g cooked",
    waterPercent: 66,
    calories: 132,
    protein: 8.9,
    carbs: 23.7,
    fats: 0.5,
    fiber: 8.7,
    sugar: 0.3,
    vitamins: [
      { name: "Vitamin A", amount: "0", unit: "µg" },
      { name: "Vitamin B", amount: "0.42", unit: "mg" },
      { name: "Vitamin C", amount: "0", unit: "mg" },
      { name: "Vitamin D", amount: "0", unit: "µg" },
      { name: "Vitamin E", amount: "0.87", unit: "mg" },
      { name: "Vitamin K", amount: "5.6", unit: "µg" },
    ],
    minerals: [
      { name: "Calcium", amount: "27", unit: "mg" },
      { name: "Iron", amount: "2.1", unit: "mg" },
      { name: "Potassium", amount: "355", unit: "mg" },
      { name: "Magnesium", amount: "70", unit: "mg" },
      { name: "Sodium", amount: "1", unit: "mg" },
      { name: "Zinc", amount: "1.12", unit: "mg" },
    ],
    healthRating: 9,
    confidence: 96,
    description: "Antioxidant-rich legume high in fiber and plant protein.",
  },
  walnuts: {
    foodName: "Walnuts",
    ingredients: [
      "Omega-3 ALA",
      "Protein",
      "Polyphenols",
      "Magnesium",
      "Vitamin E",
    ],
    quantity: "28g (1 oz)",
    waterPercent: 4,
    calories: 185,
    protein: 4.3,
    carbs: 3.9,
    fats: 18.5,
    fiber: 1.9,
    sugar: 0.7,
    vitamins: [
      { name: "Vitamin A", amount: "0", unit: "µg" },
      { name: "Vitamin B", amount: "0.15", unit: "mg" },
      { name: "Vitamin C", amount: "0.4", unit: "mg" },
      { name: "Vitamin D", amount: "0", unit: "µg" },
      { name: "Vitamin E", amount: "0.2", unit: "mg" },
      { name: "Vitamin K", amount: "0.8", unit: "µg" },
    ],
    minerals: [
      { name: "Calcium", amount: "28", unit: "mg" },
      { name: "Iron", amount: "0.82", unit: "mg" },
      { name: "Potassium", amount: "125", unit: "mg" },
      { name: "Magnesium", amount: "44", unit: "mg" },
      { name: "Sodium", amount: "1", unit: "mg" },
      { name: "Zinc", amount: "0.88", unit: "mg" },
    ],
    healthRating: 9,
    confidence: 97,
    description:
      "Brain-boosting nut rich in omega-3 fatty acids and antioxidants.",
  },
  peanuts: {
    foodName: "Peanuts",
    ingredients: ["Protein", "Healthy fats", "Niacin", "Folate", "Resveratrol"],
    quantity: "28g (1 oz)",
    waterPercent: 7,
    calories: 161,
    protein: 7.3,
    carbs: 4.6,
    fats: 14,
    fiber: 2.4,
    sugar: 1.1,
    vitamins: [
      { name: "Vitamin A", amount: "0", unit: "µg" },
      { name: "Vitamin B", amount: "0.18", unit: "mg" },
      { name: "Vitamin C", amount: "0", unit: "mg" },
      { name: "Vitamin D", amount: "0", unit: "µg" },
      { name: "Vitamin E", amount: "2.4", unit: "mg" },
      { name: "Vitamin K", amount: "0.3", unit: "µg" },
    ],
    minerals: [
      { name: "Calcium", amount: "26", unit: "mg" },
      { name: "Iron", amount: "1.3", unit: "mg" },
      { name: "Potassium", amount: "200", unit: "mg" },
      { name: "Magnesium", amount: "48", unit: "mg" },
      { name: "Sodium", amount: "5", unit: "mg" },
      { name: "Zinc", amount: "0.93", unit: "mg" },
    ],
    healthRating: 8,
    confidence: 97,
    description: "High-protein nut great for energy and satiety.",
  },
  "greek yogurt": {
    foodName: "Greek Yogurt",
    ingredients: ["Protein", "Probiotics", "Calcium", "B12", "Phosphorus"],
    quantity: "170g serving",
    waterPercent: 81,
    calories: 100,
    protein: 17,
    carbs: 6,
    fats: 0.7,
    fiber: 0,
    sugar: 6,
    vitamins: [
      { name: "Vitamin A", amount: "8", unit: "µg" },
      { name: "Vitamin B", amount: "0.07", unit: "mg" },
      { name: "Vitamin C", amount: "0", unit: "mg" },
      { name: "Vitamin D", amount: "0", unit: "µg" },
      { name: "Vitamin E", amount: "0.04", unit: "mg" },
      { name: "Vitamin K", amount: "0.2", unit: "µg" },
    ],
    minerals: [
      { name: "Calcium", amount: "187", unit: "mg" },
      { name: "Iron", amount: "0.11", unit: "mg" },
      { name: "Potassium", amount: "240", unit: "mg" },
      { name: "Magnesium", amount: "18", unit: "mg" },
      { name: "Sodium", amount: "61", unit: "mg" },
      { name: "Zinc", amount: "1.1", unit: "mg" },
    ],
    healthRating: 9,
    confidence: 98,
    description: "Probiotic-rich, high-protein dairy with gut health benefits.",
  },
  "cottage cheese": {
    foodName: "Cottage Cheese",
    ingredients: ["Casein protein", "Calcium", "Phosphorus", "B12", "Selenium"],
    quantity: "100g",
    waterPercent: 80,
    calories: 98,
    protein: 11.1,
    carbs: 3.4,
    fats: 4.3,
    fiber: 0,
    sugar: 2.7,
    vitamins: [
      { name: "Vitamin A", amount: "37", unit: "µg" },
      { name: "Vitamin B", amount: "0.04", unit: "mg" },
      { name: "Vitamin C", amount: "0", unit: "mg" },
      { name: "Vitamin D", amount: "0", unit: "µg" },
      { name: "Vitamin E", amount: "0.08", unit: "mg" },
      { name: "Vitamin K", amount: "0.3", unit: "µg" },
    ],
    minerals: [
      { name: "Calcium", amount: "83", unit: "mg" },
      { name: "Iron", amount: "0.07", unit: "mg" },
      { name: "Potassium", amount: "104", unit: "mg" },
      { name: "Magnesium", amount: "8", unit: "mg" },
      { name: "Sodium", amount: "364", unit: "mg" },
      { name: "Zinc", amount: "0.47", unit: "mg" },
    ],
    healthRating: 8,
    confidence: 96,
    description: "Slow-digesting casein protein, great for muscle recovery.",
  },
  "whey protein": {
    foodName: "Whey Protein Powder",
    ingredients: ["Whey isolate", "BCAA", "Leucine", "Calcium", "Lactase"],
    quantity: "30g serving",
    waterPercent: 4,
    calories: 120,
    protein: 25,
    carbs: 3,
    fats: 1.5,
    fiber: 0,
    sugar: 2,
    vitamins: [
      { name: "Vitamin A", amount: "0", unit: "µg" },
      { name: "Vitamin B", amount: "0.1", unit: "mg" },
      { name: "Vitamin C", amount: "0", unit: "mg" },
      { name: "Vitamin D", amount: "0", unit: "µg" },
      { name: "Vitamin E", amount: "0", unit: "mg" },
      { name: "Vitamin K", amount: "0", unit: "µg" },
    ],
    minerals: [
      { name: "Calcium", amount: "130", unit: "mg" },
      { name: "Iron", amount: "0.4", unit: "mg" },
      { name: "Potassium", amount: "160", unit: "mg" },
      { name: "Magnesium", amount: "25", unit: "mg" },
      { name: "Sodium", amount: "80", unit: "mg" },
      { name: "Zinc", amount: "1.5", unit: "mg" },
    ],
    healthRating: 8,
    confidence: 97,
    description: "Complete protein supplement with all essential amino acids.",
  },
  pomegranate: {
    foodName: "Pomegranate",
    ingredients: [
      "Punicalagins",
      "Ellagic acid",
      "Vitamin C",
      "Folate",
      "Potassium",
    ],
    quantity: "100g arils",
    waterPercent: 78,
    calories: 83,
    protein: 1.7,
    carbs: 18.7,
    fats: 1.2,
    fiber: 4,
    sugar: 13.7,
    vitamins: [
      { name: "Vitamin A", amount: "0", unit: "µg" },
      { name: "Vitamin B", amount: "0.07", unit: "mg" },
      { name: "Vitamin C", amount: "10.2", unit: "mg" },
      { name: "Vitamin D", amount: "0", unit: "µg" },
      { name: "Vitamin E", amount: "0.6", unit: "mg" },
      { name: "Vitamin K", amount: "16.4", unit: "µg" },
    ],
    minerals: [
      { name: "Calcium", amount: "10", unit: "mg" },
      { name: "Iron", amount: "0.3", unit: "mg" },
      { name: "Potassium", amount: "236", unit: "mg" },
      { name: "Magnesium", amount: "12", unit: "mg" },
      { name: "Sodium", amount: "3", unit: "mg" },
      { name: "Zinc", amount: "0.35", unit: "mg" },
    ],
    healthRating: 10,
    confidence: 96,
    description:
      "Antioxidant superfruit with powerful anti-inflammatory properties.",
  },
  dates: {
    foodName: "Dates (Medjool)",
    ingredients: [
      "Natural sugars",
      "Fiber",
      "Potassium",
      "Magnesium",
      "Antioxidants",
    ],
    quantity: "2 dates (48g)",
    waterPercent: 21,
    calories: 133,
    protein: 0.8,
    carbs: 36,
    fats: 0.1,
    fiber: 3.2,
    sugar: 32,
    vitamins: [
      { name: "Vitamin A", amount: "7", unit: "µg" },
      { name: "Vitamin B", amount: "0.07", unit: "mg" },
      { name: "Vitamin C", amount: "0.4", unit: "mg" },
      { name: "Vitamin D", amount: "0", unit: "µg" },
      { name: "Vitamin E", amount: "0.04", unit: "mg" },
      { name: "Vitamin K", amount: "2.7", unit: "µg" },
    ],
    minerals: [
      { name: "Calcium", amount: "34", unit: "mg" },
      { name: "Iron", amount: "0.9", unit: "mg" },
      { name: "Potassium", amount: "334", unit: "mg" },
      { name: "Magnesium", amount: "29", unit: "mg" },
      { name: "Sodium", amount: "1", unit: "mg" },
      { name: "Zinc", amount: "0.22", unit: "mg" },
    ],
    healthRating: 7,
    confidence: 97,
    description: "Energy-dense natural sweetener with fiber and minerals.",
  },
  "brown rice": {
    foodName: "Brown Rice (Cooked)",
    ingredients: [
      "Complex carbs",
      "Fiber",
      "Manganese",
      "Magnesium",
      "B vitamins",
    ],
    quantity: "100g cooked",
    waterPercent: 73,
    calories: 111,
    protein: 2.6,
    carbs: 23,
    fats: 0.9,
    fiber: 1.8,
    sugar: 0.4,
    vitamins: [
      { name: "Vitamin A", amount: "0", unit: "µg" },
      { name: "Vitamin B", amount: "0.1", unit: "mg" },
      { name: "Vitamin C", amount: "0", unit: "mg" },
      { name: "Vitamin D", amount: "0", unit: "µg" },
      { name: "Vitamin E", amount: "0.04", unit: "mg" },
      { name: "Vitamin K", amount: "1.9", unit: "µg" },
    ],
    minerals: [
      { name: "Calcium", amount: "10", unit: "mg" },
      { name: "Iron", amount: "0.53", unit: "mg" },
      { name: "Potassium", amount: "79", unit: "mg" },
      { name: "Magnesium", amount: "43", unit: "mg" },
      { name: "Sodium", amount: "5", unit: "mg" },
      { name: "Zinc", amount: "0.63", unit: "mg" },
    ],
    healthRating: 8,
    confidence: 97,
    description: "Whole grain with more fiber and nutrients than white rice.",
  },
  asparagus: {
    foodName: "Asparagus",
    ingredients: ["Folate", "Vitamin K", "Glutathione", "Chromium", "Inulin"],
    quantity: "100g",
    waterPercent: 93,
    calories: 20,
    protein: 2.2,
    carbs: 3.7,
    fats: 0.1,
    fiber: 2.1,
    sugar: 1.9,
    vitamins: [
      { name: "Vitamin A", amount: "38", unit: "µg" },
      { name: "Vitamin B", amount: "0.08", unit: "mg" },
      { name: "Vitamin C", amount: "5.6", unit: "mg" },
      { name: "Vitamin D", amount: "0", unit: "µg" },
      { name: "Vitamin E", amount: "1.13", unit: "mg" },
      { name: "Vitamin K", amount: "41.6", unit: "µg" },
    ],
    minerals: [
      { name: "Calcium", amount: "24", unit: "mg" },
      { name: "Iron", amount: "2.14", unit: "mg" },
      { name: "Potassium", amount: "202", unit: "mg" },
      { name: "Magnesium", amount: "14", unit: "mg" },
      { name: "Sodium", amount: "2", unit: "mg" },
      { name: "Zinc", amount: "0.54", unit: "mg" },
    ],
    healthRating: 9,
    confidence: 95,
    description: "Low-calorie vegetable with folate and prebiotic fiber.",
  },
  coconut: {
    foodName: "Coconut (Fresh)",
    ingredients: [
      "Medium-chain triglycerides",
      "Fiber",
      "Manganese",
      "Copper",
      "Lauric acid",
    ],
    quantity: "100g fresh meat",
    waterPercent: 47,
    calories: 354,
    protein: 3.3,
    carbs: 15.2,
    fats: 33.5,
    fiber: 9,
    sugar: 6.2,
    vitamins: [
      { name: "Vitamin A", amount: "0", unit: "µg" },
      { name: "Vitamin B", amount: "0.05", unit: "mg" },
      { name: "Vitamin C", amount: "3.3", unit: "mg" },
      { name: "Vitamin D", amount: "0", unit: "µg" },
      { name: "Vitamin E", amount: "0.24", unit: "mg" },
      { name: "Vitamin K", amount: "0.2", unit: "µg" },
    ],
    minerals: [
      { name: "Calcium", amount: "14", unit: "mg" },
      { name: "Iron", amount: "2.43", unit: "mg" },
      { name: "Potassium", amount: "356", unit: "mg" },
      { name: "Magnesium", amount: "32", unit: "mg" },
      { name: "Sodium", amount: "20", unit: "mg" },
      { name: "Zinc", amount: "1.1", unit: "mg" },
    ],
    healthRating: 7,
    confidence: 94,
    description:
      "Rich in MCT fats and fiber, unique tropical nutrition profile.",
  },
};

function analyzeFoodName(input: string): NutritionData | null {
  const key = input.toLowerCase().trim();
  for (const [k, v] of Object.entries(FOOD_DATABASE)) {
    if (key.includes(k) || k.includes(key)) return v;
  }
  return null;
}

function HealthBadge({ rating }: { rating: number }) {
  const color =
    rating >= 9
      ? "bg-green-500"
      : rating >= 7
        ? "bg-yellow-400"
        : rating >= 5
          ? "bg-orange-400"
          : "bg-red-500";
  const label =
    rating >= 9
      ? "Excellent"
      : rating >= 7
        ? "Good"
        : rating >= 5
          ? "Fair"
          : "Poor";
  return (
    <div className="flex items-center gap-2">
      <div className={`w-3 h-3 rounded-full ${color}`} />
      <span className="font-semibold">{label}</span>
      <div className="flex gap-0.5">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
          <Star
            key={n}
            className={`w-3 h-3 ${n <= rating ? "text-yellow-400 fill-yellow-400" : "text-gray-200 fill-gray-200"}`}
          />
        ))}
      </div>
      <span className="text-sm text-muted-foreground">{rating}/10</span>
    </div>
  );
}

const MACRO_CONFIG = [
  {
    label: "Calories",
    key: "calories" as const,
    icon: Flame,
    unit: "kcal",
    color: "bg-orange-400",
    max: 500,
  },
  {
    label: "Protein",
    key: "protein" as const,
    icon: Beef,
    unit: "g",
    color: "bg-blue-400",
    max: 50,
  },
  {
    label: "Carbs",
    key: "carbs" as const,
    icon: Wheat,
    unit: "g",
    color: "bg-yellow-400",
    max: 100,
  },
  {
    label: "Fats",
    key: "fats" as const,
    icon: Fish,
    unit: "g",
    color: "bg-red-400",
    max: 50,
  },
  {
    label: "Fiber",
    key: "fiber" as const,
    icon: Leaf,
    unit: "g",
    color: "bg-green-400",
    max: 20,
  },
  {
    label: "Sugar",
    key: "sugar" as const,
    icon: Apple,
    unit: "g",
    color: "bg-pink-400",
    max: 50,
  },
];

const SUGGESTIONS = [
  "Apple",
  "Banana",
  "Mango",
  "Strawberry",
  "Blueberry",
  "Broccoli",
  "Spinach",
  "Carrot",
  "Tomato",
  "Sweet Potato",
  "Chicken",
  "Egg",
  "Salmon",
  "Tuna",
  "Lentils",
  "Rice",
  "Oats",
  "Quinoa",
  "Milk",
  "Yogurt",
  "Almonds",
  "Peanut Butter",
  "Dark Chocolate",
  "Tofu",
  "Beef",
];

const PROTEIN_LOG_KEY = "foodProteinLog";

function getLastSevenDays() {
  const days: { date: string; label: string }[] = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const date = d.toISOString().slice(0, 10);
    const label = d.toLocaleDateString("en-US", { weekday: "short" });
    days.push({ date, label });
  }
  return days;
}

function loadProteinLog(): ProteinLogEntry[] {
  try {
    return JSON.parse(localStorage.getItem(PROTEIN_LOG_KEY) || "[]");
  } catch {
    return [];
  }
}

function saveProteinLog(log: ProteinLogEntry[]) {
  localStorage.setItem(PROTEIN_LOG_KEY, JSON.stringify(log));
}

function WeeklyProteinChart() {
  const [log, setLog] = useState<ProteinLogEntry[]>(loadProteinLog);

  useEffect(() => {
    const onStorage = () => setLog(loadProteinLog());
    window.addEventListener("foodProteinLogUpdated", onStorage);
    return () => window.removeEventListener("foodProteinLogUpdated", onStorage);
  }, []);

  const sevenDays = getLastSevenDays();

  const chartData = sevenDays.map(({ date, label }) => {
    const total = log
      .filter((e) => e.date === date)
      .reduce((sum, e) => sum + e.protein, 0);
    return { label, protein: Math.round(total * 10) / 10 };
  });

  const weekTotal = chartData.reduce((s, d) => s + d.protein, 0);
  const dailyAvg = weekTotal > 0 ? Math.round((weekTotal / 7) * 10) / 10 : 0;

  function handleClear() {
    saveProteinLog([]);
    setLog([]);
  }

  return (
    <Card className="mb-6 shadow-md border-blue-100">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base flex items-center gap-2">
            📊 Weekly Protein Intake (Last 7 Days)
          </CardTitle>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleClear}
            className="text-red-500 hover:text-red-700 hover:bg-red-50 gap-1"
            data-ocid="protein_chart.delete_button"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Clear History
          </Button>
        </div>
        <div className="flex gap-4 text-sm mt-1">
          <span className="text-muted-foreground">
            This week&apos;s total:{" "}
            <span className="font-bold text-blue-600">
              {Math.round(weekTotal * 10) / 10}g protein
            </span>
          </span>
          <span className="text-muted-foreground">
            Daily avg:{" "}
            <span className="font-bold text-blue-500">{dailyAvg}g</span>
          </span>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <ResponsiveContainer width="100%" height={220}>
          <BarChart
            data={chartData}
            margin={{ top: 8, right: 8, left: -16, bottom: 0 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="label" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} unit="g" />
            <Tooltip
              formatter={(value: number) => [`${value}g`, "Protein"]}
              contentStyle={{
                borderRadius: "8px",
                border: "1px solid #e2e8f0",
              }}
            />
            <Bar dataKey="protein" fill="#3b82f6" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

export default function FoodAnalyzerPage() {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState<NutritionData | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [loading, setLoading] = useState(false);

  function logProtein(foodName: string, protein: number) {
    const today = new Date().toISOString().slice(0, 10);
    const log = loadProteinLog();
    log.push({ date: today, foodName, protein });
    saveProteinLog(log);
    window.dispatchEvent(new Event("foodProteinLogUpdated"));
  }

  function handleAnalyze(foodName?: string) {
    const input = foodName ?? query;
    if (!input.trim()) return;
    setLoading(true);
    setNotFound(false);
    setResult(null);
    setTimeout(() => {
      const data = analyzeFoodName(input);
      if (data) {
        setResult(data);
        logProtein(data.foodName, data.protein);
      } else {
        setNotFound(true);
      }
      setLoading(false);
    }, 900);
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50">
      <AppHeader />
      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-800 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
            <Apple className="w-4 h-4" />
            AI Food Nutrition Analyzer
          </div>
          <h1 className="text-3xl font-extrabold text-foreground mb-2">
            Analyze Your Food
          </h1>
          <p className="text-muted-foreground">
            Enter any food name to get full nutrition breakdown, vitamins,
            minerals, and health rating.
          </p>
        </motion.div>

        {/* Weekly Protein Chart */}
        <WeeklyProteinChart />

        {/* Search bar */}
        <Card className="mb-6 shadow-md">
          <CardContent className="pt-6">
            <div className="flex gap-2">
              <Input
                placeholder="Type food name (e.g. Chicken, Salmon, Quinoa, Broccoli...)"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleAnalyze()}
                className="text-base"
                data-ocid="food.input"
              />
              <Button
                onClick={() => handleAnalyze()}
                disabled={loading || !query.trim()}
                className="gap-2 px-6"
                data-ocid="food.primary_button"
              >
                {loading ? (
                  <span className="animate-spin">⟳</span>
                ) : (
                  <Search className="w-4 h-4" />
                )}
                Analyze
              </Button>
            </div>
            <div className="flex flex-wrap gap-1.5 mt-3">
              <span className="text-xs text-muted-foreground self-center">
                Try:
              </span>
              {SUGGESTIONS.map((s) => (
                <button
                  type="button"
                  key={s}
                  onClick={() => {
                    setQuery(s);
                    handleAnalyze(s);
                  }}
                  className="text-xs bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 px-2.5 py-1 rounded-full transition-colors"
                >
                  {s}
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        <AnimatePresence>
          {notFound && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-12 text-muted-foreground"
            >
              <p className="text-lg">Food not found in database.</p>
              <p className="text-sm mt-1">Try one of the suggestions above.</p>
            </motion.div>
          )}

          {result && (
            <motion.div
              key={result.foodName}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              {/* Header card */}
              <Card className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white border-0 shadow-lg">
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between flex-wrap gap-4">
                    <div>
                      <h2 className="text-2xl font-extrabold">
                        {result.foodName}
                      </h2>
                      <p className="text-emerald-100 text-sm mt-1">
                        {result.description}
                      </p>
                      <p className="text-emerald-200 text-xs mt-1">
                        📦 {result.quantity}
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-bold">
                        {result.calories}
                      </div>
                      <div className="text-emerald-200 text-sm">kcal</div>
                      <Badge className="bg-white/20 text-white border-0 mt-1">
                        Confidence: {result.confidence}%
                      </Badge>
                    </div>
                  </div>
                  <div className="mt-4">
                    <HealthBadge rating={result.healthRating} />
                  </div>
                </CardContent>
              </Card>

              {/* Water % */}
              <Card className="shadow-sm">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base flex items-center gap-2">
                    <Droplets className="w-4 h-4 text-blue-400" />
                    Water Content
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-3">
                    <Progress
                      value={result.waterPercent}
                      className="flex-1 h-3"
                    />
                    <span className="font-bold text-blue-600 min-w-12 text-right">
                      {result.waterPercent}%
                    </span>
                  </div>
                </CardContent>
              </Card>

              {/* Macronutrients */}
              <Card className="shadow-sm">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">Macronutrients</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {MACRO_CONFIG.map(
                      ({ label, key, icon: Icon, unit, color, max }) => (
                        <div key={key} className="space-y-1.5">
                          <div className="flex items-center gap-1.5 text-sm font-medium">
                            <Icon className="w-3.5 h-3.5" />
                            {label}
                          </div>
                          <Progress
                            value={Math.min((result[key] / max) * 100, 100)}
                            className={`h-2 ${color}`}
                          />
                          <div className="text-xs text-muted-foreground">
                            {result[key]} {unit}
                          </div>
                        </div>
                      ),
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Ingredients */}
              <Card className="shadow-sm">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">Key Ingredients</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {result.ingredients.map((ing) => (
                      <Badge key={ing} variant="secondary" className="gap-1">
                        <CheckCircle2 className="w-3 h-3 text-green-500" />
                        {ing}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Vitamins & Minerals */}
              <div className="grid md:grid-cols-2 gap-6">
                <Card className="shadow-sm">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base">Vitamins</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {result.vitamins.map((v) => (
                        <div
                          key={v.name}
                          className="flex justify-between items-center text-sm"
                        >
                          <span className="text-muted-foreground">
                            {v.name}
                          </span>
                          <span className="font-medium">
                            {v.amount} {v.unit}
                          </span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="shadow-sm">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base">Minerals</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {result.minerals.map((m) => (
                        <div
                          key={m.name}
                          className="flex justify-between items-center text-sm"
                        >
                          <span className="text-muted-foreground">
                            {m.name}
                          </span>
                          <span className="font-medium">
                            {m.amount} {m.unit}
                          </span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
