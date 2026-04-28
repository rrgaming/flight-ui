
export interface Passenger {
  passengerId: string;
  firstName: string;
  lastName: string;
  class: FlightClass;
  ticketPrice: number;
  numberOfBags: number;
  totalBaggageWeight: number;
  seatNumber: number;
}

export enum FlightClass {
  Economy = "Economy",
  Business = "Business",
  First = "First"
}

export interface AddPassengerRequest {
  firstName: string;
  lastName: string;
  passengerId: string;
  class: FlightClass;
  ticketPrice: number;
  numberOfBags: number;
  totalBaggageWeight: number;
}