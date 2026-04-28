import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { CircularProgress, IconButton, Stack, Typography } from "@mui/material";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import { useNavigate, useParams } from "react-router-dom";
import { useGetFlightQuery, useGetPassengersQuery } from "../../api/flightApi";
import AddPassengerSection from "./AddPassengerSection";

const PassengersPage = () => {
  const { flightNumber } = useParams();
  const navigate = useNavigate();

  const { data: passengers = [], isFetching: isFetchingPassengers } =
    useGetPassengersQuery(Number(flightNumber));
  const { data: flight, isFetching: isFetchingFlight } = useGetFlightQuery(
    Number(flightNumber),
    { skip: !flightNumber },
  );

  const columns: GridColDef[] = [
    { field: "firstName", headerName: "First Name", flex: 1 },
    { field: "lastName", headerName: "Last Name", flex: 1 },
    { field: "passengerId", headerName: "Passenger ID", flex: 1 },
    { field: "class", headerName: "Class", flex: 1 },
    {
      field: "seatNumber",
      headerName: "Seat Number",
      flex: 1,
      align: "center",
      headerAlign: "center",
    },
    { field: "ticketPrice", headerName: "Payment Amount", flex: 1 },
    {
      field: "numberOfBags",
      headerName: "No. of Bags",
      flex: 1,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "totalBaggageWeight",
      headerName: "Total Baggage Weight",
      flex: 1,
    },
  ];

  const rows = passengers.map((p) => ({
    id: p.passengerId || p.firstName, // DataGrid requires unique id
    firstName: p.firstName,
    lastName: p.lastName,
    passengerId: p.passengerId,
    class: p.class,
    seatNumber: p.seatNumber,
    ticketPrice: p.ticketPrice,
    numberOfBags: p.numberOfBags,
    totalBaggageWeight: p.totalBaggageWeight,
  }));

  return (
    <div>
      {isFetchingFlight ? (
        <CircularProgress />
      ) : (
        <Stack spacing={2} sx={{ mb: 2, alignItems: "center" }} direction="row">
          <IconButton aria-label="back" onClick={() => navigate("/flights")}>
            <ArrowBackIcon fontSize="inherit" />
          </IconButton>
          <Typography variant="h6" gutterBottom>
            Flight: {flight?.flightNumber} - {flight?.destination}
          </Typography>
        </Stack>
      )}

      {flightNumber && <AddPassengerSection flightNumber={flightNumber} />}

      {isFetchingPassengers ? (
        <CircularProgress />
      ) : (
        <DataGrid rows={rows} columns={columns} disableRowSelectionOnClick />
      )}
    </div>
  );
};

export default PassengersPage;
