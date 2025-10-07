import { View, Text, Image, TouchableOpacity, StyleSheet, Alert } from 'react-native';

function ItemLista({ titulo, descricao, imagem }) {
  return (
    <TouchableOpacity style={styles.item} onPress={() => Alert.alert(titulo)}>
      <Image source={{ uri: imagem }} style={styles.icone} />
      <View>
        <Text style={styles.titulo}>{titulo}</Text>
        <Text style={styles.descricao}>{descricao}</Text>
      </View>
    </TouchableOpacity>
  );
}

export default function App() {
  return (
    <View style={styles.container}>
      <ItemLista
        titulo="React Native"
        descricao="Aprenda a criar apps incríveis"
        imagem="https://cdn-icons-png.flaticon.com/512/875/875209.png"
      />
      <ItemLista
        titulo="JavaScript"
        descricao="A base da programação web"
        imagem="https://cdn-icons-png.flaticon.com/512/5968/5968292.png"
      />
      <ItemLista
        titulo="Expo"
        descricao="Facilitando o desenvolvimento mobile"
        imagem="https://cdn-icons-png.flaticon.com/512/5969/5969346.png"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f2f2f2',
    padding: 10,
    marginVertical: 5,
    borderRadius: 10,
    width: '80%',
  },
  icone: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 10,
  },
  titulo: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  descricao: {
    color: '#666',
  },
});
