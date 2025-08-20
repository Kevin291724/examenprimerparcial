import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Alert, ScrollView } from 'react-native';
import { Transaccion } from '../types';

interface TransferenciasScreenProps {
  saldo: number;
  setSaldo: (saldo: number) => void;
  transacciones: Transaccion[];
  setTransacciones: (transacciones: Transaccion[]) => void;
}

const TransferenciasScreen: React.FC<TransferenciasScreenProps> = ({ 
  saldo, 
  setSaldo, 
  transacciones, 
  setTransacciones 
}) => {
  const [numeroCuenta, setNumeroCuenta] = useState<string>('');
  const [nombreDestinatario, setNombreDestinatario] = useState<string>('');
  const [monto, setMonto] = useState<string>('');

  const transferir = (): void => {
    const montoNum = parseFloat(monto);
    
    if (isNaN(montoNum) || montoNum <= 0) {
      Alert.alert('Error', 'Por favor ingrese un monto válido');
      return;
    }
    
    if (montoNum > saldo) {
      Alert.alert('Error', 'No cuenta con el saldo para completar la transacción');
      return;
    }
    
    const nuevoSaldo = saldo - montoNum;
    setSaldo(nuevoSaldo);
    
    const nuevaTransaccion: Transaccion = {
      id: Date.now().toString(),
      tipo: 'Transferencia',
      monto: -montoNum,
      destinatario: nombreDestinatario,
      cuenta: numeroCuenta,
      fecha: new Date().toLocaleString()
    };
    
    setTransacciones([nuevaTransaccion, ...transacciones]);
    
    Alert.alert('Éxito', 'Transferencia realizada con éxito');
    
    // Limpiar campos
    setNumeroCuenta('');
    setNombreDestinatario('');
    setMonto('');
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.titulo}>Transferencias</Text>
      
      <TextInput
        style={styles.input}
        placeholder="Número de cuenta"
        value={numeroCuenta}
        onChangeText={setNumeroCuenta}
        keyboardType="numeric"
      />
      
      <TextInput
        style={styles.input}
        placeholder="Nombre del destinatario"
        value={nombreDestinatario}
        onChangeText={setNombreDestinatario}
      />
      
      <TextInput
        style={styles.input}
        placeholder="Monto a transferir"
        value={monto}
        onChangeText={setMonto}
        keyboardType="numeric"
      />
      
      <TouchableOpacity style={styles.boton} onPress={transferir}>
        <Text style={styles.textoBoton}>Transferir</Text>
      </TouchableOpacity>
    </ScrollView>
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
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    padding: 15,
    marginBottom: 15,
    fontSize: 16,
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
});

export default TransferenciasScreen;