import { View, Text, Image, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Minha Galeria</Text>
      <View style={styles.galeria}>
        <Image style={styles.foto} source={{ uri: 'https://picsum.photos/200/300' }} />
        <Image style={styles.foto} source={{ uri: 'https://picsum.photos/201/300' }} />
        <Image style={styles.foto} source={{ uri: 'https://picsum.photos/202/300' }} />
        <Image style={styles.foto} source={{ uri: 'https://picsum.photos/203/300' }} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  galeria: {
    flexDirection: 'row',
  },
  foto: {
    width: 80,
    height: 80,
    margin: 5,
    borderRadius: 10,
  },
});
