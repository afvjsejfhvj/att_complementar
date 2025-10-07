import { TouchableOpacity, Text, StyleSheet, View, Alert } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.botao}
        activeOpacity={0.6}
        onPress={() => Alert.alert('Botão Pressionado!')}
      >
        <Text style={styles.texto}>Pressione-me</Text>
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
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 10,
  },
  texto: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
s