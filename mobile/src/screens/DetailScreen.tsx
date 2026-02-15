import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Linking,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import api from "../services/api";
import AppButton from "../components/AppButton";
import { SafeAreaView } from "react-native-safe-area-context";

const DetailScreen = ({ route, navigation }: any) => {
  const { id } = route.params;
  const [recipe, setRecipe] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        const response = await api.get(`/recipes/${id}`);
        setRecipe(response.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    const checkFavorite = async () => {
      try {
        const res = await api.get("/users/favorites");
        if (res.data.some((fav: any) => fav._id === id || fav === id)) {
          setIsFavorite(true);
        }
      } catch (error) {
        console.error(error);
      }
    };

    fetchRecipe();
    checkFavorite();
  }, [id]);

  const toggleFavorite = async () => {
    try {
      if (isFavorite) {
        await api.delete(`/users/favorite/${id}`);
        setIsFavorite(false);
      } else {
        await api.post(`/users/favorite/${id}`);
        setIsFavorite(true);
      }
    } catch (error) {
      console.error(error);
    }
  };

  if (loading)
    return (
      <View style={styles.center}>
        <ActivityIndicator color="#F08A5D" />
      </View>
    );
  if (!recipe)
    return (
      <View style={styles.center}>
        <Text>Resep tidak ditemukan</Text>
      </View>
    );

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
        <View style={styles.imageContainer}>
          <Image source={{ uri: recipe.image }} style={styles.image} />
          <SafeAreaView style={styles.floatingHeader} edges={["top"]}>
            <TouchableOpacity
              onPress={() => navigation.goBack()}
              style={styles.iconBtn}
            >
              <Ionicons name="arrow-back" size={24} color="#374151" />
            </TouchableOpacity>
            <TouchableOpacity onPress={toggleFavorite} style={styles.iconBtn}>
              <Ionicons
                name={isFavorite ? "heart" : "heart-outline"}
                size={24}
                color={isFavorite ? "#EF4444" : "#374151"}
              />
            </TouchableOpacity>
          </SafeAreaView>
        </View>

        <View style={styles.content}>
          <Text style={styles.title}>{recipe.title}</Text>

          <View style={styles.metaContainer}>
            <View style={styles.metaItem}>
              <Ionicons name="time-outline" size={18} color="#F08A5D" />
              <Text style={styles.metaText}>{recipe.duration} Menit</Text>
            </View>
            <View style={styles.metaItem}>
              <Ionicons name="stats-chart-outline" size={18} color="#F08A5D" />
              <Text style={styles.metaText}>{recipe.difficulty}</Text>
            </View>
          </View>

          <Text style={styles.description}>{recipe.description}</Text>

          <Text style={styles.sectionTitle}>Bahan-bahan</Text>
          <View style={styles.listContainer}>
            {recipe.ingredients.map((ing: string, idx: number) => (
              <View key={idx} style={styles.listItem}>
                <View style={styles.bullet} />
                <Text style={styles.listText}>{ing}</Text>
              </View>
            ))}
          </View>

          <Text style={styles.sectionTitle}>Langkah Memasak</Text>
          <View style={styles.stepsContainer}>
            {recipe.steps.map((step: string, idx: number) => (
              <View key={idx} style={styles.stepItem}>
                <View style={styles.stepNumber}>
                  <Text style={styles.stepNumberText}>{idx + 1}</Text>
                </View>
                <Text style={styles.stepText}>{step}</Text>
              </View>
            ))}
          </View>

          {recipe.videoUrl && (
            <AppButton
              title="Tonton Video Tutorial"
              onPress={() => Linking.openURL(recipe.videoUrl)}
              style={{ marginTop: 20 }}
            />
          )}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  imageContainer: {
    height: 300,
    width: "100%",
    position: "relative",
  },
  image: {
    width: "100%",
    height: "100%",
  },
  floatingHeader: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 10,
  },
  iconBtn: {
    padding: 8,
    backgroundColor: "rgba(255,255,255,0.9)",
    borderRadius: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  content: {
    flex: 1,
    backgroundColor: "white",
    marginTop: -30,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#1F2937",
    marginBottom: 8,
  },
  metaContainer: {
    flexDirection: "row",
    marginBottom: 16,
    gap: 16,
  },
  metaItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  metaText: {
    color: "#6B7280",
    fontSize: 14,
  },
  description: {
    color: "#4B5563",
    lineHeight: 22,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1F2937",
    marginBottom: 12,
  },
  listContainer: {
    backgroundColor: "#FFF7ED",
    padding: 16,
    borderRadius: 12,
    marginBottom: 24,
  },
  listItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  bullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#F08A5D",
    marginRight: 10,
  },
  listText: {
    color: "#4B5563",
    fontSize: 14,
  },
  stepsContainer: {
    marginBottom: 20,
  },
  stepItem: {
    flexDirection: "row",
    marginBottom: 16,
  },
  stepNumber: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#F08A5D",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
    marginTop: 2,
  },
  stepNumberText: {
    color: "white",
    fontSize: 12,
    fontWeight: "bold",
  },
  stepText: {
    flex: 1,
    color: "#4B5563",
    fontSize: 14,
    lineHeight: 22,
  },
});

export default DetailScreen;
