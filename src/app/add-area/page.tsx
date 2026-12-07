/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';
import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { useAppDispatch } from '@/lib/hooks';
import { setArea } from '@/lib/features/area/area';
import { useRouter } from 'next/navigation';
// import SavedAreas from '@/components/SavedAreas';
import dynamic from 'next/dynamic';
import { config } from '@/config';

const LocationMap = dynamic(() => import('@/components/MapView'), {
  loading: () => <p className="ui-state">loading...</p>,
  ssr: false,
});

const Page: React.FC = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedPlace, setSelectedPlace] = useState<any | null>(null);
  const [markerMoved, setMarkerMoved] = useState<boolean>(false);

  const [draggable, setDraggable] = useState(true);

  const dispatch = useAppDispatch();
  const router = useRouter();
  const [latLong, setLatLong] = useState<{ lat: string; long: string } | null>(
    null,
  );

  const API_KEY = config.barikoiApiKey;
  const [sessionId, setSessionId] = useState<string | null>(null);

  // Fetch matching places
  const searchPlaces = useCallback(async (searchQuery: string) => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(
        `https://barikoi.xyz/api/v2/search-place?q=${searchQuery}&api_key=${API_KEY}`,
      );
      setResults(response.data.places || []);
      setSessionId(response.data.session_id);
    } catch (err: any) {
      console.log(err);
      setError('Failed to fetch places. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [API_KEY]);

  // Debounce handler
  useEffect(() => {
    setDraggable(false);
    if (query.trim() === '') {
      setResults([]);
      return;
    }
    const timeoutId = setTimeout(() => {
      searchPlaces(query);
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [query, searchPlaces]);

  // Fetch place details to get latitude and longitude
  const fetchPlaceDetails = async (placeCode: string) => {
    if (!sessionId) {
      setError('Session ID is missing. Please search again.');
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(
        `https://barikoi.xyz/api/v2/places?place_code=${placeCode}&api_key=${API_KEY}&session_id=${sessionId}`,
      );
      const details = response.data.place;
      setLatLong({ lat: details.latitude, long: details.longitude });
    } catch (err: any) {
      console.log(err);
      setError('Failed to fetch place details. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (latLong?.lat !== '' && latLong?.long !== '' && markerMoved) {
      fetch(
        `https://barikoi.xyz/v2/api/search/reverse/geocode?api_key=${API_KEY}&longitude=${latLong?.long}&latitude=${latLong?.lat}&address=true&area=true`,
      )
        .then((res) => res.json())
        .then((res) => {
          setMarkerMoved(false);
          setSelectedPlace({
            address: res.place.address,
          });
        });
    }
  }, [latLong, API_KEY, markerMoved]);

  function handleAddAddress() {
    dispatch(
      setArea({
        _id: '0',
        detail: selectedPlace.address as string,
        area: selectedPlace.address.split(' ')[
          selectedPlace.address.split(' ').length - 2
        ] as string,
        geocode: {
          lat: parseFloat(latLong?.lat as string),
          long: parseFloat(latLong?.long as string),
        },
        barikoi_id: 0,
      }),
    );
    router.back();
  }

  const handleSelectPlace = (place: any) => {
    setDraggable(true);
    setSelectedPlace(place);
    setResults([]);
    fetchPlaceDetails(place.place_code);
  };

  return (
    <div className="search-place-component ui-page pb-24 lg:pb-0 gap-4 lg:flex-row lg:items-start lg:gap-8">
      <div className="contents lg:flex lg:flex-col lg:gap-4 lg:flex-1 lg:min-w-0 lg:max-w-[400px]">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for an address..."
          className="search-input ui-search w-full px-4 text-sm"
        />
        {loading && <p className="ui-state py-3">Loading...</p>}
        {error && <p className="ui-state py-3 text-[red]">{error}</p>}
        <ul className="results-list ui-flat overflow-hidden max-h-[200px] overflow-y-auto empty:hidden">
          {results.map((place, index) => (
            <li
              key={index}
              onClick={() => handleSelectPlace(place)}
              className="px-4 py-3.5 t-body cursor-pointer border-b border-gray-100 last:border-b-0"
            >
              {place.address}
            </li>
          ))}
        </ul>
        {selectedPlace && (
          <div className="selected-place-info ui-flat bg-gray-50 p-4 flex flex-col gap-3">
            <div className="flex flex-col gap-0.5">
              <p className="t-cap t-muted">Selected Address:</p>
              <p className="t-body">{selectedPlace.address}</p>
            </div>
            <div className="flex flex-col gap-0.5">
              <p className="t-cap t-muted">Place Code:</p>
              <p className="t-body">{selectedPlace.place_code}</p>
            </div>
          </div>
        )}
        {latLong && (
          <button
            type="button"
            onClick={handleAddAddress}
            className="ui-btn ui-btn-outline order-2 lg:order-none text-[#283b77] border-[#283b77]"
          >
            Add Address
          </button>
        )}
      </div>

      {latLong && (
        <div className="order-1 lg:order-none w-full min-w-0 lg:flex-1">
          <LocationMap
            latitude={parseFloat(latLong.lat)}
            longitude={parseFloat(latLong.long)}
            address={selectedPlace?.address}
            draggable={draggable}
            setLatLong={setLatLong}
            setMarkerMoved={setMarkerMoved}
          />
        </div>
      )}
      {/* <SavedAreas /> */}
    </div>
  );
};

export default Page;
