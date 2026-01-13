import React, { useState, useEffect } from 'react';
import { StyleSheet, View, ScrollView, Alert } from 'react-native';
import {
  Appbar,
  List,
  Divider,
  Button,
  Dialog,
  Portal,
  Text,
} from 'react-native-paper';
import { AppSettings } from '../types';
import { loadSettings, saveSettings, clearAllData } from '../storage/scheduleStorage';
import { colors } from '../theme/colors';

interface SettingsScreenProps {
  navigation: any;
}

export const SettingsScreen: React.FC<SettingsScreenProps> = ({ navigation }) => {
  const [settings, setSettings] = useState<AppSettings | null>(null);
  const [showClearDialog, setShowClearDialog] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const loadedSettings = await loadSettings();
    setSettings(loadedSettings);
  };

  const handleClearData = async () => {
    try {
      await clearAllData();
      Alert.alert('Éxito', 'Todos los datos han sido eliminados');
      setShowClearDialog(false);
      navigation.goBack();
    } catch (error) {
      Alert.alert('Error', 'No se pudieron eliminar los datos');
      console.error('Error clearing data:', error);
    }
  };

  return (
    <View style={styles.container}>
      <Appbar.Header>
        <Appbar.BackAction onPress={() => navigation.goBack()} />
        <Appbar.Content title="Configuración" />
      </Appbar.Header>

      <ScrollView style={styles.content}>
        <List.Section>
          <List.Subheader>Horario</List.Subheader>
          <List.Item
            title="Hora de inicio"
            description={`${settings?.startHour || 7}:00`}
            left={(props) => <List.Icon {...props} icon="clock-start" />}
          />
          <Divider />
          <List.Item
            title="Hora de fin"
            description={`${settings?.endHour || 23}:00`}
            left={(props) => <List.Icon {...props} icon="clock-end" />}
          />
        </List.Section>

        <Divider />

        <List.Section>
          <List.Subheader>Categorías</List.Subheader>
          {settings?.categories.map((category) => (
            <List.Item
              key={category.id}
              title={category.name}
              left={(props) => (
                <View
                  style={[
                    styles.categoryIndicator,
                    { backgroundColor: category.color },
                  ]}
                />
              )}
            />
          ))}
        </List.Section>

        <Divider />

        <List.Section>
          <List.Subheader>Datos</List.Subheader>
          <Button
            mode="outlined"
            onPress={() => setShowClearDialog(true)}
            style={styles.clearButton}
            textColor={colors.error}
          >
            Eliminar todos los datos
          </Button>
        </List.Section>

        <List.Section>
          <List.Subheader>Acerca de</List.Subheader>
          <List.Item
            title="Mi Horario"
            description="Versión 1.0.0"
            left={(props) => <List.Icon {...props} icon="information" />}
          />
          <List.Item
            title="Aplicación móvil para organizar horarios semanales"
            description="100% gratuita y sin conexión"
          />
        </List.Section>
      </ScrollView>

      <Portal>
        <Dialog visible={showClearDialog} onDismiss={() => setShowClearDialog(false)}>
          <Dialog.Title>Eliminar datos</Dialog.Title>
          <Dialog.Content>
            <Text>
              ¿Estás seguro de que quieres eliminar todos los bloques y configuraciones?
              Esta acción no se puede deshacer.
            </Text>
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={() => setShowClearDialog(false)}>Cancelar</Button>
            <Button onPress={handleClearData} textColor={colors.error}>
              Eliminar
            </Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
  },
  categoryIndicator: {
    width: 24,
    height: 24,
    borderRadius: 12,
    marginLeft: 16,
    marginRight: 16,
  },
  clearButton: {
    margin: 16,
    borderColor: colors.error,
  },
});
