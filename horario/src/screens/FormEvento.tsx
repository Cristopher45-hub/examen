import React, { useEffect } from 'react';
import { View, Text, TextInput, ScrollView } from 'react-native';
import { appTheme } from '../themes/appTheme';
import { BtnTouch } from '../components/BtnTouch';
import { useEventoForm } from '../hooks/useEventoForm';
import { StackScreenProps } from '@react-navigation/stack';
import { RootStackParams } from '../navigator/EventoNavigator';

interface Props extends StackScreenProps<RootStackParams, "FormEvento"> { };

export const FormEvento = ({ navigation, route }: Props) => {
    const { state, handleInputChange, resetForm } = useEventoForm();

    useEffect(() => {
        const evento = route.params;
        handleInputChange("id_evento", evento.id_evento);
        handleInputChange("titulo", evento.titulo);
        handleInputChange("descripcion", evento.descripcion);
        handleInputChange("fecha", evento.fecha);
        handleInputChange("hora", evento.hora);
        handleInputChange("ubicacion", evento.ubicacion);
    }, []);

    const handleGuardar = () => {
        // Aquí puedes agregar lógica para guardar el evento
        console.log('Evento guardado:', state);
        navigation.popToTop();
    };

    return (
        <ScrollView style={appTheme.marginGlobal}>
            <Text style={appTheme.title}>
                {state.id_evento === 0 ? 'Agregar Evento' : 'Editar Evento'}
            </Text>

            <View style={appTheme.container}>
                <Text style={styles.label}>
                    Título del Evento
                </Text>
                <TextInput
                    style={appTheme.textInput}
                    placeholder='Título del evento'
                    value={state.titulo}
                    onChangeText={(value) => handleInputChange("titulo", value)}
                />

                <Text style={styles.label}>
                    Descripción
                </Text>
                <TextInput
                    style={[appTheme.textInput, { height: 80 }]}
                    placeholder='Descripción del evento'
                    value={state.descripcion}
                    onChangeText={(value) => handleInputChange("descripcion", value)}
                    multiline={true}
                    numberOfLines={3}
                />

                <Text style={styles.label}>
                    Fecha
                </Text>
                <TextInput
                    style={appTheme.textInput}
                    placeholder='YYYY-MM-DD'
                    value={state.fecha}
                    onChangeText={(value) => handleInputChange("fecha", value)}
                />

                <Text style={styles.label}>
                    Hora
                </Text>
                <TextInput
                    style={appTheme.textInput}
                    placeholder='HH:MM'
                    value={state.hora}
                    onChangeText={(value) => handleInputChange("hora", value)}
                />

                <Text style={styles.label}>
                    Ubicación
                </Text>
                <TextInput
                    style={appTheme.textInput}
                    placeholder='Ubicación del evento'
                    value={state.ubicacion}
                    onChangeText={(value) => handleInputChange("ubicacion", value)}
                />

                <BtnTouch
                    titulo='Guardar Evento'
                    color='#176f1aff'
                    action={handleGuardar}
                />

                <BtnTouch
                    titulo='Cancelar'
                    color='#7a1008ff'
                    action={() => navigation.popToTop()}
                />
            </View>
        </ScrollView>
    );
};

const styles = {
    label: {
        fontSize: 16,
        fontWeight: 'bold' as 'bold',
        textAlign: 'left' as 'left',
        alignSelf: 'flex-start' as 'flex-start',
        marginHorizontal: 5,
        marginTop: 10,
        color: '#333'
    }
};