// src/screens/NearbyMapScreen.tsx

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
  Dimensions
} from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { useAuth } from '../context/AuthContext';
import { FoodCard, Button } from '../components';
import { getCurrentLocation, findNearbyPlaces, formatDistance } from '../services/locationService';
import { colors, spacing, typography, borderRadius, shadows } from '../utils/theme';
import manaoLocations from '../../data/manado-locations.json';

interface NearbyMapScreenProps {
  navigation: any;
}

const { height } = Dimensions.get('window');

export const NearbyMapScreen: React.FC<NearbyMapScreenProps> = ({ navigation }) => {
  const [viewMode, setViewMode] = useState<'map' | 'list'>('map');
  const [userLocation, setUserLocation] = useState<any>(null);
  const [nearbyPlaces, setNearbyPlaces] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedPlace, setSelectedPlace] = useState<any>(null);

  const { user } = useAuth();

  useEffect(() => {
    loadNearbyPlaces();
  }, []);

  const loadNearbyPlaces = async () => {
    try {
      setIsLoading(true);

      const location =
        (await getCurrentLocation().catch(() => null)) ?? {
          latitude: 1.4751,
          longitude: 124.8288,
          accuracy: 50
        };

      setUserLocation(location);

      // Get all places
      const allPlaces = [...manaoLocations.restaurants, ...manaoLocations.supermarkets];

      // Find nearby (within 10km)
      const nearby = findNearbyPlaces(
        location.latitude,
        location.longitude,
        allPlaces,
        10
      );

      setNearbyPlaces(nearby);
    } catch (error) {
      console.error('Error loading location:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background
    },
    mapContainer: {
      flex: 1,
      height: viewMode === 'map' ? height * 0.6 : 0
    },
    map: {
      width: '100%',
      height: '100%'
    },
    header: {
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.md,
      backgroundColor: colors.background,
      borderBottomWidth: 1,
      borderBottomColor: colors.border
    },
    title: {
      fontSize: 20,
      fontWeight: '600',
      color: colors.text,
      marginBottom: spacing.md,
      fontFamily: 'Poppins'
    },
    toggleButtons: {
      flexDirection: 'row',
      gap: spacing.sm
    },
    toggleButton: {
      flex: 1,
      paddingVertical: spacing.sm,
      paddingHorizontal: spacing.md,
      borderRadius: borderRadius.lg,
      alignItems: 'center',
      borderWidth: 1,
      borderColor: colors.border
    },
    toggleButtonActive: {
      backgroundColor: colors.primary,
      borderColor: colors.primary
    },
    toggleButtonText: {
      fontWeight: '600',
      color: colors.textLight,
      fontFamily: 'Poppins'
    },
    toggleButtonTextActive: {
      color: colors.background
    },
    listContainer: {
      flex: 1,
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.md
    },
    emptyState: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: spacing.lg
    },
    emptyText: {
      ...typography.body,
      color: colors.textLight,
      textAlign: 'center'
    },
    markerCallout: {
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm
    }
  });

  if (isLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Find Food Near You</Text>
        <View style={styles.toggleButtons}>
          <TouchableOpacity
            style={[styles.toggleButton, viewMode === 'map' && styles.toggleButtonActive]}
            onPress={() => setViewMode('map')}
          >
            <Text
              style={[
                styles.toggleButtonText,
                viewMode === 'map' && styles.toggleButtonTextActive
              ]}
            >
              📍 Map
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.toggleButton, viewMode === 'list' && styles.toggleButtonActive]}
            onPress={() => setViewMode('list')}
          >
            <Text
              style={[
                styles.toggleButtonText,
                viewMode === 'list' && styles.toggleButtonTextActive
              ]}
            >
              📋 List
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {viewMode === 'map' && userLocation && (
        <View style={styles.mapContainer}>
          <MapView
            style={styles.map}
            initialRegion={{
              latitude: userLocation.latitude,
              longitude: userLocation.longitude,
              latitudeDelta: 0.05,
              longitudeDelta: 0.05
            }}
          >
            {/* User marker */}
            <Marker
              coordinate={{
                latitude: userLocation.latitude,
                longitude: userLocation.longitude
              }}
              title="Your Location"
              pinColor={colors.primary}
            />

            {/* Place markers */}
            {nearbyPlaces.map((place) => (
              <Marker
                key={place.id}
                coordinate={{
                  latitude: place.latitude,
                  longitude: place.longitude
                }}
                title={place.name}
                description={`${place.distance}km away`}
                pinColor={
                  place.freeFood ? colors.danger : colors.warning
                }
                onPress={() => setSelectedPlace(place)}
              />
            ))}
          </MapView>
        </View>
      )}

      {viewMode === 'list' ? (
        <View style={styles.listContainer}>
          {nearbyPlaces.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyText}>No places found near your location</Text>
            </View>
          ) : (
            <FlatList
              data={nearbyPlaces}
              renderItem={({ item }) => (
                <FoodCard
                  id={item.id}
                  name={item.name}
                  category={item.category}
                  discount={item.discount}
                  freeFood={item.freeFood}
                  distance={formatDistance(item.distance)}
                  imageUrl={item.imageUrl}
                  onPress={(id) => navigation.navigate('FoodDetail', { foodId: id })}
                />
              )}
              keyExtractor={(item) => item.id}
              scrollEnabled={true}
            />
          )}
        </View>
      ) : null}
    </SafeAreaView>
  );
};
