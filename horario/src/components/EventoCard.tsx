import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from '@react-navigation/stack';
import { EventoResponse } from '../interfaces/eventoInterfaces';
import { RootStackParams } from '../navigator/EventoNavigator';

interface Props {
    evento: EventoResponse;
}

type NavigationProp = StackNavigationProp<RootStackParams>;

export const EventoCard = ({ evento }: Props) => {
    const navigation = useNavigation<NavigationProp>();

    return (
        <TouchableOpacity
            onPress={() => navigation.navigate("DetalleEvento", { ...evento })}
        >
            <View style={styles.cardContainer}>
                <Text style={styles.title}>
                    {evento.titulo}
                </Text>
                <Text style={styles.content}>
                    {`Fecha: ${evento.fecha}`}
                </Text>
                <Text style={styles.content}>
                    {`Hora: ${evento.hora}`}
                </Text>
                <Text style={styles.content}>
                    {`Ubicación: ${evento.ubicacion}`}
                </Text>
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    cardContainer: {
        marginHorizontal: 10,
        height: 180,
        width: 160,
        marginBottom: 25,
        borderRadius: 20,
        overflow: "hidden",
        backgroundColor: "#0d426fff",
        justifyContent: "center",
        alignItems: "center",
        padding: 10
    },
    title: {
        marginTop: 10,
        color: "white",
        fontSize: 16,
        fontWeight: "bold",
        textAlign: "center"
    },
    content: {
        marginTop: 5,
        color: "white",
        fontSize: 12,
        textAlign: "center"
    },
});