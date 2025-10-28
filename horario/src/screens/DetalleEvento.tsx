import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { appTheme } from '../themes/appTheme';
import { BtnTouch } from '../components/BtnTouch';
import { StackScreenProps } from '@react-navigation/stack';
import { RootStackParams } from '../navigator/EventoNavigator';

interface Props extends StackScreenProps<RootStackParams, "DetalleEvento"> { };

export const DetalleEvento = ({ navigation, route }: Props) => {
    const evento = route.params;

    return (
        <ScrollView style={appTheme.marginGlobal}>
            <Text style={appTheme.title}>
                Detalles del Evento
            </Text>

            <View style={styles.container}>
                <View style={styles.detailItem}>
                    <Text style={styles.label}>Título:</Text>
                    <Text style={styles.value}>{evento.titulo}</Text>
                </View>

                <View style={styles.detailItem}>
                    <Text style={styles.label}>Descripción:</Text>
                    <Text style={styles.value}>{evento.descripcion || 'Sin descripción'}</Text>
                </View>

                <View style={styles.detailItem}>
                    <Text style={styles.label}>Fecha:</Text>
                    <Text style={styles.value}>{evento.fecha}</Text>
                </View>

                <View style={styles.detailItem}>
                    <Text style={styles.label}>Hora:</Text>
                    <Text style={styles.value}>{evento.hora}</Text>
                </View>

                <View style={styles.detailItem}>
                    <Text style={styles.label}>Ubicación:</Text>
                    <Text style={styles.value}>{evento.ubicacion}</Text>
                </View>

                <BtnTouch
                    titulo='Editar Evento'
                    color="#0d426fff"
                    action={() => navigation.navigate("FormEvento", { ...evento })}
                />

                <BtnTouch
                    titulo='Volver a la Lista'
                    color='#176f1aff'
                    action={() => navigation.popToTop()}
                />
            </View>
        </ScrollView>
    );
};

const styles = {
    container: {
        padding: 20,
        backgroundColor: '#fff',
        margin: 10,
        borderRadius: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3
    },
    detailItem: {
        marginBottom: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
        paddingBottom: 10
    },
    label: {
        fontSize: 16,
        fontWeight: 'bold' as 'bold',
        color: '#333',
        marginBottom: 5
    },
    value: {
        fontSize: 16,
        color: '#666',
        lineHeight: 22
    }
};