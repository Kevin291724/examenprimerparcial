import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { Transaccion } from '../types';

interface HistoricoScreenProps {
  transacciones: Transaccion[];
}

const HistoricoScreen: React.FC<HistoricoScreenProps> = ({ transacciones }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Historial de Transacciones</Text>
      <Text style={styles.subtitulo}>Total de transacciones: {transacciones.length}</Text>
      
      <FlatList
        data={transacciones}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.transaccionItem}>
            <Text style={item.monto > 0 ? styles.ingreso : styles.egreso}>
              {item.tipo}: L.{Math.abs(item.monto).toFixed(2)}
            </Text>
            {item.destinatario && <Text>Destinatario: {item.destinatario}</Text>}
            {item.cuenta && <Text>Cuenta: {item.cuenta}</Text>}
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
  subtitulo: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 10,
    color: '#2c3e50',
  },
  transaccionItem: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  ingreso: {
    color: 'green',
    fontWeight: 'bold',
  },
  egreso: {
    color: 'red',
    fontWeight: 'bold',
  },
  fecha: {
    color: '#666',
    fontSize: 12,
    marginTop: 5,
  },
});

export default HistoricoScreen;