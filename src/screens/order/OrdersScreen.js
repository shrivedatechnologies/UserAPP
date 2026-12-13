
import React, { useMemo, useState } from "react";
import {
    View,
    Text,
    Image,
    ScrollView,
    Pressable,
    StatusBar,
    Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { orderStyles as s } from "./OrdersScreen.styles";

const FOOD_IMAGES = {
    thali: require("../../images/indian-thali.jpg"),
    dal: require("../../images/dal-rice.jpg"),
    roti: require("../../images/roti-sabzi.jpg"),
    paneer: require("../../images/paneer-curry.jpg"),
};

const DEFAULT_ITEMS = [
    {
        id: "1",
        name: "Daily Veg Thali",
        description: "A wholesome homemade meal",
        ingredients: ["4 Chapatis", "Dal Tadka", "Seasonal Sabzi", "Rice"],
        price: 99,
        quantity: 1,
        image: FOOD_IMAGES.thali,
        tag: "BESTSELLER",
    },
    {
        id: "2",
        name: "Paneer Special Thali",
        description: "Rich, comforting and delicious",
        ingredients: ["Paneer Curry", "Jeera Rice", "Fresh Roti", "Salad"],
        price: 149,
        quantity: 1,
        image: FOOD_IMAGES.paneer,
        tag: "CHEF'S PICK",
    },
];

const DELIVERY_FEE = 20;

export default function OrdersScreen({ navigation, route }) {
    const insets = useSafeAreaInsets();

    const incomingCart = route?.params?.cart;

    const [items, setItems] = useState(() => {
        if (!Array.isArray(incomingCart) || incomingCart.length === 0) {
            return DEFAULT_ITEMS;
        }

        return incomingCart.map((item, index) => ({
            ...item,
            id: String(item.id ?? item.name ?? index),
            price: Number(item.price ?? item.amount ?? 0),
            quantity: Math.max(1, Number(item.quantity ?? 1)),
            image: item.image ?? FOOD_IMAGES.thali,
            ingredients: item.ingredients ?? [],
        }));
    });

    const subtotal = useMemo(
        () =>
            items.reduce(
                (sum, item) => sum + item.price * item.quantity,
                0
            ),
        [items]
    );

    const delivery = items.length ? DELIVERY_FEE : 0;
    const discount = subtotal >= 250 ? 20 : 0;
    const total = subtotal + delivery - discount;

    const totalQuantity = items.reduce(
        (sum, item) => sum + item.quantity,
        0
    );

    const updateQuantity = (id, amount) => {
        setItems((current) =>
            current
                .map((item) =>
                    item.id === id
                        ? { ...item, quantity: item.quantity + amount }
                        : item
                )
                .filter((item) => item.quantity > 0)
        );
    };

    const handleCheckout = () => {
        if (!items.length) {
            Alert.alert("Your cart is empty", "Add a meal to continue.");
            return;
        }

        Alert.alert(
            "Continue to checkout",
            `Your order total is ₹${total.toFixed(2)}.`,
            [{ text: "Continue" }, { text: "Cancel", style: "cancel" }]
        );
    };

    return (
        <View style={[s.screen, { paddingTop: insets.top }]}>
            <StatusBar barStyle="dark-content" backgroundColor="#FCFBF7" />

            {/* Top navigation */}
            <View style={s.header}>
                <Pressable
                    onPress={() => navigation?.goBack()}
                    style={s.backButton}
                    accessibilityRole="button"
                    accessibilityLabel="Go back"
                >
                    <Ionicons name="arrow-back" size={21} color="#244D35" />
                </Pressable>

                <View style={s.headerText}>
                    <Text style={s.headerTitle}>My basket</Text>
                    <Text style={s.headerSubtitle}>
                        {totalQuantity} {totalQuantity === 1 ? "item" : "items"} selected
                    </Text>
                </View>

                <View style={s.brandMark}>
                    <Ionicons name="leaf" size={22} color="#FFFFFF" />
                </View>
            </View>

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={s.scrollContent}
            >
                {/* Premium heading */}
                <View style={s.intro}>
                    <Text style={s.eyebrow}>MADE WITH CARE</Text>
                    <Text style={s.heading}>
                        Good food.{"\n"}
                        <Text style={s.headingAccent}>Good mood.</Text>
                    </Text>
                    <Text style={s.introText}>
                        Your favourite homemade meals, freshly prepared for you.
                    </Text>
                </View>

                {/* Delivery information */}
                <View style={s.deliveryCard}>
                    <View style={s.deliveryIcon}>
                        <Ionicons name="time-outline" size={22} color="#376D49" />
                    </View>
                    <View style={s.deliveryText}>
                        <Text style={s.deliveryTitle}>Freshly prepared</Text>
                        <Text style={s.deliverySubtitle}>
                            Made fresh when your order is confirmed
                        </Text>
                    </View>
                    <Ionicons name="chevron-forward" size={18} color="#92998E" />
                </View>

                <View style={s.sectionHeading}>
                    <View>
                        <Text style={s.sectionTitle}>Your selection</Text>
                        <Text style={s.sectionSubtitle}>
                            Delicious choices, all in one place
                        </Text>
                    </View>
                    <View style={s.countBadge}>
                        <Text style={s.countBadgeText}>{items.length}</Text>
                    </View>
                </View>

                {items.map((item, index) => (
                    <View key={item.id} style={s.foodCard}>
                        <View style={s.photoContainer}>
                            <Image
                                source={item.image}
                                style={s.foodPhoto}
                                resizeMode="cover"
                            />
                            {item.tag ? (
                                <View style={s.photoTag}>
                                    <Text style={s.photoTagText}>{item.tag}</Text>
                                </View>
                            ) : null}
                        </View>

                        <View style={s.foodInfo}>
                            <Text style={s.foodName}>{item.name}</Text>

                            <Text style={s.foodDescription} numberOfLines={2}>
                                {item.description || "Freshly prepared with care"}
                            </Text>

                            {item.ingredients.slice(0, 4).map((ingredient) => (
                                <View key={ingredient} style={s.ingredientRow}>
                                    <View style={s.ingredientDot} />
                                    <Text style={s.ingredientText} numberOfLines={1}>
                                        {ingredient}
                                    </Text>
                                </View>
                            ))}

                            <View style={s.foodBottom}>
                                <View>
                                    <Text style={s.priceCaption}>ITEM TOTAL</Text>
                                    <Text style={s.foodPrice}>
                                        ₹{(item.price * item.quantity).toFixed(0)}
                                    </Text>
                                </View>

                                <View style={s.quantityControl}>
                                    <Pressable
                                        onPress={() => updateQuantity(item.id, -1)}
                                        style={s.quantityButton}
                                        accessibilityLabel={`Remove one ${item.name}`}
                                    >
                                        <Ionicons name="remove" size={17} color="#28583B" />
                                    </Pressable>

                                    <Text style={s.quantityText}>{item.quantity}</Text>

                                    <Pressable
                                        onPress={() => updateQuantity(item.id, 1)}
                                        style={s.addQuantityButton}
                                        accessibilityLabel={`Add one ${item.name}`}
                                    >
                                        <Ionicons name="add" size={17} color="#FFFFFF" />
                                    </Pressable>
                                </View>
                            </View>
                        </View>
                    </View>
                ))}

                {items.length === 0 ? (
                    <View style={s.emptyState}>
                        <Ionicons name="restaurant-outline" size={46} color="#52775B" />
                        <Text style={s.emptyTitle}>Something delicious is missing</Text>
                        <Text style={s.emptySubtitle}>
                            Explore our menu and find your next favourite meal.
                        </Text>
                        <Pressable
                            style={s.menuButton}
                            onPress={() => navigation?.navigate("Menu")}
                        >
                            <Text style={s.menuButtonText}>Explore menu</Text>
                        </Pressable>
                    </View>
                ) : (
                    <>
                        <Pressable
                            style={s.addMoreButton}
                            onPress={() => navigation?.navigate("Menu")}
                        >
                            <Ionicons name="add-circle-outline" size={21} color="#28583B" />
                            <Text style={s.addMoreText}>Add another favourite</Text>
                            <Ionicons name="arrow-up-right" size={18} color="#28583B" />
                        </Pressable>

                        {/* Bill */}
                        <View style={s.billCard}>
                            <Text style={s.billTitle}>Order summary</Text>

                            <View style={s.billRow}>
                                <Text style={s.billLabel}>Item subtotal</Text>
                                <Text style={s.billValue}>₹{subtotal.toFixed(2)}</Text>
                            </View>

                            <View style={s.billRow}>
                                <Text style={s.billLabel}>Delivery fee</Text>
                                <Text style={s.billValue}>
                                    {delivery ? `₹${delivery.toFixed(2)}` : "FREE"}
                                </Text>
                            </View>

                            <View style={s.billRow}>
                                <Text style={s.billLabel}>Meal savings</Text>
                                <Text style={s.discountValue}>
                                    −₹{discount.toFixed(2)}
                                </Text>
                            </View>

                            {subtotal < 250 && (
                                <Text style={s.savingsHint}>
                                    Add ₹{250 - subtotal} more to unlock ₹20 off.
                                </Text>
                            )}

                            <View style={s.billDivider} />

                            <View style={s.totalRow}>
                                <View>
                                    <Text style={s.totalLabel}>Grand total</Text>
                                    <Text style={s.totalCaption}>Inclusive of listed charges</Text>
                                </View>
                                <Text style={s.totalValue}>₹{total.toFixed(2)}</Text>
                            </View>
                        </View>

                        <View style={s.footerNote}>
                            <Ionicons name="heart" size={14} color="#6D8B62" />
                            <Text style={s.footerNoteText}>
                                Homemade goodness in every bite.
                            </Text>
                        </View>
                    </>
                )}
            </ScrollView>

            {/* Fixed checkout bar */}
            {items.length > 0 && (
                <View
                    style={[
                        s.checkoutBar,
                        { paddingBottom: Math.max(insets.bottom, 12) },
                    ]}
                >
                    <View style={s.checkoutPrice}>
                        <Text style={s.checkoutCaption}>TOTAL PAYABLE</Text>
                        <Text style={s.checkoutAmount}>₹{total.toFixed(2)}</Text>
                    </View>

                    <Pressable
                        onPress={handleCheckout}
                        style={s.checkoutButton}
                        accessibilityRole="button"
                    >
                        <Text style={s.checkoutButtonText}>Checkout</Text>
                        <Ionicons name="arrow-forward" size={19} color="#FFFFFF" />
                    </Pressable>
                </View>
            )}
        </View>
    );
}
