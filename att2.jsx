import { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function App() {
  const [curtido, setCurtido] = useState(false);

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[styles.botao, { backgroundColor: curtido ? 'green' : '#007AFF' }]}
        onPress={() => setCurtido(!curtido)}
      >
        <Text style={styles.texto}>{curtido ? 'Curtido!' : 'Curtir'}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  botao: {
    padding: 15,
    borderRadius: 10,
  },
  texto: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
