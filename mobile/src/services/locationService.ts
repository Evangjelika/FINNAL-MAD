// src/services/locationService.ts

import { PermissionsAndroid, Platform } from 'react-native';
import * as ExpoLocation from 'expo-location';

export interface Location {
  latitude: number;
  longitude: number;
  accuracy: number;
}

export interface NearbyPlace {
  id: string;
  name: string;
  category: string;
  latitude: number;
  longitude: number;
  address: string;
  distance: number;
  discount: number;
  freeFood: boolean;
  description: string;
  imageUrl: string;
}

// Request location permissions
export async function requestLocationPermission(): Promise<boolean> {
  try {
    if (Platform.OS === 'android') {
      const result = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        {
          title: 'ZeroBite Location Permission',
          message: 'ZeroBite needs access to your location to find nearby food assistance.',
          buttonNeutral: 'Ask Me Later',
          buttonNegative: 'Cancel',
          buttonPositive: 'OK'
        }
      );
      return result === PermissionsAndroid.RESULTS.GRANTED;
    }
    const { status } = await ExpoLocation.requestForegroundPermissionsAsync();
    return status === 'granted';
  } catch (error) {
    console.error('Permission error:', error);
    return false;
  }
}

// Get current user location
export async function getCurrentLocation(): Promise<Location> {
  const permissionGranted = await requestLocationPermission();

  if (!permissionGranted) {
    throw new Error('Location permission denied');
  }

  const position = await ExpoLocation.getCurrentPositionAsync({
    accuracy: ExpoLocation.Accuracy.Balanced
  });

  return {
    latitude: position.coords.latitude,
    longitude: position.coords.longitude,
    accuracy: position.coords.accuracy ?? 0
  };
}

// Calculate distance between two coordinates (Haversine formula)
export function calculateDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371; // Earth radius in kilometers
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLon = (lon2 - lon1) * (Math.PI / 180);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * (Math.PI / 180)) *
      Math.cos(lat2 * (Math.PI / 180)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c;

  return Math.round(distance * 10) / 10; // Round to 1 decimal place
}

// Find nearby places
export function findNearbyPlaces(
  userLat: number,
  userLon: number,
  places: any[],
  maxDistance: number = 10
): NearbyPlace[] {
  return places
    .map((place) => ({
      ...place,
      distance: calculateDistance(userLat, userLon, place.latitude, place.longitude)
    }))
    .filter((place) => place.distance <= maxDistance)
    .sort((a, b) => a.distance - b.distance);
}

// Format distance for display
export function formatDistance(km: number): string {
  if (km < 1) {
    return `${Math.round(km * 1000)}m away`;
  }
  return `${km.toFixed(1)}km away`;
}

// Watch user location (for real-time updates)
export function watchLocation(
  onLocationChange: (location: Location) => void,
  onError: (error: any) => void
): number {
  ExpoLocation.watchPositionAsync(
    {
      accuracy: ExpoLocation.Accuracy.Balanced,
      timeInterval: 5000,
      distanceInterval: 10
    },
    (position) => {
      onLocationChange({
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
        accuracy: position.coords.accuracy ?? 0
      });
    }
  ).catch(onError);

  return 0;
}
