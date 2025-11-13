import React from 'react';
import {View, Text, Button, Image, ScrollView, StyleSheet, Linking} from 'react-native';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';

const Boat = ({title, paragraph, icon_name, icon_colour, poster, buttonname, link,heroImage}) => {
    return (
      <View style={[styles.card]}>
        <View  style={[styles.row]}>
            <Text  style={[styles.parent]} >
                <FontAwesome6  style={[styles.title]} name={icon_name} color={icon_colour}/> {title}
            </Text>
           </View>
            <Text style={[styles.paragraph]}>
                      {paragraph}
            </Text>
            <Image  style={styles.image} source={poster} />

            <Button title={buttonname}
                    onPress={() => Linking.openURL(link || 'https://www.google.com')}>
            </Button>
        </View>






    )
}

const styles = StyleSheet.create({

    card: {
        padding: 15,
        borderWidth: 2,
        borderRadius: 10,
        margin: 10,
        backgroundColor: 'white'
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10
    },
    paragraph: {
        flex:1,
        fontSize: 16,
        color: 'black',
        lineHeight: 20,
        flexDirection: 'row',
        marginLeft: 5,
        borderWidth: 2,
        backgroundColor:'lightblue'


    },
    image: {

        fontSize: 16,
        color: 'black',
        lineHeight: 20,
        marginLeft: 5,
        marginTop:15,
        flexDirection: 'row',
        borderWidth: 1,
        width:350

    },


    title: {
        fontSize: 25,
        color: 'black',
        lineHeight: 20,
        marginBottom: 10,
        fontWeight: 'bold',
        borderWidth: 2
    },

})
export default Boat;