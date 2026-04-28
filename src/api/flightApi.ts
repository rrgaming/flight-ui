// src/api/flightApi.ts
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { apiBaseUrl } from './constants';
import { AddFlightRequest, Flight } from './models/flight';
import { AddPassengerRequest, Passenger } from './models/passenger';

export const flightApi = createApi({
  reducerPath: 'flightApi',
  baseQuery: fetchBaseQuery({
    baseUrl: apiBaseUrl,
  }),
  tagTypes: ['Flights', 'Passengers'],
  endpoints: (builder) => ({
    // Flights
    getFlights: builder.query<Flight[], void>({
      query: () => '/flights',
      providesTags: ['Flights']
    }),

    addFlight: builder.mutation<void, AddFlightRequest>({
      query: (body) => ({
        url: '/flights',
        method: 'POST',
        body
      }),
      invalidatesTags: ['Flights']
    }),

    getFlight: builder.query<Flight, number>({
      query: (flightNumber) => `/flights/${flightNumber}`
    }),

    // Passengers
    getPassengers: builder.query<Passenger[], number>({
      query: (flightNumber) => `/flights/${flightNumber}/passengers`,
      providesTags: ['Passengers']
    }),

    addPassenger: builder.mutation<any, { flightNumber: number; data: AddPassengerRequest }>({
      query: ({ flightNumber, data }) => ({
        url: `/flights/${flightNumber}/passengers`,
        method: 'POST',
        body: data
      }),
      invalidatesTags: ['Passengers', 'Flights']
    })
  })
})

export const {
  useGetFlightsQuery,
  useAddFlightMutation,
  useGetFlightQuery,
  useGetPassengersQuery,
  useAddPassengerMutation
} = flightApi