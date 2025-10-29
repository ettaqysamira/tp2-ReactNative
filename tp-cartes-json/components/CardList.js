import React, { useState } from "react";
import {
  View,
  FlatList,
  StyleSheet,
  TextInput,
  Dimensions,
} from "react-native";
import CardItem from "./CardItem";
import cardsData from "../data/cards.json";

const screenWidth = Dimensions.get("window").width;

export function CardList() {
  const [search, setSearch] = useState("");
  const [cards, setCards] = useState(cardsData);

  const filteredCards = cards.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.search}
        placeholder="Rechercher (ex : React, Expo, Flexbox)"
        value={search}
        onChangeText={setSearch}
      />

     
      <FlatList
        data={filteredCards}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.cardWrapper}>
            <CardItem
              title={item.title}
              description={item.description}
              image={item.image}
            />
          </View>
        )}
        contentContainerStyle={{ paddingVertical: 16 }}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    backgroundColor: "#f6f7fb",
  },
  search: {
    width: screenWidth * 0.9,
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 8,
    marginTop: 16,
    fontSize: 16,
    elevation: 2,
  },
  cardWrapper: {
    width: screenWidth * 0.9,
    alignSelf: "center",
  },
});
