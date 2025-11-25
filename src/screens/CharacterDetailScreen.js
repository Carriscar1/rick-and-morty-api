import React, { use } from "react";
import { View, Text, Image, ActivityIndicator, ScrollView, SafeAreaView, StyleSheet } from "react-native";
import axios from "axios";
import React, { useState, useEffect } from 'react';


export default function CharacterDetailScreen({ route }) {
    const { id } = route.params;
    const [loading, setLoading] = React.useState(true);
    const [character, setCharacter] = React.useState(null);

    useEffect(() => {
        async function loadDetail() {
            try {
                const response = await axios.get(`https://rickandmortyapi.com/api/character/${id}`);
                setCharacter(response.data);
            } catch (error) {
                console.log("Erro ao buscar detalhes do personagem", error);
            } finally {
                setLoading(false);
            }
        }
    loadDetail();
}, [id]);

    if (loading) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <ActivityIndicator size="large" />
            </View>
        );
    }

    if (!character) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <Text>Detalhes do personagem não disponíveis.</Text>
            </View>
        );
    }

    return (
        <SafeAreaView style={{ flex: 1 }}>
            <ScrollView contentContainerStyle={styles.container}>
                <Image source={{ uri: character.image }} style={styles.image} />
                <Text style={styles.name}>{character.name}</Text>

                <View style={styles.row}>
                    <Text style={styles.label}>Status:</Text>
                    <Text style={styles.value}>{character.status}</Text>
                </View>

                <View style={styles.row}>
                    <Text style={styles.label}>Espécie:</Text>
                    <Text style={styles.value}>{character.species}</Text>
                </View>

                <View style={styles.row}>
                    <Text style={styles.label}>Gênero:</Text>
                    <Text style={styles.value}>{character.gender}</Text>
                </View>

        <View style={styles.row}>
          <Text style={styles.label}>Origem:</Text>
          <Text style={styles.value}>{character.origin?.name}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Local Atual:</Text>
          <Text style={styles.value}>{character.location?.name}</Text>
        </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { padding: 16, alignItems: 'center' },
  image: { width: 240, height: 240, borderRadius: 12 },
  name: { marginTop: 12, fontSize: 22, fontWeight: 'bold' },
  row: { width: '100%', flexDirection: 'row', marginTop: 10, justifyContent: 'space-between' },
  label: { fontWeight: '600' },
  value: { flex: 1, textAlign: 'right' },
});