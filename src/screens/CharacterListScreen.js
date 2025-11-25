import react from "react";
import {View, FlatList, ActivityIndicator, SafeAreaView} from "react-native";
import axios from "axios";
import CharacterCard from "../components/CharacterCard";
import React, { useState, useEffect } from 'react';


export default function CharacterListScreen({navigation}) {
    const [loading, setLoading] = useState(true);
    const [character, setCharacter] = useState([]);

    useEffetct(() => {
        async function loadData() {
            try {
            const response = await axios.get("https://rickandmortyapi.com/api/character");
            setCharacter(response.data.results);
        } catch (error) {
            console.log("Erro ao buscar personagens", error);
        } finally {
            setLoading(false);
        }
    }
    loadData();
}, []);

if(loading) {
    return (
        <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
            <ActivityIndicator size="large"/>
        </View>
    );
}

    return (
        <SafeAreaView style={{flex: 1}}>
            <FlatList 
                data={character}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({item}) => (
                    <CharacterCard
                        item={item}
                        onPress={() => navigation.navigate("Detail", { id: item.id })} />
        )}
      />
    </SafeAreaView>
  );
}
