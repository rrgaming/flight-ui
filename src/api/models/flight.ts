import { Passenger } from "./passenger";

export interface Flight {
  flightNumber: number;
  destination: string;
  passengers: Passenger[];
}

export interface AddFlightRequest {
  flightNumber: number;
  destination: string;
}