import {
  View,
  Text,
  ScrollView,
  Image,
  Linking,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { FontAwesome } from '@expo/vector-icons';

export default function App() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.containerAll}>
      <View style={styles.imageContainer}>
        <Image
          source={require('./Hi_GI.jpg')}
          style={styles.image}
          resizeMode="cover"
        />
      </View>

      <Text style={styles.title}>Giovanna & Hillary</Text>
      <Text style={styles.description}>
        Olá, Dev!! Venha conhecer um pouco sobre nós S2 💻✨
      </Text>


      <View style={styles.row}>
        <View style={styles.cardGi}>
          <Text style={styles.nameGi}> Giovanna Momesso</Text>

        <View style={styles.listaGi}>
          <View style={styles.item1}>
            <FontAwesome
              name="graduation-cap"
              size={25}
              color="white"
              style={styles.icon}
            />
            <Text style={styles.textItem}>Cursando DS na Etec</Text>
          </View>

          <View style={styles.item1}>
            <FontAwesome
              name="map-marker"
              size={25}
              color="white"
              style={styles.icon}
            />
            <Text style={styles.textItem}>Itanhaém</Text>
          </View>

          <View style={styles.item1}>
            <FontAwesome
              name="code"
              size={25}
              color="white"
              style={styles.icon}
            />
            <Text style={styles.textItem}>Js, React, React Native, Sql e C#</Text>
          </View>
        </View>


          <View style={styles.iconsGi}>
          <TouchableOpacity
            onPress={() => Linking.openURL('https://github.com/GiovannaMomesso')}>
            <FontAwesome
              name="github"
              size={40}
              color="white"
              style={styles.iconGitGi}
            />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() =>
              Linking.openURL('https://www.instagram.com/gigimcdp')
            }>
            <FontAwesome
              name="instagram"
              size={40}
              color="white"
              style={styles.iconInstaGi}
            />
          </TouchableOpacity>
          </View>
        </View>


        <View style={styles.cardHi}>
          <Text style={styles.nameHi}> Hillary Isabelle Mota</Text>

          <View style={styles.listaGi}>
            <View style={styles.item1}>
              <FontAwesome
                name="graduation-cap"
                size={25}
                color="white"
                style={styles.icon}
              />
              <Text style={styles.textItem}>Cursando DS na Etec</Text>
            </View>

            <View style={styles.item1}>
              <FontAwesome
                name="map-marker"
                size={25}
                color="white"
                style={styles.icon}
              />
              <Text style={styles.textItem}>Itanhaém</Text>
            </View>

            <View style={styles.item1}>
              <FontAwesome
                name="code"
                size={25}
                color="white"
                style={styles.icon}
              />
              <Text style={styles.textItem}>C#, Sql e Js</Text>
            </View>
          </View>

          <View style={styles.iconsGi}>
            <TouchableOpacity
              onPress={() => Linking.openURL('https://github.com/hihi1502')}>
              <FontAwesome
                name="github"
                size={40}
                color="white"
                style={styles.iconGitGi}
              />
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => Linking.openURL('https://www.instagram.com/hillary_motah')}>
              <FontAwesome
                name="instagram"
                size={40}
                color="white"
                style={styles.iconInstaGi}
              />
            </TouchableOpacity>
          </View>
            </View>
          </View>
        </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'black',
  },
  containerAll: {
    paddingTop: 100,
  },
  imageContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  image: {
    width: 250,
    height: 250,
    borderRadius: 10,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
    color: 'white',
  },
  description: {
    textAlign: 'center',
    fontSize: 16,
    marginBottom: 20,
    color: 'white',
  },
  cardGi: {
    backgroundColor: '#00266a',
    borderRadius: 10,
    padding: 20,
    margin: 20,
  },
  nameGi: {
    color: '#ff0000',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  listaGi: {
    marginTop: 10,
    gap: 15, // espaço entre os pares ícone+texto
  },

  item1: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10, // espaço entre ícone e texto
  },

  icon: {
    // você pode deixar vazio ou ajustar margem se quiser
  },

  textItem: {
    color: 'white',
    fontSize: 14,
  },
  iconsGi: {
    flexDirection: 'row',
    gap: 20,
    marginTop: 50,
  },
  iconGitGi: {
    backgroundColor: 'White',

  },
  iconInstaGi: {

  },
  cardHi: {
    backgroundColor: '#00266a',
    borderRadius: 10,
    padding: 10,
    margin: 20,
  },
  nameHi: {
  color: '#ff8c00',
  fontSize: 18,
  fontWeight: 'bold',
  marginBottom: 10,
  textAlign: 'center',
  },

});
