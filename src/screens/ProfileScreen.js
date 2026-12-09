
import React, { useCallback, useState } from 'react';

import {
  View,
  StyleSheet,
  ScrollView,
} from 'react-native';

import {
  Text,
  Avatar,
  Card,
  Button,
  TextInput,
} from 'react-native-paper';

import { useFocusEffect } from '@react-navigation/native';

import {
  getProfileName,
  saveProfileName,
  getSavedIds,
} from '../storage/storage';

export default function ProfileScreen() {
  const [name, setName] = useState('Letícia');
  const [editedName, setEditedName] = useState('Letícia');
  const [savedCount, setSavedCount] = useState(0);
  const [editing, setEditing] = useState(false);

  const loadProfile = useCallback(async () => {
    const [profileName, savedIds] = await Promise.all([
      getProfileName(),
      getSavedIds(),
    ]);

    setName(profileName);
    setEditedName(profileName);
    setSavedCount(savedIds.length);
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadProfile();
    }, [loadProfile])
  );

  async function handleSave() {
    const newName = editedName.trim();

    if (!newName) return;

    await saveProfileName(newName);

    setName(newName);
    setEditedName(newName);
    setEditing(false);
  }

  function handleCancel() {
    setEditedName(name);
    setEditing(false);
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <View style={styles.header}>
        <Text variant="headlineMedium" style={styles.headerTitle}>
          Meu perfil
        </Text>

        <Text variant="bodyMedium" style={styles.headerSubtitle}>
          Gerencie suas informações pessoais.
        </Text>
      </View>

      <Card style={styles.profileCard} mode="elevated">
        <Card.Content style={styles.profileContent}>
          <Avatar.Text
            size={100}
            label={(name.trim()[0] || 'L').toUpperCase()}
            style={styles.avatar}
            labelStyle={styles.avatarLabel}
          />

          {editing ? (
            <>
              <TextInput
                label="Seu nome"
                value={editedName}
                onChangeText={setEditedName}
                mode="outlined"
                maxLength={40}
                style={styles.input}
                outlineColor="#DCE5F1"
                activeOutlineColor="#3978F6"
              />

              <View style={styles.buttons}>
                <Button
                  mode="outlined"
                  onPress={handleCancel}
                  textColor="#60728A"
                  style={styles.actionButton}
                >
                  Cancelar
                </Button>

                <Button
                  mode="contained"
                  onPress={handleSave}
                  disabled={!editedName.trim()}
                  buttonColor="#3978F6"
                  style={styles.actionButton}
                >
                  Salvar
                </Button>
              </View>
            </>
          ) : (
            <>
              <Text variant="headlineSmall" style={styles.name}>
                {name}
              </Text>

              <Text variant="labelSmall" style={styles.member}>
                MEMBRO CONNECTA
              </Text>

              <Button
                mode="contained"
                icon="pencil"
                buttonColor="#3978F6"
                onPress={() => setEditing(true)}
                style={styles.editButton}
              >
                Editar perfil
              </Button>
            </>
          )}
        </Card.Content>
      </Card>

      <Card style={styles.statsCard} mode="elevated">
        <Card.Content style={styles.statsContent}>
          <Avatar.Icon
            size={48}
            icon="star"
            color="#3978F6"
            style={styles.statsIcon}
          />

          <View style={styles.statsInfo}>
            <Text variant="titleMedium" style={styles.statsTitle}>
              Publicações salvas
            </Text>

            <Text variant="bodySmall" style={styles.statsSubtitle}>
              Seus conteúdos favoritos.
            </Text>
          </View>

          <Text variant="headlineMedium" style={styles.statsNumber}>
            {savedCount}
          </Text>
        </Card.Content>
      </Card>

      <Card style={styles.infoCard} mode="elevated">
        <Card.Content>
          <Text variant="titleMedium" style={styles.infoTitle}>
            Sobre o Connecta
          </Text>

          <Text variant="bodyMedium" style={styles.infoText}>
            Um espaço para explorar, organizar e guardar conteúdos
            importantes em um só lugar.
          </Text>

          <View style={styles.footer}>
            <Text style={styles.brand}>CONNECTA.</Text>
            <Text style={styles.version}>Versão 1.0.0</Text>
          </View>
        </Card.Content>
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5FB',
  },

  content: {
    paddingBottom: 25,
  },

  header: {
    backgroundColor: '#172B4D',
    paddingTop: 45,
    paddingBottom: 65,
    paddingHorizontal: 24,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },

  headerTitle: {
    color: '#FFFFFF',
    fontWeight: '800',
  },

  headerSubtitle: {
    color: '#C5D5EE',
    marginTop: 6,
  },

  profileCard: {
    marginHorizontal: 20,
    marginTop: -38,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
  },

  profileContent: {
    alignItems: 'center',
    padding: 24,
  },

  avatar: {
    backgroundColor: '#3978F6',
    borderWidth: 5,
    borderColor: '#E5EEFF',
  },

  avatarLabel: {
    fontWeight: '800',
  },

  name: {
    color: '#172B4D',
    fontWeight: '800',
    marginTop: 16,
  },

  member: {
    color: '#3978F6',
    backgroundColor: '#EAF1FF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    overflow: 'hidden',
    borderRadius: 8,
    marginTop: 10,
    fontWeight: '800',
    letterSpacing: 1,
  },

  editButton: {
    marginTop: 20,
    borderRadius: 12,
  },

  input: {
    width: '100%',
    marginTop: 20,
    backgroundColor: '#FFFFFF',
  },

  buttons: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 15,
  },

  actionButton: {
    borderRadius: 10,
  },

  statsCard: {
    marginHorizontal: 20,
    marginTop: 18,
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
  },

  statsContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  statsIcon: {
    backgroundColor: '#EAF1FF',
  },

  statsInfo: {
    flex: 1,
    marginLeft: 13,
  },

  statsTitle: {
    color: '#172B4D',
    fontWeight: '800',
  },

  statsSubtitle: {
    color: '#8493A8',
    marginTop: 3,
  },

  statsNumber: {
    color: '#3978F6',
    fontWeight: '800',
  },

  infoCard: {
    marginHorizontal: 20,
    marginTop: 18,
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
  },

  infoTitle: {
    color: '#172B4D',
    fontWeight: '800',
  },

  infoText: {
    color: '#60728A',
    lineHeight: 21,
    marginTop: 9,
  },

  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: '#EDF1F7',
    paddingTop: 14,
    marginTop: 18,
  },

  brand: {
    color: '#3978F6',
    fontWeight: '800',
    letterSpacing: 1,
  },

  version: {
    color: '#8493A8',
    fontSize: 11,
  },
});
