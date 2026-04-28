// pages/FlightsPage.tsx
import { CircularProgress } from "@mui/material";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  useAddFlightMutation,
  useGetFlightsQuery,
} from "../../api/flightApi";
import { AddFlightRequest } from "../../api/models/flight";
import { sometingWentWrongMessage } from "../../common/constants";
import { useSnackbar } from "../../common/hooks/useSnackbar";
import AddFlightSection from "./AddFlightSection";

const FlightsPage = () => {
  const [flightNumber, setFlightNumber] = useState("");
  const [destination, setDestination] = useState("");

  const { showSnackbar } = useSnackbar();

  const { data: flights = [], isFetching } = useGetFlightsQuery();
  const [addFlight] = useAddFlightMutation();

  const handleAdd = async () => {
    try {
      const payload: AddFlightRequest = {
        flightNumber: Number(flightNumber),
        destination,
      };
      await addFlight(payload).unwrap();

      showSnackbar("Flight added", "success");
      setFlightNumber("");
      setDestination("");
    } catch (err: any) {
      const message =
        err?.data?.message || err?.error || sometingWentWrongMessage;
      showSnackbar(message, "error");
    }
  };

  const columns: GridColDef[] = [
    {
      field: "flightNumber",
      headerName: "Flight Number",
      flex: 1,
      renderCell: (params) => (
        <Link to={`/flights/${params.row.flightNumber}`}>
          {params.row.flightNumber}
        </Link>
      ),
    },
    {
      field: "destination",
      headerName: "Destination",
      flex: 1,
    },
    {
      field: "totalPassengers",
      headerName: "Total Passengers",
      flex: 1,
      align: "center",
      headerAlign: "center",
    },
  ];

  const rows = flights.map((f) => ({
    id: f.flightNumber,
    flightNumber: f.flightNumber,
    destination: f.destination,
    totalPassengers: f.passengers?.length || 0,
  }));

  return (
    <div>
      <h2>Flights</h2>
      <AddFlightSection />

      {isFetching ? (
        <CircularProgress />
      ) : (
        <DataGrid
          rows={rows}
          columns={columns}
          disableRowSelectionOnClick
        />
      )}
    </div>
  );
};

export default FlightsPage;
