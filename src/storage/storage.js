
import AsyncStorage from '@react-native-async-storage/async-storage';

const SAVED_POSTS_KEY = '@connecta:saved_posts';
const PROFILE_NAME_KEY = '@connecta:profile_name';

export async function getSavedIds() {
  try {
    const data = await AsyncStorage.getItem(SAVED_POSTS_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Erro ao recuperar favoritos:', error);
    return [];
  }
}

export async function saveSavedIds(ids) {
  try {
    await AsyncStorage.setItem(SAVED_POSTS_KEY, JSON.stringify(ids));
  } catch (error) {
    console.error('Erro ao salvar favoritos:', error);
  }
}

export async function getProfileName() {
  try {
    return await AsyncStorage.getItem(PROFILE_NAME_KEY) || 'Letícia';
  } catch (error) {
    console.error('Erro ao recuperar perfil:', error);
    return 'Letícia';
  }
}

export async function saveProfileName(name) {
  try {
    await AsyncStorage.setItem(PROFILE_NAME_KEY, name);
  } catch (error) {
    console.error('Erro ao salvar perfil:', error);
  }
}
