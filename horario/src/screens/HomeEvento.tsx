import React, { useState } from 'react';
import { View, Text, FlatList, Alert } from 'react-native';
import { useNavigation, useIsFocused } from "@react-navigation/native";
import { StackNavigationProp } from '@react-navigation/stack';
import { appTheme } from '../themes/appTheme';
import { EventoCard } from '../components/EventoCard';
import { EventoResponse } from '../interfaces/eventoInterfaces';
import { BtnTouch } from '../components/BtnTouch';
import { RootStackParams } from '../navigator/EventoNavigator';

type NavigationProp = StackNavigationProp<RootStackParams>;

export const HomeEvento = () => {
    const navigation = useNavigation<NavigationProp>();
    const focused = useIsFocused();

    const [eventos] = useState<EventoResponse[]>([
        {
            id_evento: 1,
            titulo: "Juego de las chivas",
            descripcion: "Ojala ganen",
            fecha: "2025-10-30",
            hora: "10:00",
            ubicacion: "Mi casa"
        },
        {
            id_evento: 2,
            titulo: "Ver a mi beibi",
            descripcion: "Verla y ya",
            fecha: "2025-11-01",
            hora: "15:30",
            ubicacion: "Su casa"
        },
        {
            id_evento: 3,
            titulo: "Mi Cumple",
            descripcion: "Regalitos",
            fecha: "2025-11-05",
            hora: "19:00",
            ubicacion: "Mi mansión"
        }
    ]);

    const nuevoEvento: EventoResponse = {
        id_evento: 0,
        titulo: "",
        descripcion: "",
        fecha: "",
        hora: "",
        ubicacion: ""
    };

    return (
        <View style={appTheme.marginGlobal}>
            <FlatList
                data={eventos}
                keyExtractor={(item) => "#" + item.id_evento}
                ListHeaderComponent={(
                    <View style={appTheme.container}>
                        <Text style={appTheme.title}>
                            Agenda Personal
                        </Text>
                        <BtnTouch
                            titulo='Agregar Evento'
                            color='#176f1aff'
                            action={() => navigation.navigate("FormEvento", { ...nuevoEvento })}
                        />
                    </View>
                )}
                showsVerticalScrollIndicator={false}
                numColumns={2}
                renderItem={({ item }) => (
                    <EventoCard evento={item} />
                )}
                ListEmptyComponent={(
                    <View style={appTheme.container}>
                        <Text style={{ fontSize: 16, color: '#666' }}>
                            No hay eventos programados
                        </Text>
                    </View>
                )}
            />
        </View>
    );
};