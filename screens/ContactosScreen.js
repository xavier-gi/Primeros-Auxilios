import React from 'react';
import { View, Text, TouchableOpacity, Linking, StyleSheet, ScrollView } from 'react-native';

const contactos = [
  { id: '1', nombre: 'Emergencias (ECU 911)', numero: '911' },
  { id: '2', nombre: 'Bomberos', numero: '102' },
  { id: '3', nombre: 'Cruz Roja', numero: '131' },
  { id: '4', nombre: 'Policía Nacional', numero: '911' },
];

export default function ContactosScreen() {
  const llamar = (numero) => {
    Linking.openURL(`tel:${numero}`);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.header}>Contactos de Emergencia</Text>
      <Text style={styles.subheader}>Toca un contacto para llamar</Text>

      {contactos.map((contacto) => (
        <TouchableOpacity
          key={contacto.id}
          style={styles.card}
          onPress={() => llamar(contacto.numero)}
        >
          <View>
            <Text style={styles.nombre}>{contacto.nombre}</Text>
            <Text style={styles.numero}>{contacto.numero}</Text>
          </View>
          <Text style={styles.icono}>📞</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    padding: 20,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#c0392b',
    marginBottom: 4,
  },
  subheader: {
    fontSize: 14,
    color: '#666',
    marginBottom: 20,
  },
  card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 10,
    marginBottom: 12,
    elevation: 2,
  },
  nombre: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  numero: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  icono: {
    fontSize: 24,
  },
});