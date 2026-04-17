import React, { useContext, useEffect, useState } from "react";
import Grid from "@mui/material/Grid";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import { Container } from "@material-ui/core";
import * as mutations from "../../../operations/mutations";
import { useLazyQuery, useMutation } from "@apollo/client";
import Snackbar from "@mui/material/Snackbar";
import { CircularProgress, IconButton, InputLabel } from "@mui/material";
import Alert from "@mui/material/Alert";
import { Link } from "react-router-dom";
import { useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { CountryContext, mainContext } from "../MainComponent";
import * as queries from "../../../operations/queries";
import { toast } from "react-toastify";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import MessageWithLinks from "../../../components/MessageWithLinks/MessageWithLinks";

interface RegProps {
  onClose: () => void;
  // onTokenGenerated: (token: string) => void;
}

function Registration(props?: RegProps) {
  let loggedInToken = localStorage.getItem("loggedInCust");
  const userLoggedIn = localStorage.getItem("LoggedInUser");
  const [islogin, setIslogin] = useState<any>(
    loggedInToken && JSON.parse(loggedInToken)
  );
  const location = useLocation();
  const { t } = useTranslation();
  const { store } = useContext(CountryContext);
  const storePath = window.location.pathname;
  const selectedStores =
    store && store !== "" ? store : storePath?.split("/")?.[1];
  const previousRouteParams = location.state;
  const [resError, setResError] = useState("");
  const [showErrorAlert, setShowErrorAlert] = useState(false);
  const [registrationSuccess, setRegistrationSuccess] = useState(false);
  const [openSnack, setOpenSnack] = useState(false);
  const [confPassword, setConfPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [passwordError, setPasswordError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfPassword, setShowConfPassword] = useState(false);
  const { quest_cart_id, set_quest_cart_id } = useContext(mainContext);

  useEffect(() => {
    window?.scrollTo(0, 0);
  }, []);
  const [formData, setFormData] = useState({
    firstname: "",
    lastname: "",
    email: "",
    password: "",
    is_subscribed: false,
  });

  const handleChange = (event: any) => {
    const { name, value } = event.target;
    setFormData({
      ...formData,
      [name]: value,
    });

    if (name === "password") {
      if (value.length >= 2) {
        if (!isStrongPassword(value)) {
          setPasswordError(t("auth.registration.pwd_length_err"));
        } else {
          setPasswordError("");
        }
      } else {
        setPasswordError("");
      }
    }
  };

  const [createCustomer] = useMutation(
    mutations.loginMutation.CREATECUSTOMER_MUTATION,
    {
      context: {
        headers: {
          Connection: "keep-alive",
        },
      },
    }
  );

  let [generateCustomerToken, { data: generateCustData }] = useMutation(
    mutations.loginMutation.LOGIN_MUTATION,
    {
      context: {
        headers: {
          Connection: "keep-alive",
          store: store,
        },
      },
    }
  );

  const [mergeCartsMutationNew] = useMutation(
    mutations.addToCartMutation.MERGE_CARTS,
    {
      context: {
        headers: {
          Authorization: islogin ? `Bearer ${islogin}` : "",
          Connection: "keep-alive",
          store: store && store !== "" ? store : storePath?.split("/")?.[1],
        },
      },
    }
  );

  const handleCreateCustomer = async (event: any) => {
    event.preventDefault();
    const data = formData;
    if (formData.password !== confPassword) {
      toast.error(`${t("auth.registration.pwd_match")}`);
    }

    if (formData.password === confPassword) {
      setLoading(true);
      try {
        await createCustomer({
          variables: data,
        });
        setRegistrationSuccess(true);
        const LoginData = { email: data.email, password: data.password };

        const response = await generateCustomerToken({
          variables: LoginData,
        });

        generateCustData = response?.data;

        const token = generateCustData?.generateCustomerToken?.token;

        // if (props?.onTokenGenerated) {
        //   props.onTokenGenerated(token);
        // }

        if (token) {
          await localStorage.setItem("loggedInCust", JSON.stringify(token));

          await localStorage.setItem("LoggedInUser", "true");

          setIslogin(token);

          await handleMergeCartsNew(token);

          custCartQueryDataRefetch();
        }

        setOpenSnack(true);
        setResError("");
        setShowErrorAlert(false);
      } catch (error: any) {
        if (error.networkError && error.networkError.result) {
          const networkErrorResponse = error.networkError.result;
          if (
            networkErrorResponse.errors &&
            networkErrorResponse.errors.length > 0
          ) {
            const errorMessages = networkErrorResponse.errors
              .map((err: any) => err.message)
              .join(", ");
            setResError(errorMessages);
          } else {
            setResError(error.networkError.message);
          }
        } else if (error.graphQLErrors && error.graphQLErrors.length > 0) {
          const errorMessages = error.graphQLErrors
            .map((err: any) => err.message)
            .join(", ");
          setResError(errorMessages);
        } else {
          setResError(t("auth.registration.user_err"));
        }
        setShowErrorAlert(true);
        setRegistrationSuccess(false);
      } finally {
        setLoading(false);
      }
    }
  };

  const [
    fetchQueryId,
    { data: custQueryDataRes, refetch: custCartQueryDataRefetch },
  ] = useLazyQuery(queries.customerQueries.GET_CUSTOMER_CART_QUERY, {
    context: {
      headers: {
        Authorization: loggedInToken
          ? `Bearer ${JSON.parse(loggedInToken)}`
          : "",
        Connection: "keep-alive",
        store: store,
      },
    },
  });

  useEffect(() => {
    if (loggedInToken) {
      fetchQueryId();
    }
  }, [loggedInToken, userLoggedIn, fetchQueryId]);

  let destinationCartId = custQueryDataRes?.customerCart?.id;

  useEffect(() => {
    if (custQueryDataRes && loggedInToken !== "") {
      set_quest_cart_id(custQueryDataRes?.customerCart?.id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [custQueryDataRes]);

  useEffect(() => {
    if (destinationCartId && quest_cart_id && islogin) {
      handleMergeCartsNew(islogin);
    }
    // eslint-disable-next-line
  }, [destinationCartId, quest_cart_id, islogin]);

  useEffect(() => {
    if (custQueryDataRes && loggedInToken) {
      set_quest_cart_id(custQueryDataRes?.customerCart?.id);
    }
    // eslint-disable-next-line
  }, [custQueryDataRes]);

  const handleMergeCartsNew = async (token: string) => {
    try {
      await mergeCartsMutationNew({
        variables: {
          cartId: quest_cart_id,
          destinationCartId: destinationCartId,
        },
        context: {
          headers: {
            Authorization: token ? `Bearer ${token}` : "",
            Connection: "keep-alive",
            store: store && store === "" ? store : storePath?.split("/")?.[1],
          },
        },
      });
      const sessionStoreData = sessionStorage.getItem("storeAndCart");
      const currentsessionStore = sessionStoreData
        ? JSON.parse(sessionStoreData)
        : [];
      const filteredArray =
        currentsessionStore &&
        currentsessionStore?.filter(
          (object: any) => object.genStore === selectedStores
        );
      sessionStorage.setItem("storeAndCart", JSON.stringify(filteredArray));
    } catch (error) {
      console.error("login page Merge Carts Error:", error);
    }
  };

  const handleClose = (
    event: React.SyntheticEvent | Event,
    reason?: string
  ) => {
    if (reason === "clickaway") {
      return;
    }

    setOpenSnack(false);
  };

  const isStrongPassword = (password: string): boolean => {
    const classes: RegExp[] = [/[a-z]/, /[A-Z]/, /\d/, /[@#$%^&+=]/];
    const classCount = classes.reduce(
      (count, regex) => count + Number(regex.test(password)),
      0
    );
    return password.length >= 8 && classCount >= 3;
  };

  const handleTogglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  const handleToggleConfPasswordVisibility = () => {
    setShowConfPassword((prev) => !prev);
  };

  const handleConfPassChange = (event: any) => {
    const value = event.target.value;
    setConfPassword(value);
  };

  return (
    <div className="login-wrapper">
      {registrationSuccess ? (
        <Snackbar
          open={openSnack}
          autoHideDuration={6000}
          onClose={handleClose}
        >
          <Alert
            onClose={handleClose}
            severity="success"
            sx={{ width: "100%" }}
          >
            {t("auth.registration.reg_success_msg")}
          </Alert>
        </Snackbar>
      ) : (
        ""
      )}
      <div className="reg-content-wrap">
        <Container component="main" maxWidth="md">
          <Box
            sx={{
              marginTop: 8,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <Grid
              container
              spacing={{ xs: 0, md: 8, lg: 8 }}
              justifyContent="center"
            >
              <Grid item lg={10} md={10} xs={12}>
                <Card
                  sx={{
                    maxWidth: "100%",
                    boxShadow: "none",
                    border: "1px solid #E0DEDE",
                    mb: 3,
                    p: 2,
                  }}
                >
                  <CardContent>
                    <Typography
                      gutterBottom
                      component="h3"
                      variant="h5"
                      sx={{ fontWeight: 700, color: "#000" }}
                    >
                      {t("auth.registration.personal_info")}
                    </Typography>
                    {showErrorAlert && (
                      <Alert severity="error">
                        {/* <AlertTitle>Error</AlertTitle> */}
                        <div>
                          <MessageWithLinks message={resError} store={store} />
                        </div>
                      </Alert>
                    )}

                    <Box
                      component="form"
                      noValidate
                      onSubmit={handleCreateCustomer}
                      sx={{ mt: 3 }}
                      autoComplete="off"
                    >
                      <Grid
                        container
                        spacing={{ xs: 0, md: 2, lg: 2 }}
                        rowSpacing={{ xs: 2 }}
                      >
                        <Grid item xs={12}>
                          <InputLabel htmlFor="input-field" sx={{ mb: 1 }}>
                            {" "}
                            {t("auth.registration.first_name")}
                            <span style={{ color: "#EA0C0C" }}>*</span>
                          </InputLabel>
                          <TextField
                            // error
                            autoComplete="given-name"
                            name="firstname"
                            required
                            fullWidth
                            id="firstname"
                            placeholder="First Name"
                            value={formData.firstname}
                            autoFocus
                            onChange={handleChange}
                          />
                        </Grid>
                        <Grid item xs={12}>
                          <InputLabel htmlFor="input-field" sx={{ mb: 1 }}>
                            {t("auth.registration.last_name")}
                            <span style={{ color: "#EA0C0C" }}>*</span>
                          </InputLabel>
                          <TextField
                            required
                            fullWidth
                            id="lastname"
                            placeholder="Last Name"
                            name="lastname"
                            autoComplete="off"
                            value={formData.lastname}
                            onChange={handleChange}
                          />
                        </Grid>
                        <Grid item xs={12}>
                          <InputLabel htmlFor="input-field" sx={{ mb: 1 }}>
                            {t("auth.registration.email_addr")}
                            <span style={{ color: "#EA0C0C" }}>*</span>
                          </InputLabel>
                          <TextField
                            autoComplete="off"
                            name="email"
                            required
                            fullWidth
                            id="email"
                            placeholder="Email Address"
                            value={formData.email}
                            onChange={handleChange}
                          />
                        </Grid>
                        <Grid item xs={12}>
                          <InputLabel htmlFor="input-field" sx={{ mb: 1 }}>
                            {t("auth.registration.password")}
                            <span style={{ color: "#EA0C0C" }}>*</span>
                          </InputLabel>
                          <TextField
                            required
                            fullWidth
                            placeholder="Password"
                            name="password"
                            // label="Password"
                            type={showPassword ? "text" : "password"}
                            id="password"
                            autoComplete="off"
                            value={formData.password}
                            onChange={handleChange}
                            InputProps={{
                              endAdornment: (
                                <IconButton
                                  onClick={handleTogglePasswordVisibility}
                                >
                                  {showPassword ? (
                                    <Visibility />
                                  ) : (
                                    <VisibilityOff />
                                  )}
                                </IconButton>
                              ),
                            }}
                          />
                          {passwordError && (
                            <Typography
                              variant="body2"
                              color="error"
                              sx={{ mt: 1, fontSize: "14px" }}
                            >
                              {passwordError}
                            </Typography>
                          )}
                        </Grid>
                        <Grid item xs={12}>
                          <div className="pwd_strength">
                            {t("auth.registration.pwd_strength")}&nbsp;:&nbsp;
                            {formData.password.length === 0 ? (
                              <span>{t("auth.registration.no_pwd")}</span>
                            ) : isStrongPassword(formData.password) ? (
                              <span style={{ color: "green" }}>
                                {t("auth.registration.strong_pwd")}
                              </span>
                            ) : (
                              <span style={{ color: "red" }}>
                                {t("auth.registration.weak_pwd")}
                              </span>
                            )}
                          </div>
                        </Grid>
                        <Grid item xs={12}>
                          <InputLabel htmlFor="input-field" sx={{ mb: 1 }}>
                            {t("auth.registration.conf_pwd")}
                            <span style={{ color: "#EA0C0C" }}>*</span>
                          </InputLabel>
                          <TextField
                            required
                            fullWidth
                            name="confpassword"
                            type={showConfPassword ? "text" : "password"}
                            placeholder="Confirm Password"
                            id="confpassword"
                            // autoComplete="new-password"
                            autoComplete="off"
                            value={confPassword}
                            onChange={handleConfPassChange}
                            InputProps={{
                              endAdornment: (
                                <IconButton
                                  onClick={handleToggleConfPasswordVisibility}
                                >
                                  {showConfPassword ? (
                                    <Visibility />
                                  ) : (
                                    <VisibilityOff />
                                  )}
                                </IconButton>
                              ),
                            }}
                          />
                        </Grid>
                        <Grid item xs={12}>
                          <Button
                            type="submit"
                            fullWidth
                            variant="contained"
                            sx={{
                              my: 2,
                              textTransform: "capitalize",
                              color: "#fff",
                              fontSize: "18px",
                              fontWeight: "500",
                              padding: "6px 34px",
                            }}
                            onClick={handleCreateCustomer}
                            disabled={loading}
                          >
                            {loading ? (
                              <CircularProgress
                                size={30}
                                sx={{ color: "#fff" }}
                              />
                            ) : previousRouteParams ? (
                              previousRouteParams.dataToPass
                            ) : (
                              t("auth.registration.create_account")
                            )}
                          </Button>
                        </Grid>
                        <Grid item xs={12}>
                          <span>
                            {t("auth.registration.account_exist")}&nbsp;
                            <Link
                              to={`/${selectedStores}/login`}
                              style={{ color: "#1082C2" }}
                            >
                              {t("auth.registration.sign_in")}
                            </Link>
                          </span>
                        </Grid>
                        <Grid item xs={12}>
                          <span>
                            {t("auth.registration.creating_account")}{" "}
                            <Link
                              to={`/${selectedStores}/cms/terms-of-use`}
                              style={{ color: "#1082C2" }}
                            >
                              {t("auth.registration.cond_of_use")}
                            </Link>{" "}
                            and{" "}
                            <Link
                              to={`/${selectedStores}/cms/privacy`}
                              style={{ color: "#1082C2" }}
                            >
                              {t("auth.registration.privacy_policy")}
                            </Link>
                            .
                          </span>
                        </Grid>
                      </Grid>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </Box>
        </Container>
      </div>
    </div>
  );
}
export default Registration;
