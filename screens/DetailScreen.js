import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';

export default function DetailScreen({ route }) {
  const { emergencia } = route.params;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.headerBox}>
        <Text style={styles.icono}>{emergencia.icono}</Text>
        <Text style={styles.titulo}>{emergencia.titulo}</Text>
      </View>

      <Text style={styles.subheader}>Pasos a seguir:</Text>

      {emergencia.pasos.map((paso, index) => (
        <View key={index} style={styles.pasoContainer}>
          <View style={styles.numeroCirculo}>
            <Text style={styles.numeroTexto}>{index + 1}</Text>
          </View>
          <Text style={styles.pasoTexto}>{paso}</Text>
        </View>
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
    paddingBottom: 40,
  },
  headerBox: {
    alignItems: 'center',
    marginBottom: 20,
  },
  icono: {
    fontSize: 50,
    marginBottom: 8,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#c0392b',
  },
  subheader: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  pasoContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#fff',
    padding: 14,
    borderRadius: 10,
    marginBottom: 10,
    elevation: 1,
  },
  numeroCirculo: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#c0392b',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  numeroTexto: {
    color: '#fff',
    fontWeight: 'bold',
  },
  pasoTexto: {
    flex: 1,
    fontSize: 15,
    color: '#333',
    lineHeight: 20,
  },
});