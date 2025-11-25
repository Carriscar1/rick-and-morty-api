import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import CharacterListScreen from '../screens/CharacterListScreen';
import CharacterDetailScreen from '../screens/CharacterDetailScreen';

const Stack = createStackNavigator();

export default function AppRoutes() {

    return (
        <NavigationContainer>
        <Stack.Navigator>
            <Stack.Screen name="List" component={CharacterListScreen} options={{ title: "Personagens"}}/>
            <Stack.Screen name="Detail" component={CharacterDetailScreen} options={{ title: "Detalhes" }} />
        </Stack.Navigator>
        </NavigationContainer>
        
    )
}