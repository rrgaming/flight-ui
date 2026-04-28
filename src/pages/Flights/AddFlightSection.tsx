import { Button, Grid, Stack, TextField } from "@mui/material";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useAddFlightMutation } from "../../api/flightApi";
import { AddFlightRequest } from "../../api/models/flight";
import NumericField from "../../common/component/NumericField";
import { sometingWentWrongMessage } from "../../common/constants";
import { useSnackbar } from "../../common/hooks/useSnackbar";

const AddFlightSection = () => {
  const { showSnackbar } = useSnackbar();

  const [addFlight] = useAddFlightMutation();

  const validationSchema = Yup.object({
    flightNumber: Yup.number()
      .typeError("Must be a number")
      .min(0, "Must be 0 or more")
      .required("Flight Number is required"),
    destination: Yup.string().required("Destination is required"),
  });

  const formik = useFormik({
    initialValues: {
      flightNumber: "",
      destination: "",
    },
    validationSchema,
    onSubmit: async (values, { resetForm }) => {
      try {
        const payload: AddFlightRequest = {
          flightNumber: Number(values.flightNumber),
          destination: values.destination,
        };
        await addFlight(payload).unwrap();

        showSnackbar("Flight added", "success");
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
            <NumericField
              label="Flight Number"
              name="flightNumber"
              value={formik.values.flightNumber}
              onValueChange={(value) =>
                formik.handleChange({ target: { name: "flightNumber", value } })
              }
              error={
                formik.touched.flightNumber &&
                Boolean(formik.errors.flightNumber)
              }
              helperText={
                formik.touched.flightNumber && formik.errors.flightNumber
              }
              isPositiveOnly
            />
            <TextField
              label="Destination"
              name="destination"
              value={formik.values.destination}
              onChange={formik.handleChange}
              error={
                formik.touched.destination && Boolean(formik.errors.destination)
              }
              helperText={
                formik.touched.destination && formik.errors.destination
              }
            />
          </Stack>
        </Grid>
      </Grid>
      <Button type="submit" variant="contained">
        Add Flight
      </Button>
    </form>
  );
};

export default AddFlightSection;
