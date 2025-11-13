import React from 'react';
import { View, Text, ScrollView, Image, StyleSheet } from 'react-native';
import Boat from './Boat';

const AllBoat = () => {
    return (
        <ScrollView>
            <View style={styles.container}>
                <Text></Text>
                <Text></Text>
                <Text style={styles.headerText}>GetABoat - Sale</Text>

                <Boat
                    title="Princess V48"
                    paragraph="There is the option for an open design with a full-length cockpit and sunroof, or the enclosed deck saloon model,
                     available with the option of a climate controlled interior."
                    icon_name="sailboat"
                    icon_colour="grey"
                    buttonname="View More"
                    poster={require('./img/princess.jpg')}
                    paragraphStyle={styles.paragraph}

                />


                <Boat
                    title="Fairline Targa 47"
                    paragraph ="Stretch out on the large sun bed aft while friends lounge in the generously appointed cockpit."
                    icon_name="sailboat"
                    icon_colour="grey"
                    buttonname="View More"
                    poster={require('./img/fairline.jpg')}
                />

                <Boat
                    title="Flipper 640 ST"
                    paragraph ='A modern take on the classic, traditional hardtop and perfect for a family picnic.'
                    icon_name="sailboat"
                    icon_colour="grey"
                    buttonname="View More"
                    poster={require('./img/flipper.jpg')}
                />

                <Boat
                    title="Sea Ray 500 Sundancer"
                    paragraph ='Contoured lines and dramatic styling reveal a refined and powerful presence that
                                will take your breath away'
                    icon_name="sailboat"
                    icon_colour="grey"
                    buttonname="View More"
                    poster={require('./img/sea_ray.jpg')}
                />

                <Boat
                    title="Four Winns Horizon 180"
                    paragraph ='A sporty look and refined details truly set the Horizon 180 above all others.'
                    icon_name="sailboat"
                    icon_colour="grey"
                    buttonname="View More"
                    poster={require('./img/four_winns.jpg')}
                />

                <Boat
                    title="Bayliner 175 Bowrider"
                    paragraph ='Its outboard power gives you increased cockpit space and quiet, fuel-efficient performance.'
                    icon_name="sailboat"
                    icon_colour="grey"
                    buttonname="View More"
                    poster={require('./img/bayliner.jpg')}
                />
            </View>

        </ScrollView>
    );
};

const styles = StyleSheet.create({
    headerText: {
        fontSize: 24,
        fontWeight: 'bold',
        fontFamily: 'serif', // You can replace this with any font installed (e.g., 'Roboto', 'Arial', or custom font)
        color: '#333',
        textAlign: 'left',
        marginVertical: 10,
        marginLeft:10
    },
    paragraph: {
        fontSize: 100,
        color: '#555',
        marginLeft:10,
        marginTop: 4,
    },
    container :{
        flex: 1,
        backgroundColor: 'lightblue',

    }
});


export default AllBoat;
