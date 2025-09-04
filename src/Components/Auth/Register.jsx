import { Box, Snackbar, TextField } from "@mui/material";
import { ErrorMessage, Field, Form, Formik } from "formik";
import React, { useState } from "react";
import * as Yup from "yup";
import httpClient from "../../utils/httpClient";
import { useNavigate } from "react-router-dom";
import Loader from "../loader/Loader";

function Register() {
  const [closeSnackBar, setCloseSnakeBar] = useState(false);
  const [apiSuccessStatus, setApiSuccessStatus] = useState("");
  const [alertMessage, setAlertMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const initialValues = {
    name: "",
    email: "",
    phone: "",
    password: "",
    confirm_pass: "",
  };
  const validationSchema = Yup.object().shape({
    name: Yup.string().required("Name is required"),
    email: Yup.string().required("Email is required"),
    phone: Yup.number().required("Phone no. is required"),
    password: Yup.string().required("Password is required"),
    confirm_pass: Yup.string()
      .required("Confirm password is required")
      .oneOf(
        [Yup.ref("password"), null],
        "Confirm password must match password"
      ),
  });
  const register = async (userInfo) => {
    httpClient
      .post("users/create-user", userInfo)
      .then((res) => {
        // console.log("login => ", res)
        if (res.data && res.data?.success) {
          //store token in local storage
          setApiSuccessStatus("success");
          setAlertMessage("Registered Successfully");
          setCloseSnakeBar(true);
          navigate("/auth/login");
        }
      })
      .catch((error) => {
        setIsLoading(false);
        setApiSuccessStatus("error");
        setAlertMessage(error.response?.data?.message);
        setCloseSnakeBar(true);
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
      <div className="login-page">
        <div className="login-container">
          <div className="login-inner-container">
            <h4>Register</h4>
            <Formik
              initialValues={initialValues}
              validationSchema={validationSchema}
              onSubmit={(val) => register(val)}
            >
              <Form>
                <label>Name</label>
                <Field type="text" name="name" className="input-field" />
                <ErrorMessage className="error" component="div" name="name" />

                <label>Email</label>
                <Field type="text" name="email" className="input-field" />
                <ErrorMessage className="error" component="div" name="email" />

                <label>Phone No</label>
                <Field type="text" name="phone" className="input-field" />
                <ErrorMessage className="error" component="div" name="phone" />

                <label>Password</label>
                <Field
                  type="password"
                  name="password"
                  className="input-field"
                />
                <ErrorMessage
                  className="error"
                  component="div"
                  name="password"
                />
                <label>Confirm Password</label>
                <Field
                  type="password"
                  name="confirm_pass"
                  className="input-field"
                />
                <ErrorMessage
                  className="error"
                  component="div"
                  name="confirm_pass"
                />

                <button type="submit" className="submit-btn">
                  Register
                </button>
              </Form>
            </Formik>
          </div>
        </div>
      </div>
    </>
  );
}

export default Register;
