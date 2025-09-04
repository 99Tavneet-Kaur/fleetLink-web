import { Button, Snackbar, TextField, Typography } from "@mui/material";
import React, { useState } from "react";
import Loader from "../loader/Loader";
import httpClient from "../../utils/httpClient";
import { useNavigate } from "react-router-dom";
import moment from "moment";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DateTimePicker } from "@mui/x-date-pickers/DateTimePicker";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";

function AddVehicle() {
  const [closeSnackBar, setCloseSnakeBar] = useState(false);
  const [apiSuccessStatus, setApiSuccessStatus] = useState("");
  const [alertMessage, setAlertMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const [vehicle, setVehicle] = useState({
    vehicleName: "",
    vehicleNumber: "",
    capacity: "",
    startLoc: {
      companyName: "",
      street: "",
      locality: "",
      state: "",
      pincode: "",
    },
    destination: {
      companyName: "",
      street: "",
      locality: "",
      state: "",
      pincode: "",
    },
    date: "",
    noOfTyres: "",
  });

  const isVehicelValid = (vehicleObj) => {
    const isEmpty = (value) => {
      if (typeof value === "object" && value !== null) {
        return Object.values(value).some(isEmpty);
      }
      return value === "";
    };

    return !isEmpty(vehicleObj);
  };

  const addVehicle = () => {
    if (!isVehicelValid(vehicle)) {
      alert("Please fill out all required fields.");
      return;
    }
    setIsLoading(true);
    httpClient
      .post("vehicle/create-vehicle", vehicle)
      .then((res) => {
        setApiSuccessStatus("success");
        setAlertMessage("Vehicle created successfully");
        setCloseSnakeBar(true);
      })
      .catch((err) => {
        setApiSuccessStatus("error");
        setAlertMessage(err.response.data.message);
        setCloseSnakeBar(true);
      })
      .finally(() => {
        setIsLoading(false);
        navigate("/vehicles");
      });
  };
  return (
    <>
      <Snackbar
        open={closeSnackBar}
        onClose={() => setCloseSnakeBar(false)}
        autoHideDuration={3000}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
        sx={{
          "& .MuiSnackbarContent-root": {
            backgroundColor: apiSuccessStatus === "success" ? "green" : "red",
            color: "white",
            fontSize: "medium",
          },
        }}
        message={alertMessage}
      />
      {isLoading && <Loader />}
      <div className="container">
        <div className="vehicle-list">
          <h3>Add Vehicle</h3>
          <Typography id="modal-modal-title" variant="h6" component="h2">
            Enter the Vehicle Details
          </Typography>
          <div className="vehicle-cards">
            <div className="input-form">
              <TextField
                value={vehicle.vehicleName}
                fullWidth
                variant="filled"
                label="Vehicle Name"
                onChange={(e) =>
                  setVehicle((prev) => ({
                    ...prev,
                    vehicleName: e.target.value,
                  }))
                }
              />
            </div>
            <div className="input-form">
              <TextField
                value={vehicle.vehicleNumber}
                fullWidth
                variant="filled"
                label="Vehicle Number"
                onChange={(e) =>
                  setVehicle((prev) => ({
                    ...prev,
                    vehicleNumber: e.target.value,
                  }))
                }
              />
            </div>
            <div className="input-form">
              <TextField
                value={vehicle.capacity}
                fullWidth
                variant="filled"
                label="Capacity"
                onChange={(e) =>
                  setVehicle((prev) => ({
                    ...prev,
                    capacity: e.target.value,
                  }))
                }
              />
            </div>
            <div className="input-form">
              <TextField
                value={vehicle.startLoc.companyName}
                fullWidth
                variant="filled"
                label="Start Loc Company Name"
                onChange={(e) =>
                  setVehicle((prev) => ({
                    ...prev,
                    startLoc: {
                      ...prev.startLoc,
                      companyName: e.target.value,
                    },
                  }))
                }
              />
            </div>
            <div className="input-form">
              <TextField
                value={vehicle.startLoc.street}
                fullWidth
                variant="filled"
                label="Start Loc Street"
                onChange={(e) =>
                  setVehicle((prev) => ({
                    ...prev,
                    startLoc: {
                      ...prev.startLoc,
                      street: e.target.value,
                    },
                  }))
                }
              />
            </div>
            <div className="input-form">
              <TextField
                value={vehicle.startLoc.locality}
                fullWidth
                variant="filled"
                label="Start Loc Locality"
                onChange={(e) =>
                  setVehicle((prev) => ({
                    ...prev,
                    startLoc: {
                      ...prev.startLoc,
                      locality: e.target.value,
                    },
                  }))
                }
              />
            </div>
            <div className="input-form">
              <TextField
                value={vehicle.startLoc.state}
                fullWidth
                variant="filled"
                label="Start Loc state"
                onChange={(e) =>
                  setVehicle((prev) => ({
                    ...prev,
                    startLoc: {
                      ...prev.startLoc,
                      state: e.target.value,
                    },
                  }))
                }
              />
            </div>
            <div className="input-form">
              <TextField
                value={vehicle.startLoc.pincode}
                fullWidth
                variant="filled"
                label="Start Loc pincode"
                onChange={(e) =>
                  setVehicle((prev) => ({
                    ...prev,
                    startLoc: {
                      ...prev.startLoc,
                      pincode: e.target.value,
                    },
                  }))
                }
              />
            </div>
            <div className="input-form">
              <TextField
                value={vehicle.destination.companyName}
                fullWidth
                variant="filled"
                label="Destination Company Name"
                onChange={(e) =>
                  setVehicle((prev) => ({
                    ...prev,
                    destination: {
                      ...prev.destination,
                      companyName: e.target.value,
                    },
                  }))
                }
              />
            </div>
            <div className="input-form">
              <TextField
                value={vehicle.destination.street}
                fullWidth
                variant="filled"
                label="Destination Street"
                onChange={(e) =>
                  setVehicle((prev) => ({
                    ...prev,
                    destination: {
                      ...prev.destination,
                      street: e.target.value,
                    },
                  }))
                }
              />
            </div>
            <div className="input-form">
              <TextField
                value={vehicle.destination.locality}
                fullWidth
                variant="filled"
                label="Destination Locality"
                onChange={(e) =>
                  setVehicle((prev) => ({
                    ...prev,
                    destination: {
                      ...prev.destination,
                      locality: e.target.value,
                    },
                  }))
                }
              />
            </div>
            <div className="input-form">
              <TextField
                value={vehicle.destination.state}
                fullWidth
                variant="filled"
                label="Destination state"
                onChange={(e) =>
                  setVehicle((prev) => ({
                    ...prev,
                    destination: {
                      ...prev.destination,
                      state: e.target.value,
                    },
                  }))
                }
              />
            </div>
            <div className="input-form">
              <TextField
                value={vehicle.destination.pincode}
                fullWidth
                variant="filled"
                label=" Destination pincode"
                onChange={(e) =>
                  setVehicle((prev) => ({
                    ...prev,
                    destination: {
                      ...prev.destination,
                      pincode: e.target.value,
                    },
                  }))
                }
              />
            </div>
            <div className="input-form">
              {/* <label>Date</label> */}
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DateTimePicker
                  label="Date and Time"
                  ampm={false}
                  onChange={(e) =>
                    setVehicle((prev) => ({
                      ...prev,
                      date: moment(e).format("YYYY-MM-DD HH:mm"),
                    }))
                  }
                />
              </LocalizationProvider>
            </div>
            <div className="input-form">
              <TextField
                value={vehicle.noOfTyres}
                fullWidth
                variant="filled"
                label="No Of Tyres"
                onChange={(e) =>
                  setVehicle((prev) => ({
                    ...prev,
                    noOfTyres: e.target.value,
                  }))
                }
              />
            </div>
            <br />
            <Button onClick={addVehicle}>Add Vehicle</Button>
          </div>
        </div>
      </div>
    </>
  );
}

export default AddVehicle;
