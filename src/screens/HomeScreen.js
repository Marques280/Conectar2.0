
import React, { useCallback, useEffect, useState } from 'react';

import {
  View,
  FlatList,
  StyleSheet,
  RefreshControl,
} from 'react-native';

import {
  Text,
  Searchbar,
  ActivityIndicator,
  Button,
} from 'react-native-paper';

import { useFocusEffect } from '@react-navigation/native';

import PostCard from '../components/PostCard';
import { getPosts } from '../services/api';

import {
  getSavedIds,
  saveSavedIds,
} from '../storage/storage';

export default function HomeScreen() {
  const [posts, setPosts] = useState([]);
  const [savedIds, setSavedIds] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');

  const loadPosts = useCallback(async () => {
    setError('');

    try {
      const data = await getPosts();
      setPosts(data);
    } catch (err) {
      console.error('Erro ao carregar publicações:', err);
      setError('Não foi possível carregar as publicações.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadPosts();
  }, [loadPosts]);

  useFocusEffect(
    useCallback(() => {
      let active = true;

      async function loadFavorites() {
        const ids = await getSavedIds();

        if (active) {
          setSavedIds(ids);
        }
      }

      loadFavorites();

      return () => {
        active = false;
      };
    }, [])
  );

  async function toggleSave(postId) {
    const isSaved = savedIds.includes(postId);

    const updatedIds = isSaved
      ? savedIds.filter((id) => id !== postId)
      : [...savedIds, postId];

    setSavedIds(updatedIds);
    await saveSavedIds(updatedIds);
  }

  function normalizeText(text) {
    return String(text || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase();
  }

  const filteredPosts = posts.filter((post) => {
    const searchText = normalizeText(search);

    return (
      normalizeText(post.title).includes(searchText) ||
      normalizeText(post.body).includes(searchText)
    );
  });

  async function handleRefresh() {
    setRefreshing(true);
    await loadPosts();
  }

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator
          animating
          color="#3978F6"
          size="large"
        />

        <Text style={styles.loadingText}>
          Carregando publicações...
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text variant="labelLarge" style={styles.brand}>
          CONNECTA.
        </Text>

        <Text variant="headlineMedium" style={styles.title}>
          Explore conteúdos
        </Text>

        <Text variant="bodyMedium" style={styles.subtitle}>
          Descubra publicações e guarde suas favoritas.
        </Text>

        <Searchbar
          placeholder="Buscar publicações..."
          value={search}
          onChangeText={setSearch}
          style={styles.searchbar}
          inputStyle={styles.searchInput}
          iconColor="#3978F6"
          placeholderTextColor="#8493A8"
        />

        <View style={styles.sectionHeader}>
          <Text variant="titleMedium" style={styles.sectionTitle}>
            Publicações
          </Text>

          <Text variant="labelMedium" style={styles.counter}>
            {filteredPosts.length} encontradas
          </Text>
        </View>
      </View>

      {error ? (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>{error}</Text>

          <Button
            mode="contained"
            buttonColor="#3978F6"
            onPress={loadPosts}
          >
            Tentar novamente
          </Button>
        </View>
      ) : (
        <FlatList
          data={filteredPosts}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={handleRefresh}
              tintColor="#3978F6"
              colors={['#3978F6']}
            />
          }
          renderItem={({ item }) => (
            <PostCard
              post={item}
              isSaved={savedIds.includes(item.id)}
              onToggleSave={() => toggleSave(item.id)}
            />
          )}
          ListEmptyComponent={
            <View style={styles.empty}>
              <Text variant="titleMedium" style={styles.emptyTitle}>
                Nenhuma publicação encontrada
              </Text>

              <Text variant="bodyMedium" style={styles.emptyText}>
                Tente pesquisar usando outras palavras.
              </Text>
            </View>
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5FB',
  },

  header: {
    backgroundColor: '#FFFFFF',
    paddingTop: 45,
    paddingHorizontal: 22,
    paddingBottom: 18,
    borderBottomWidth: 1,
    borderBottomColor: '#E1E8F2',
  },

  brand: {
    color: '#3978F6',
    fontWeight: '800',
    letterSpacing: 2,
  },

  title: {
    color: '#172B4D',
    fontWeight: '800',
    marginTop: 12,
  },

  subtitle: {
    color: '#8493A8',
    marginTop: 5,
  },

  searchbar: {
    backgroundColor: '#F1F5FB',
    borderRadius: 14,
    marginTop: 22,
    elevation: 0,
  },

  searchInput: {
    fontSize: 14,
  },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 22,
  },

  sectionTitle: {
    color: '#172B4D',
    fontWeight: '800',
  },

  counter: {
    color: '#3978F6',
  },

  list: {
    padding: 18,
    paddingBottom: 25,
    flexGrow: 1,
  },

  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F1F5FB',
  },

  loadingText: {
    color: '#60728A',
    marginTop: 12,
  },

  empty: {
    alignItems: 'center',
    paddingTop: 60,
    paddingHorizontal: 20,
  },

  emptyTitle: {
    color: '#172B4D',
    fontWeight: '800',
  },

  emptyText: {
    color: '#8493A8',
    textAlign: 'center',
    marginTop: 8,
  },

  errorContainer: {
    alignItems: 'center',
    padding: 25,
  },

  errorText: {
    color: '#D14343',
    marginBottom: 15,
  },
});
