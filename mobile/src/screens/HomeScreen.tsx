import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  Image,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import api from "../services/api";
import useAuthStore from "../store/authStore";
import RecipeCard from "../components/RecipeCard";
import { SafeAreaView } from "react-native-safe-area-context";

const HomeScreen = ({ navigation }: any) => {
  const { user } = useAuthStore();
  const [recipes, setRecipes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  const categories = [
    { name: "Kue", icon: "🎂" },
    { name: "Lauk", icon: "🍗" },
    { name: "Minuman", icon: "🥤" },
    { name: "Jajanan", icon: "🍪" },
  ];

  useEffect(() => {
    const fetchRecipes = async () => {
      setLoading(true);
      try {
        const response = await api.get(
          `/recipes?search=${search}&category=${category}`,
        );
        setRecipes(response.data.recipes);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    const timeoutId = setTimeout(() => {
      fetchRecipes();
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [search, category]);

  return (
    <View style={styles.container}>
      {/* Header Background */}
      <View style={styles.headerBackground}>
        <SafeAreaView edges={["top", "left", "right"]}>
          <View style={styles.headerContent}>
            <View>
              <Text style={styles.greeting}>Selamat Datang,</Text>
              <Text style={styles.username}>{user?.name || "Chef"}</Text>
            </View>
            <TouchableOpacity style={styles.notificationBtn}>
              <Ionicons name="notifications-outline" size={24} color="white" />
              <View style={styles.badge} />
            </TouchableOpacity>
          </View>

          <View style={styles.searchContainer}>
            <Ionicons
              name="search-outline"
              size={20}
              color="#9CA3AF"
              style={styles.searchIcon}
            />
            <TextInput
              placeholder="Cari menu..."
              style={styles.searchInput}
              value={search}
              onChangeText={setSearch}
            />
          </View>
        </SafeAreaView>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Categories */}
        <Text style={styles.sectionTitle}>Kategori</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesContainer}
        >
          <TouchableOpacity
            style={styles.categoryCode}
            onPress={() => setCategory("")}
          >
            <View
              style={[
                styles.categoryIcon,
                category === ""
                  ? styles.categoryActive
                  : styles.categoryInactive,
              ]}
            >
              <Text style={styles.categoryEmoji}>🍽️</Text>
            </View>
            <Text style={styles.categoryName}>Semua</Text>
          </TouchableOpacity>

          {categories.map((cat) => (
            <TouchableOpacity
              key={cat.name}
              style={styles.categoryCode}
              onPress={() => setCategory(cat.name === category ? "" : cat.name)}
            >
              <View
                style={[
                  styles.categoryIcon,
                  category === cat.name
                    ? styles.categoryActive
                    : styles.categoryInactive,
                ]}
              >
                <Text style={styles.categoryEmoji}>{cat.icon}</Text>
              </View>
              <Text style={styles.categoryName}>{cat.name}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Popular Menu */}
        <Text style={styles.sectionTitle}>Menu Populer</Text>
        {loading ? (
          <ActivityIndicator
            size="large"
            color="#F08A5D"
            style={{ marginTop: 20 }}
          />
        ) : recipes.length > 0 ? (
          recipes.map((recipe) => (
            <RecipeCard key={recipe._id} recipe={recipe} />
          ))
        ) : (
          <Text style={styles.emptyText}>Tidak ada resep ditemukan</Text>
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
  },
  headerBackground: {
    backgroundColor: "#F08A5D",
    paddingBottom: 24,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    paddingHorizontal: 24,
  },
  headerContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 10,
    marginBottom: 20,
  },
  greeting: {
    fontSize: 14,
    color: "rgba(255,255,255,0.9)",
  },
  username: {
    fontSize: 24,
    fontWeight: "bold",
    color: "white",
  },
  notificationBtn: {
    padding: 8,
    backgroundColor: "rgba(255,255,255,0.2)",
    borderRadius: 20,
    position: "relative",
  },
  badge: {
    position: "absolute",
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    backgroundColor: "#EF4444",
    borderRadius: 4,
    borderWidth: 1,
    borderColor: "white",
  },
  searchContainer: {
    backgroundColor: "white",
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    height: 48,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    height: "100%",
    fontSize: 16,
  },
  scrollContent: {
    padding: 24,
    paddingTop: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1F2937",
    marginBottom: 16,
  },
  categoriesContainer: {
    flexDirection: "row",
    marginBottom: 24,
  },
  categoryCode: {
    alignItems: "center",
    marginRight: 16,
  },
  categoryIcon: {
    width: 60,
    height: 60,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  categoryActive: {
    backgroundColor: "#F08A5D",
  },
  categoryInactive: {
    backgroundColor: "white",
  },
  categoryEmoji: {
    fontSize: 24,
  },
  categoryName: {
    fontSize: 12,
    color: "#4B5563",
    fontWeight: "500",
  },
  emptyText: {
    textAlign: "center",
    color: "#6B7280",
    marginTop: 20,
  },
});

export default HomeScreen;
