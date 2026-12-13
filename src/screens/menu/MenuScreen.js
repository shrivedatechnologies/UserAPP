
import React, { useMemo, useState } from "react";
import {
    View,
    Text,
    TextInput,
    ScrollView,
    Pressable,
    StatusBar,
    Image,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { C } from "../../theme/colors";
import { menuStyles as s } from "./MenuScreen.styles";
import { LinearGradient } from "expo-linear-gradient";
import { MENU } from "../../constants/data";

const CATEGORIES = ["All", "Thali", "Meals", "Snacks", "Drinks"];

const FOODS = [
    {
        id: "1",
        name: "Daily Veg Thali",
        desc: "4 rotis, dal, sabzi, rice & salad",
        price: 99,
        rating: "4.8",
        category: "Thali",
        emoji: "🍱",
        tag: "Bestseller",
        color: "#FCE8C9",
        image: require("../../images/roti-sabzi.jpg")
    },
    {
        id: "2",
        name: "Special Maharashtrian Thali",
        desc: "Homestyle meal with seasonal sabzi",
        price: 149,
        rating: "4.9",
        category: "Thali",
        emoji: "🍛",
        tag: "Popular",
        color: "#F5E3CF",
        image: require("../../images/indian-thali.jpg")
    },
    {
        id: "3",
        name: "Dal Khichdi",
        desc: "Comforting khichdi with ghee",
        price: 79,
        rating: "4.7",
        category: "Meals",
        emoji: "🥘",
        tag: "",
        color: "#F8E9B9",
        image: require("../../images/dal-rice.jpg")
    },
    {
        id: "4",
        name: "Paneer Rice Bowl",
        desc: "Paneer curry served with rice",
        price: 119,
        rating: "4.8",
        category: "Meals",
        emoji: "🍲",
        tag: "Popular",
        color: "#F4DDC9",
        image: require("../../images/paneer-curry.jpg")
    },
    {
        id: "5",
        name: "Samosa",
        desc: "Crispy, spicy potato filling",
        price: 25,
        rating: "4.6",
        category: "Snacks",
        emoji: "🥟",
        tag: "",
        color: "#F8E6C9",
        image: require("../../images/biryani.jpg")
    },
    {
        id: "6",
        name: "Fresh Lime Water",
        desc: "Freshly prepared refreshing drink",
        price: 30,
        rating: "4.5",
        category: "Drinks",
        emoji: "🍋",
        tag: "",
        color: "#E5F0D5",
        image: require("../../images/roti-sabzi.jpg")
    },
];

export default function MenuScreen({ navigation }) {
    const insets = useSafeAreaInsets();
    const [category, setCategory] = useState("All");
    const [search, setSearch] = useState("");
    const [cart, setCart] = useState({});

    const filteredFoods = useMemo(
        () =>
            FOODS.filter(
                (food) =>
                    (category === "All" || food.category === category) &&
                    food.name.toLowerCase().includes(search.trim().toLowerCase())
            ),
        [category, search]
    );

    const cartCount = Object.values(cart).reduce((sum, qty) => sum + qty, 0);
    const cartTotal = FOODS.reduce(
        (sum, food) => sum + food.price * (cart[food.id] || 0),
        0
    );

    const changeQty = (id, amount) => {
        setCart((previous) => {
            const nextQty = Math.max(0, (previous[id] || 0) + amount);
            const next = { ...previous };

            if (nextQty === 0) {
                delete next[id];
            } else {
                next[id] = nextQty;
            }

            return next;
        });
    };

    return (
        <View style={[s.screen, { paddingTop: insets.top }]}>
            <StatusBar barStyle="dark-content" backgroundColor={C.cream || "#FFF9F0"} />

            <View style={s.header}>
                <View>
                    <Text style={s.eyebrow}>Lunch Pass</Text>
                    <Text style={s.title}>Our Menu <Text>🍽️</Text></Text>
                    <Text style={s.subtitle}>Fresh meals, made with love.</Text>
                </View>

                <Pressable
                    style={s.locationButton}
                    onPress={() => navigation.navigate("Address")}
                >
                    <Ionicons name="location-outline" size={21} color="#174A32" />
                </Pressable>
            </View>

            <View style={s.searchBox}>
                <Ionicons name="search-outline" size={21} color="#78827B" />
                <TextInput
                    value={search}
                    onChangeText={setSearch}
                    placeholder="Search your favourite food"
                    placeholderTextColor="#8B928C"
                    style={s.searchInput}
                    returnKeyType="search"
                />
                {search.length > 0 && (
                    <Pressable onPress={() => setSearch("")}>
                        <Ionicons name="close-circle" size={20} color="#78827B" />
                    </Pressable>
                )}
            </View>

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={[
                    s.content,
                    { paddingBottom: cartCount > 0 ? 110 : 30 },
                ]}
            >

                <LinearGradient
                    colors={["#FFF0CF", "#FFE2B0"]}
                    style={s.hero}
                >
                    <View style={s.banner}>
                        <View style={s.bannerText}>
                            <Text style={s.bannerLabel}>HOMESTYLE GOODNESS</Text>
                            <Text style={s.bannerTitle}>Ghar jaisa khana,</Text>
                            <Text style={s.bannerTitle}>har din ❤️</Text>
                            <Text style={s.bannerSub}>Meals starting at ₹79</Text>
                        </View>
                        <Image
                            source={require("../../images/indian-thali.jpg")}
                            style={s.bannerImage}
                            resizeMode="contain"
                        />
                    </View>
                </LinearGradient>


                <View style={s.sectionHeading}>
                    <Text style={s.sectionTitle}>Explore menu</Text>
                    <Text style={s.itemCount}>{filteredFoods.length} items</Text>
                </View>

                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={s.categories}
                >
                    {CATEGORIES.map((item) => {
                        const selected = category === item;

                        return (
                            <Pressable
                                key={item}
                                onPress={() => setCategory(item)}
                                style={[s.categoryChip, selected && s.categoryActive]}
                            >
                                <Text
                                    style={[
                                        s.categoryText,
                                        selected && s.categoryTextActive,
                                    ]}
                                >
                                    {item}
                                </Text>
                            </Pressable>
                        );
                    })}
                </ScrollView>

                <View style={s.foodList}>
                    {filteredFoods.map((food) => (
                        <View key={food.id} style={s.foodCard}>
                            <View style={[s.foodImage, { backgroundColor: food.color }]}>
                                <Image
                                    source={food.image}
                                    style={s.foodPhoto}
                                    resizeMode="cover"
                                />

                                {food.tag !== "" && (
                                    <View style={s.foodTag}>
                                        <Text style={s.foodTagText}>{food.tag}</Text>
                                    </View>
                                )}
                            </View>

                            <View style={s.foodInfo}>
                                <Text style={s.foodName}>{food.name}</Text>
                                <Text style={s.foodDesc} numberOfLines={2}>
                                    {food.desc}
                                </Text>

                                <View style={s.ratingRow}>
                                    <Ionicons name="star" size={14} color="#E5A12B" />
                                    <Text style={s.ratingText}>{food.rating}</Text>
                                    <Text style={s.dot}>·</Text>
                                    <Text style={s.categoryLabel}>{food.category}</Text>
                                </View>

                                <View style={s.foodBottom}>
                                    <Text style={s.price}>₹{food.price}</Text>

                                    {cart[food.id] ? (
                                        <View style={s.quantityControl}>
                                            <Pressable
                                                onPress={() => changeQty(food.id, -1)}
                                                style={s.qtyButton}
                                            >
                                                <Ionicons name="remove" size={17} color="#174A32" />
                                            </Pressable>
                                            <Text style={s.qtyText}>{cart[food.id]}</Text>
                                            <Pressable
                                                onPress={() => changeQty(food.id, 1)}
                                                style={s.qtyButton}
                                            >
                                                <Ionicons name="add" size={17} color="#174A32" />
                                            </Pressable>
                                        </View>
                                    ) : (
                                        <Pressable
                                            onPress={() => changeQty(food.id, 1)}
                                            style={s.addButton}
                                        >
                                            <Ionicons name="add" size={17} color="#174A32" />
                                            <Text style={s.addText}>Add</Text>
                                        </Pressable>
                                    )}
                                </View>
                            </View>
                        </View>
                    ))}

                    {filteredFoods.length === 0 && (
                        <View style={s.emptyState}>
                            <Text style={s.emptyEmoji}>🔎</Text>
                            <Text style={s.emptyTitle}>No dishes found</Text>
                            <Text style={s.emptyText}>
                                Try another food name or category.
                            </Text>
                            <Pressable
                                onPress={() => {
                                    setSearch("");
                                    setCategory("All");
                                }}
                                style={s.resetButton}
                            >
                                <Text style={s.resetText}>Show all dishes</Text>
                            </Pressable>
                        </View>
                    )}
                </View>
            </ScrollView>

            {cartCount > 0 && (
                <View style={[s.cartBar, { bottom: Math.max(insets.bottom, 12) + 8 }]}>
                    <View>
                        <Text style={s.cartCount}>
                            {cartCount} {cartCount === 1 ? "item" : "items"} added
                        </Text>
                        <Text style={s.cartTotal}>₹{cartTotal}</Text>
                    </View>

                    <Pressable
                        style={s.viewCartButton}
                        onPress={() =>
                            navigation.navigate("Orders", {
                                cart,
                                total: cartTotal,
                            })
                        }
                    >
                        <Text style={s.viewCartText}>View cart</Text>
                        <Ionicons name="arrow-forward" size={18} color="#FFFFFF" />
                    </Pressable>
                </View>
            )}
        </View>
    );
}
