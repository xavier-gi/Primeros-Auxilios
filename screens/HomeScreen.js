import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import emergencias from '../data/emergencias';

export default function HomeScreen({ navigation }) {
  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate('Detalle', { emergencia: item })}
    >
      <Text style={styles.icono}>{item.icono}</Text>
      <Text style={styles.titulo}>{item.titulo}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Primeros Auxilios</Text>
      <Text style={styles.subheader}>Selecciona una emergencia para ver los pasos a seguir</Text>
       <TouchableOpacity
        style={styles.botonContactos}
        onPress={() => navigation.navigate('Contactos')}
      >
        <Text style={styles.botonContactosTexto}>📞 Ver contactos de emergencia</Text>
      </TouchableOpacity>
      <FlatList
        data={emergencias}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.lista}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    paddingTop: 50,
    paddingHorizontal: 16,
  },
  header: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#c0392b',
    marginBottom: 4,
  },
  subheader: {
    fontSize: 14,
    color: '#666',
    marginBottom: 16,
  },
    botonContactos: {
    backgroundColor: '#c0392b',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 16,
  },
  botonContactosTexto: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 15,
  },
  lista: {
    paddingBottom: 20,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 10,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  icono: {
    fontSize: 30,
    marginRight: 14,
  },
  titulo: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
});