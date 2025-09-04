import { Box, Snackbar, TextField } from "@mui/material";
import { ErrorMessage, Field, Form, Formik } from "formik";
import React, { useState } from "react";
import * as Yup from "yup";
import httpClient from "../../utils/httpClient";
import { useNavigate } from "react-router-dom";
import Loader from "../loader/Loader";

function Login() {
  const [closeSnackBar, setCloseSnakeBar] = useState(false);
  const [apiSuccessStatus, setApiSuccessStatus] = useState("");
  const [alertMessage, setAlertMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const initialValues = {
    email: "",
    password: "",
  };
  const validationSchema = Yup.object().shape({
    email: Yup.string()
      .required("Email is required")
      .matches(
        /^[\w\.-]+@[\w\.-]+\.[a-zA-Z]{2,}$/,
        "Enter a valid email address with a domain (e.g. user@example.com)"
      ),
    password: Yup.string().required("Password is required"),
  });

  const login = async (userInfo) => {
    httpClient
      .post("users/login", userInfo)
      .then((res) => {
        // console.log("login => ", res)
        if (res.data && res.data?.success) {
          //store token in local storage
          window.localStorage.setItem("FleetLinkToken", res.data.result.token);
          setApiSuccessStatus("success");
          setAlertMessage("Logged In Successfully");
          setCloseSnakeBar(true);
          navigate("/vehicles");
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
            <h4>Login</h4>
            <Formik
              initialValues={initialValues}
              validationSchema={validationSchema}
              onSubmit={(val) => login(val)}
            >
              <Form>
                <label>Email</label>
                <Field type="text" name="email" className="input-field" />
                <ErrorMessage className="error" component="div" name="email" />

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

                <button type="submit" className="submit-btn">
                  Login
                </button>
              </Form>
            </Formik>
            <a href="/auth/register">Not a user? Register</a>
          </div>
        </div>
      </div>
    </>
  );
}

export default Login;
