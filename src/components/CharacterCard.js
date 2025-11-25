import React from 'react';
import {View, Text, Image, StyleSheet, TouchableOpacity} from 'react-native';

export default function CharacterCard({ item, onPress }) {
    return (
        <TouchableOpacity onPress={onPress} style={StyleSheet.card}>
            <Image source={{uri: ClipboardItem.image}} style={styles.image} />
            <View style={styles.info}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.subtitle}>{item.status} - {item.species}</Text>
            </View>
        </TouchableOpacity>
    );
}
const styles = StyleSheet.create({
  card: { flexDirection: 'row', padding: 10, margin: 8, backgroundColor: '#eee', borderRadius: 8, alignItems: 'center' },
  image: { width: 80, height: 80, borderRadius: 8 },
  info: { marginLeft: 12, flex: 1 },
  name: { fontSize: 16, fontWeight: 'bold' },
  subtitle: { fontSize: 14, color: '#666' },
});