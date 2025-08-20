import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from 'react-native';
import { Transaccion } from '../types';

interface InicioScreenProps {
  saldo: number;
  setSaldo: (saldo: number) => void;
  transacciones: Transaccion[];
  setTransacciones: (transacciones: Transaccion[]) => void;
}

const InicioScreen: React.FC<InicioScreenProps> = ({ 
  saldo, 
  setSaldo, 
  transacciones, 
  setTransacciones 
}) => {
  const depositar = (): void => {
    const nuevoSaldo = saldo + 500;
    setSaldo(nuevoSaldo);
    const nuevaTransaccion: Transaccion = {
      id: Date.now().toString(),
      tipo: 'Depósito',
      monto: 500,
      fecha: new Date().toLocaleString()
    };
    setTransacciones([nuevaTransaccion, ...transacciones]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Bienvenido a la Aplicación de Múbanco</Text>
      <Text style={styles.saldo}>Saldo Actual: L.{saldo.toFixed(2)}</Text>
      
      <TouchableOpacity style={styles.boton} onPress={depositar}>
        <Text style={styles.textoBoton}>Depositar L.500</Text>
      </TouchableOpacity>
      
      <Text style={styles.subtitulo}>Últimas transacciones:</Text>
      <FlatList
        data={transacciones.slice(0, 5)}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.transaccionItem}>
            <Text>{item.tipo} de L.{item.monto}</Text>
            <Text style={styles.fecha}>{item.fecha}</Text>
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#2c3e50',
  },
  saldo: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: 'green',
  },
  subtitulo: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 10,
    color: '#2c3e50',
  },
  boton: {
    backgroundColor: '#3498db',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginVertical: 10,
  },
  textoBoton: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  transaccionItem: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  fecha: {
    color: '#666',
    fontSize: 12,
    marginTop: 5,
  },
});

export default InicioScreen;