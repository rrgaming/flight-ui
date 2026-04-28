import {
    Button,
    FormControl,
    Grid,
    InputLabel,
    MenuItem,
    Select,
    Stack,
    TextField,
} from "@mui/material";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useAddPassengerMutation } from "../../api/flightApi";
import { AddPassengerRequest, FlightClass } from "../../api/models/passenger";
import NumericField from "../../common/component/NumericField";
import { sometingWentWrongMessage } from "../../common/constants";
import { useSnackbar } from "../../common/hooks/useSnackbar";

type Props = {
  flightNumber: string;
};

const AddPassengerSection = ({ flightNumber }: Props) => {
  const { showSnackbar } = useSnackbar();

  const [addPassenger] = useAddPassengerMutation();

  const validationSchema = Yup.object({
    firstName: Yup.string().required("First name is required"),
    lastName: Yup.string().required("Last name is required"),
    passengerId: Yup.string().required("Passenger ID is required"),
    class: Yup.mixed<FlightClass>().required("Class is required"),
    ticketPrice: Yup.number()
      .typeError("Must be a number")
      .min(0, "Must be 0 or more")
      .required("Ticket price is required"),
    numberOfBags: Yup.number().typeError("Must be a number").min(0).required(),
    totalBaggageWeight: Yup.number()
      .typeError("Must be a number")
      .min(0)
      .required(),
  });

  const formik = useFormik({
    initialValues: {
      firstName: "",
      lastName: "",
      passengerId: "",
      class: "" as FlightClass | "",
      ticketPrice: "",
      numberOfBags: "",
      totalBaggageWeight: "",
    },
    validationSchema,
    onSubmit: async (values, { resetForm }) => {
      try {
        const payload: AddPassengerRequest = {
          firstName: values.firstName,
          lastName: values.lastName,
          passengerId: values.passengerId,
          class: values.class as FlightClass,
          ticketPrice: Number(values.ticketPrice),
          numberOfBags: Number(values.numberOfBags),
          totalBaggageWeight: Number(values.totalBaggageWeight),
        };

        await addPassenger({
          flightNumber: Number(flightNumber),
          data: payload,
        }).unwrap();

        showSnackbar("Passenger added", "success");
        resetForm();
      } catch (err: any) {
        const message =
          err?.data?.message || err?.error || sometingWentWrongMessage;
        showSnackbar(message, "error");
      }
    },
  });

  return (
    <form onSubmit={formik.handleSubmit}>
      <Grid container spacing={2} sx={{ mb: 2 }}>
        <Grid size={6}>
          <Stack spacing={1} sx={{ mb: 2 }}>
            <TextField
              label="First Name"
              name="firstName"
              value={formik.values.firstName}
              onChange={formik.handleChange}
              error={
                formik.touched.firstName && Boolean(formik.errors.firstName)
              }
              helperText={formik.touched.firstName && formik.errors.firstName}
            />
            <TextField
              label="Last Name"
              name="lastName"
              value={formik.values.lastName}
              onChange={formik.handleChange}
              error={formik.touched.lastName && Boolean(formik.errors.lastName)}
              helperText={formik.touched.lastName && formik.errors.lastName}
            />
            <TextField
              label="Id"
              name="passengerId"
              value={formik.values.passengerId}
              onChange={formik.handleChange}
              error={
                formik.touched.passengerId && Boolean(formik.errors.passengerId)
              }
              helperText={
                formik.touched.passengerId && formik.errors.passengerId
              }
            />
            <FormControl
              error={formik.touched.class && Boolean(formik.errors.class)}
            >
              <InputLabel>Class</InputLabel>
              <Select
                name="class"
                value={formik.values.class}
                onChange={formik.handleChange}
                label="Class"
              >
                {Object.keys(FlightClass)
                  .filter((k) => isNaN(Number(k)))
                  .map((key) => (
                    <MenuItem
                      key={key}
                      value={FlightClass[key as keyof typeof FlightClass]}
                    >
                      {key} Class
                    </MenuItem>
                  ))}
              </Select>
            </FormControl>
          </Stack>
        </Grid>
        <Grid size={6}>
          <Stack spacing={1} sx={{ mb: 2 }}>
            <NumericField
              label="Payment Amount"
              name="ticketPrice"
              value={formik.values.ticketPrice}
              onValueChange={(value) =>
                formik.handleChange({ target: { name: "ticketPrice", value } })
              }
              error={
                formik.touched.ticketPrice && Boolean(formik.errors.ticketPrice)
              }
              helperText={
                formik.touched.ticketPrice && formik.errors.ticketPrice
              }
              isPositiveOnly
              isDecimal
            />
            <NumericField
              label="Number of Bags"
              name="numberOfBags"
              value={formik.values.numberOfBags}
              onValueChange={(value) =>
                formik.handleChange({ target: { name: "numberOfBags", value } })
              }
              error={
                formik.touched.numberOfBags &&
                Boolean(formik.errors.numberOfBags)
              }
              helperText={
                formik.touched.numberOfBags && formik.errors.numberOfBags
              }
              isPositiveOnly
            />
            <NumericField
              label="Total Baggage Weight"
              name="totalBaggageWeight"
              value={formik.values.totalBaggageWeight}
              onValueChange={(value) =>
                formik.handleChange({
                  target: { name: "totalBaggageWeight", value },
                })
              }
              error={
                formik.touched.totalBaggageWeight &&
                Boolean(formik.errors.totalBaggageWeight)
              }
              helperText={
                formik.touched.totalBaggageWeight &&
                formik.errors.totalBaggageWeight
              }
              isPositiveOnly
              isDecimal
            />
          </Stack>
        </Grid>
      </Grid>
      <Button type="submit" variant="contained">
        Add Passenger
      </Button>
    </form>
  );
};

export default AddPassengerSection;
