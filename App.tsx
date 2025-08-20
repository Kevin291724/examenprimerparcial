import React, { useState } from 'react';
import { StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import InicioScreen from './src/screens/InicioScreen';
import TransferenciasScreen from './src/screens/TransferenciasScreen';
import HistoricoScreen from './src/screens/HistoricoScreen';
import { Transaccion } from './src/types';

const Tab = createBottomTabNavigator();

const App: React.FC = () => {
  const [saldo, setSaldo] = useState<number>(10000);
  const [transacciones, setTransacciones] = useState<Transaccion[]>([]);

  return (
    <NavigationContainer>
      <StatusBar backgroundColor="#2c3e50" />
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused, color, size }) => {
            let iconName: string = '';

            if (route.name === 'Inicio') {
              iconName = focused ? 'home' : 'home-outline';
            } else if (route.name === 'Transferencias') {
              iconName = focused ? 'swap-horizontal' : 'swap-horizontal-outline';
            } else if (route.name === 'Histórico') {
              iconName = focused ? 'time' : 'time-outline';
            }

            return <Ionicons name={iconName as any} size={size} color={color} />;
          },
          tabBarActiveTintColor: '#3498db',
          tabBarInactiveTintColor: 'gray',
          tabBarStyle: { backgroundColor: '#f5f5f5' },
          headerStyle: { backgroundColor: '#2c3e50' },
          headerTintColor: 'white',
        })}
      >
        <Tab.Screen name="Inicio">
          {() => <InicioScreen 
            saldo={saldo} 
            setSaldo={setSaldo}
            transacciones={transacciones}
            setTransacciones={setTransacciones}
          />}
        </Tab.Screen>
        <Tab.Screen name="Transferencias">
          {() => <TransferenciasScreen 
            saldo={saldo} 
            setSaldo={setSaldo}
            transacciones={transacciones}
            setTransacciones={setTransacciones}
          />}
        </Tab.Screen>
        <Tab.Screen name="Histórico">
          {() => <HistoricoScreen transacciones={transacciones} />}
        </Tab.Screen>
      </Tab.Navigator>
    </NavigationContainer>
  );
};

export default App;