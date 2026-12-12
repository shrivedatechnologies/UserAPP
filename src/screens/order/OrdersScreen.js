
import React, { useState } from "react";
import {
    View,
    Text,
    ScrollView,
    Pressable,
    StatusBar,
    Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { orderStyles as s } from "./OrdersScreen.styles";

const COLORS = {
    green: "#174A32",
    cream: "#FFF9F0",
    muted: "#818981",
};

const SAMPLE_ORDERS = [
    {
        id: "DD1024",
        date: "Today, 12:30 PM",
        status: "Preparing",
        type: "active",
        items: "Daily Veg Thali × 2",
        amount: 198,
        emoji: "🍱",
        statusColor: "#E8A23B",
        statusBg: "#FFF0D8",
        description: "Your meal is being prepared fresh.",
    },
    {
        id: "DD1018",
        date: "Yesterday, 1:15 PM",
        status: "Delivered",
        type: "past",
        items: "Special Maharashtrian Thali × 1",
        amount: 149,
        emoji: "🍛",
        statusColor: "#247346",
        statusBg: "#E5F2E7",
        description: "Delivered successfully.",
    },
    {
        id: "DD1009",
        date: "08 Dec 2026, 8:10 PM",
        status: "Delivered",
        type: "past",
        items: "Dal Khichdi × 2",
        amount: 158,
        emoji: "🥘",
        statusColor: "#247346",
        statusBg: "#E5F2E7",
        description: "Delivered successfully.",
    },
];

export default function OrdersScreen({ navigation, route }) {
    const insets = useSafeAreaInsets();
    const [filter, setFilter] = useState("All");

    // Read cart details if MenuScreen navigated here with them.
    const cart = route?.params?.cart;
    const cartTotal = route?.params?.total;

    const hasCart = cart && Object.values(cart).some((qty) => qty > 0);

    const orders = SAMPLE_ORDERS.filter((order) => {
        if (filter === "Active") return order.type === "active";
        if (filter === "Past") return order.type === "past";
        return true;
    });

    const trackOrder = (order) => {
        Alert.alert(
            "Order " + order.id,
            order.type === "active"
                ? "Current status: " + order.status + "\n" + order.description
                : "This order has already been delivered."
        );
    };

    const reorder = (order) => {
        Alert.alert(
            "Reorder",
            `Would you like to order "${order.items}" again?`,
            [
                { text: "Cancel", style: "cancel" },
                {
                    text: "Browse menu",
                    onPress: () => navigation.navigate("Menu"),
                },
            ]
        );
    };

    return (
        <View style={[s.screen, { paddingTop: insets.top }]}>
            <StatusBar
                barStyle="dark-content"
                backgroundColor={COLORS.cream}
            />

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{
                    paddingBottom: Math.max(insets.bottom, 20) + 25,
                }}
            >
                <View style={s.header}>
                    <View>
                        <Text style={s.brand}>DABBA DAILY</Text>
                        <Text style={s.title}>My Orders</Text>
                        <Text style={s.subtitle}>
                            Your meals, all in one place.
                        </Text>
                    </View>

                    <View style={s.headerIcon}>
                        <Ionicons
                            name="receipt-outline"
                            size={27}
                            color={COLORS.green}
                        />
                    </View>
                </View>

                {hasCart && (
                    <View style={s.cartNotice}>
                        <View style={s.cartNoticeIcon}>
                            <Ionicons
                                name="cart-outline"
                                size={23}
                                color={COLORS.green}
                            />
                        </View>

                        <View style={s.cartNoticeText}>
                            <Text style={s.cartNoticeTitle}>Your cart is ready</Text>
                            <Text style={s.cartNoticeSubtitle}>
                                Total: ₹{cartTotal ?? 0}. Continue to the menu to review
                                your selection.
                            </Text>
                        </View>

                        <Pressable
                            onPress={() => navigation.navigate("Menu")}
                            style={s.cartAction}
                        >
                            <Ionicons
                                name="chevron-forward"
                                size={20}
                                color={COLORS.green}
                            />
                        </Pressable>
                    </View>
                )}

                <View style={s.summaryCard}>
                    <View style={s.summaryIcon}>
                        <Ionicons
                            name="fast-food-outline"
                            size={25}
                            color="#FFFFFF"
                        />
                    </View>

                    <View style={s.summaryText}>
                        <Text style={s.summaryTitle}>Good food, good mood!</Text>
                        <Text style={s.summarySubtitle}>
                            Check the status of your orders below.
                        </Text>
                    </View>
                </View>

                <View style={s.filterRow}>
                    {["All", "Active", "Past"].map((item) => {
                        const selected = filter === item;

                        return (
                            <Pressable
                                key={item}
                                onPress={() => setFilter(item)}
                                style={[
                                    s.filterButton,
                                    selected && s.filterSelected,
                                ]}
                            >
                                <Text
                                    style={[
                                        s.filterText,
                                        selected && s.filterTextSelected,
                                    ]}
                                >
                                    {item}
                                </Text>
                            </Pressable>
                        );
                    })}
                </View>

                <View style={s.listHeading}>
                    <Text style={s.sectionTitle}>
                        {filter === "Active"
                            ? "Active orders"
                            : filter === "Past"
                                ? "Order history"
                                : "Recent orders"}
                    </Text>
                    <Text style={s.countText}>{orders.length} orders</Text>
                </View>

                {orders.length > 0 ? (
                    <View style={s.orderList}>
                        {orders.map((order) => (
                            <View key={order.id} style={s.orderCard}>
                                <View style={s.orderTop}>
                                    <View style={s.foodIcon}>
                                        <Text style={s.foodEmoji}>{order.emoji}</Text>
                                    </View>

                                    <View style={s.orderInfo}>
                                        <Text style={s.orderId}>Order #{order.id}</Text>
                                        <Text style={s.orderDate}>{order.date}</Text>
                                    </View>

                                    <View
                                        style={[
                                            s.statusBadge,
                                            { backgroundColor: order.statusBg },
                                        ]}
                                    >
                                        <View
                                            style={[
                                                s.statusDot,
                                                { backgroundColor: order.statusColor },
                                            ]}
                                        />
                                        <Text
                                            style={[
                                                s.statusText,
                                                { color: order.statusColor },
                                            ]}
                                        >
                                            {order.status}
                                        </Text>
                                    </View>
                                </View>

                                <View style={s.separator} />

                                <Text style={s.itemsLabel}>ITEMS</Text>
                                <Text style={s.itemsText}>{order.items}</Text>

                                <View style={s.separator} />

                                <View style={s.orderBottom}>
                                    <View>
                                        <Text style={s.totalLabel}>Total amount</Text>
                                        <Text style={s.amount}>₹{order.amount}</Text>
                                    </View>

                                    <Pressable
                                        onPress={() => reorder(order)}
                                        style={s.reorderButton}
                                    >
                                        <Ionicons
                                            name="refresh-outline"
                                            size={16}
                                            color={COLORS.green}
                                        />
                                        <Text style={s.reorderText}>Reorder</Text>
                                    </Pressable>
                                </View>

                                {order.type === "active" && (
                                    <Pressable
                                        onPress={() => trackOrder(order)}
                                        style={s.trackButton}
                                    >
                                        <Ionicons
                                            name="navigate-outline"
                                            size={18}
                                            color="#FFFFFF"
                                        />
                                        <Text style={s.trackText}>Track order</Text>
                                        <Ionicons
                                            name="arrow-forward"
                                            size={17}
                                            color="#FFFFFF"
                                        />
                                    </Pressable>
                                )}
                            </View>
                        ))}
                    </View>
                ) : (
                    <View style={s.emptyCard}>
                        <View style={s.emptyIcon}>
                            <Ionicons
                                name="receipt-outline"
                                size={39}
                                color={COLORS.green}
                            />
                        </View>

                        <Text style={s.emptyTitle}>No orders here yet</Text>
                        <Text style={s.emptySubtitle}>
                            {filter === "Active"
                                ? "Your active orders will appear here."
                                : "Your delicious journey starts with your first order."}
                        </Text>

                        <Pressable
                            onPress={() => navigation.navigate("Menu")}
                            style={s.browseButton}
                        >
                            <Text style={s.browseButtonText}>Explore menu</Text>
                            <Ionicons
                                name="arrow-forward"
                                size={18}
                                color="#FFFFFF"
                            />
                        </Pressable>
                    </View>
                )}

                <Text style={s.footer}>
                    Fresh meals. Happy hearts. ❤️
                </Text>
            </ScrollView>
        </View>
    );
}
