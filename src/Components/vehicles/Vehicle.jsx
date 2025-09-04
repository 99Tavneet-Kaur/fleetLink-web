import React, { useEffect, useState } from "react";
import httpClient from "../../utils/httpClient";
import Loader from "../loader/Loader";
import {
  Box,
  Button,
  Modal,
  Snackbar,
  TextField,
  Typography,
} from "@mui/material";
import moment from "moment";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DateTimePicker } from "@mui/x-date-pickers/DateTimePicker";
import { useNavigate } from "react-router-dom";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 400,
  bgcolor: "background.paper",
  border: "2px solid #000",
  boxShadow: 24,
  p: 4,
  overflowY: "auto",
  margin: "10% 0",
};

function Vehicle() {
  const [vehicle, setVehicle] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [capacity, setCapacity] = useState("");
  const [startPincode, setStartPincode] = useState("");
  const [endPincode, setEndPincode] = useState("");
  const [date, setDate] = useState();
  const [closeSnackBar, setCloseSnakeBar] = useState(false);
  const [apiSuccessStatus, setApiSuccessStatus] = useState("");
  const [alertMessage, setAlertMessage] = useState("");
  const [open, setOpen] = useState(false);
  const [selectVehicel, setSelectVehicle] = useState("");
  const navigate = useNavigate();
  const [book, setBook] = useState({
    vehicleId: "",
    capacity: "",
    fromLoc: {
      companyName: "",
      street: "",
      locality: "",
      state: "",
      pincode: "",
    },
    toLoc: {
      companyName: "",
      street: "",
      locality: "",
      state: "",
      pincode: "",
    },
    date: "",
  });

  useEffect(() => {
    const fetchVehicle = () => {
      setIsLoading(true);
      httpClient
        .get(`vehicle/get-filter-vehicle`, {
          capacity,
          startPincode,
          endPincode,
          date,
        })
        .then((res) => {
          setVehicle(res.data.result);
        })
        .catch((err) => {
          console.log("err", err);
          setVehicle([]);
        })
        .finally(() => {
          setIsLoading(false);
        });
    };
    fetchVehicle();
  }, [capacity, startPincode, endPincode, date]);

  const isBookValid = (bookObj) => {
    const isEmpty = (value) => {
      if (typeof value === "object" && value !== null) {
        return Object.values(value).some(isEmpty);
      }
      return value === "";
    };

    return !isEmpty(bookObj);
  };
  const bookVehicle = () => {
    if (!isBookValid(book)) {
      alert("Please fill out all required fields.");
      return;
    }
    setIsLoading(true);
    httpClient
      .post(`booking/create-booking`, {
        vehicleId: selectVehicel,
        capacity: book.capacity,
        fromLoc: book.fromLoc,
        toLoc: book.toLoc,
        date: book.date,
      })
      .then((res) => {
        setApiSuccessStatus("success");
        setAlertMessage(res.data.message);
        setCloseSnakeBar(true);
      })
      .catch((error) => {
        setApiSuccessStatus("error");
        setAlertMessage(error.response?.data?.message);
        setCloseSnakeBar(true);
      })
      .finally(() => {
        setIsLoading(false);
        setOpen(false);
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
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <h3>Vehicles List</h3>
            <Button onClick={() => navigate("/add-vehicles")}>
              {" "}
              Add Vehicle
            </Button>
            <Button
              onClick={() => {
                window.localStorage.removeItem("FleetLinkToken");
                navigate("/auth/login");
              }}
            >
              {" "}
              Logout
            </Button>
          </div>
          <div className="filter-options">
            <div>
              <label>Capacity</label>
              <input
                placeholder="Capacity"
                onChange={(e) => setCapacity(e.target.value)}
              />
            </div>
            <div>
              <label>Start Pincode</label>
              <input
                placeholder="Start Pincode"
                onChange={(e) => setStartPincode(e.target.value)}
              />
            </div>
            <div>
              <label>Destination Pincode</label>
              <input
                placeholder="End Pincode"
                onChange={(e) => setEndPincode(e.target.value)}
              />
            </div>
            <div>
              <label>Date</label>
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DateTimePicker
                  label="Basic date time picker"
                  onChange={(e) =>
                    setDate(moment(e).format("YYYY-MM-DD HH:mm"))
                  }
                />
              </LocalizationProvider>
            </div>
          </div>
          <div className="vehicle-cards">
            {vehicle.length > 0 ? (
              vehicle.map((item, index) => (
                <>
                  <div className="card" key={index}>
                    <h3>{item.vehicleName}</h3>
                    <div>
                      <label>Vehicle No:</label>
                      <span>{item.vehicleNumber}</span>
                    </div>
                    <div>
                      <label>Capacity: </label>
                      <span>{item.capacity} tons</span>
                    </div>
                    <div>
                      <label>Start Loc:</label>
                      <span>{`${item.startLoc?.companyName}, ${item.startLoc?.street}, ${item.startLoc.locality}, ${item.startLoc.state}, ${item.startLoc.pincode}`}</span>
                    </div>
                    <div>
                      <label>Destination:</label>
                      <span>{`${item.startLoc?.companyName}, ${item.startLoc?.street}, ${item.startLoc.locality}, ${item.startLoc.state}, ${item.startLoc.pincode}`}</span>
                    </div>
                    <div>
                      <label>Availablity:</label>
                      <span>
                        {item.availability ? "Available" : "Unavailable"}
                      </span>
                    </div>
                    <div>
                      <label>Start Time:</label>
                      <span>
                        {moment(item.date).format("YYYY-MM-DD HH:mm")}
                      </span>
                    </div>
                    <div>
                      <label>End Time:</label>
                      <span>
                        {moment(item.endTime).format("YYYY-MM-DD HH:mm")}
                      </span>
                    </div>
                    <div>
                      <button
                        onClick={() => {
                          setSelectVehicle(item._id);
                          setOpen(true);
                        }}
                      >
                        Book Vehicle
                      </button>
                    </div>
                  </div>
                </>
              ))
            ) : (
              <div>
                <h3>No vehicles found</h3>
              </div>
            )}
          </div>
        </div>
      </div>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        sx={{ overflowY: "auto", height: "auto", padding: "20px" }}
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2">
            Enter the Details of Booking
          </Typography>
          <TextField
            value={book.capacity}
            fullWidth
            variant="filled"
            label="Capacity"
            onChange={(e) =>
              setBook((prev) => ({
                ...prev,
                capacity: e.target.value,
              }))
            }
          />
          <label>Start Location</label>
          <TextField
            value={book.fromLoc.companyName}
            fullWidth
            variant="filled"
            label="Company Name"
            onChange={(e) =>
              setBook((prev) => ({
                ...prev,
                fromLoc: {
                  ...prev.fromLoc,
                  companyName: e.target.value,
                },
              }))
            }
          />
          <TextField
            value={book.fromLoc.street}
            fullWidth
            variant="filled"
            label="Street"
            onChange={(e) =>
              setBook((prev) => ({
                ...prev,
                fromLoc: {
                  ...prev.fromLoc,
                  street: e.target.value,
                },
              }))
            }
          />
          <TextField
            value={book.fromLoc.locality}
            fullWidth
            variant="filled"
            label="Locality"
            onChange={(e) =>
              setBook((prev) => ({
                ...prev,
                fromLoc: {
                  ...prev.fromLoc,
                  locality: e.target.value,
                },
              }))
            }
          />
          <TextField
            value={book.fromLoc.state}
            fullWidth
            variant="filled"
            label="state"
            onChange={(e) =>
              setBook((prev) => ({
                ...prev,
                fromLoc: {
                  ...prev.fromLoc,
                  state: e.target.value,
                },
              }))
            }
          />
          <TextField
            value={book.fromLoc.pincode}
            fullWidth
            variant="filled"
            label="pincode"
            onChange={(e) =>
              setBook((prev) => ({
                ...prev,
                fromLoc: {
                  ...prev.fromLoc,
                  pincode: e.target.value,
                },
              }))
            }
          />
          <label>Destination Location</label>
          <TextField
            value={book.toLoc.companyName}
            fullWidth
            variant="filled"
            label="Company Name"
            onChange={(e) =>
              setBook((prev) => ({
                ...prev,
                toLoc: {
                  ...prev.toLoc,
                  companyName: e.target.value,
                },
              }))
            }
          />
          <TextField
            value={book.toLoc.street}
            fullWidth
            variant="filled"
            label="Street"
            onChange={(e) =>
              setBook((prev) => ({
                ...prev,
                toLoc: {
                  ...prev.toLoc,
                  street: e.target.value,
                },
              }))
            }
          />
          <TextField
            value={book.toLoc.locality}
            fullWidth
            variant="filled"
            label="Locality"
            onChange={(e) =>
              setBook((prev) => ({
                ...prev,
                toLoc: {
                  ...prev.toLoc,
                  locality: e.target.value,
                },
              }))
            }
          />
          <TextField
            value={book.toLoc.state}
            fullWidth
            variant="filled"
            label="state"
            onChange={(e) =>
              setBook((prev) => ({
                ...prev,
                toLoc: {
                  ...prev.toLoc,
                  state: e.target.value,
                },
              }))
            }
          />
          <TextField
            value={book.toLoc.pincode}
            fullWidth
            variant="filled"
            label="pincode"
            onChange={(e) =>
              setBook((prev) => ({
                ...prev,
                toLoc: {
                  ...prev.fromLoc,
                  pincode: e.target.value,
                },
              }))
            }
          />
          <label>Date</label>
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DateTimePicker
              label="Date and Time"
              ampm={false}
              onChange={(e) =>
                setBook((prev) => ({
                  ...prev,
                  date: moment(e).format("YYYY-MM-DD HH:mm"),
                }))
              }
            />
          </LocalizationProvider>
          <br />
          <Button onClick={bookVehicle}>Book</Button>
        </Box>
      </Modal>
    </>
  );
}

export default Vehicle;
