import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from './screens/HomeScreen';
import DetailScreen from './screens/DetailScreen';
import ContactosScreen from './screens/ContactosScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: 'Primeros Auxilios' }}
        />
        <Stack.Screen
          name="Detalle"
          component={DetailScreen}
          options={({ route }) => ({ title: route.params.emergencia.titulo })}
        />
                <Stack.Screen
          name="Contactos"
          component={ContactosScreen}
          options={{ title: 'Contactos de Emergencia' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}