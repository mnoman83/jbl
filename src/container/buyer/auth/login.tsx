import { useContext, useEffect, useState } from "react";
import Grid from "@mui/material/Grid";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import FormControlLabel from "@mui/material/FormControlLabel";
import Checkbox from "@mui/material/Checkbox";
import { Container } from "@material-ui/core";
import * as mutations from "../../../operations/mutations";
import { useMutation, useQuery } from "@apollo/client";
import CardHeader from "@mui/material/CardHeader";
import { Link, useLocation } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import Alert from "@mui/material/Alert";
import { useTranslation } from "react-i18next";
import { CountryContext, mainContext } from "../MainComponent";
import * as queries from "../../../operations/queries";
import googleIcon from '../../../assets/images/google_icon.png';
import {
  useGoogleLogin,
} from "@react-oauth/google";
import { toast } from "react-toastify";
import MessageWithLinks from "../../../components/MessageWithLinks/MessageWithLinks";
import CircularProgress from '@mui/material/CircularProgress';

// function isAuthenticated() {
//   return !!localStorage.getItem("loggedInCust");
// }

function Login() {
  let loggedInToken = localStorage.getItem("loggedInCust");
  const storePath = window.location.pathname;
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [islogin, setIslogin] = useState<any>(
    loggedInToken && JSON.parse(loggedInToken)
  );
  const navigate = useNavigate();
  const location = useLocation()
  const previousPage = location?.state?.from;
  const { store } = useContext(CountryContext);
  const selectedStores =
    store && store !== "" ? store : storePath?.split("/")?.[1];
  const { t } = useTranslation();
  const [showPassword, setShowPassword] = useState(false);
  const [resError, setResError] = useState("");
  const [showErrorAlert, setShowErrorAlert] = useState(false);
  const path = window.location.pathname.split("/")[1];
  const [newToken, setnewToken] = useState<any>();
  const [newResponse, setnewResponse] = useState<any>();
  const [isLoading, setIsLoading] = useState(false);
  const [shouldNavigate, setShouldNavigate] = useState(false);
  const [loginState, setLoginState] = useState<any>(null);
  // eslint-disable-next-line
  const [isDestinationId,setIsDestinationId] = useState<any>();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const {
    quest_cart_id,
    /*  setCartCount, set_quest_cart_id */ set_quest_cart_id,
  } = useContext(mainContext);
  const handleShowPassword = () => {
    setShowPassword(!showPassword);
  };
  
  const handleChange = (event: any) => {
    const { name, value } = event.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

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

  let [generateCustomerTokenAPI] = useMutation(
    mutations.loginMutation.SIGN_UP_WITH_LOGIN,
    {
      context: {
        headers: {
          Authorization: newToken ? `Bearer ${newToken}` : `Bearer ${newToken}`,
          Connection: "keep-alive",
          store: store && store !== "" ? store : storePath?.split("/")?.[1],
        },
      },
    }
  );

  const [mergeCartsMutation,{loading:mergeCartsLoading}] = useMutation(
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

  const {
    // eslint-disable-next-line
    loading: custlload,
    data: custQueryDataRes,
    refetch: custCartQueryDataRefetch,
  } = useQuery(queries.customerQueries.GET_CUSTOMER_CART_QUERY, {
    context: {
      headers: {
        Authorization: loggedInToken
          ? `Bearer ${JSON.parse(loggedInToken)}`
          : "",
        Connection: "keep-alive",
        store: store && store !== "" ? store : storePath?.split("/")?.[1],
      },
    },
  });

  useEffect(() => {
    if (custQueryDataRes && loggedInToken) {
      set_quest_cart_id(custQueryDataRes.customerCart.id);
    }
    // eslint-disable-next-line
  }, [custQueryDataRes]);

  useEffect(() => {
    if (quest_cart_id && custQueryDataRes?.customerCart?.id && islogin) {
      handleMergeCarts();
    }
    // eslint-disable-next-line
  }, [quest_cart_id, custQueryDataRes, islogin]);
  let destinationCartId = custQueryDataRes?.customerCart?.id;
  const handleMergeCarts = async () => {
    try {
      await mergeCartsMutation({
        variables: {
          cartId: quest_cart_id,
          destinationCartId:destinationCartId,
        },
        context: {
          headers: {
            Authorization: islogin ? `Bearer ${islogin}` : "",
            Connection: "keep-alive",
            store: store && store !== "" ? store : storePath?.split("/")?.[1],
          },
        },
      });
      const sessionStoreData = sessionStorage.getItem("storeAndCart");
      const currentsessionStore = sessionStoreData
        ? JSON.parse(sessionStoreData)
        : [];
      const filteredArray =
        currentsessionStore &&
        currentsessionStore?.filter((object: any) => {
          return object.genStore === selectedStores;
        });
      sessionStorage.setItem("storeAndCart", JSON.stringify(filteredArray));
    } catch (error) {
      console.error("login page Merge Carts Error:", error);
    }
  };

  useEffect(() => {
    if (shouldNavigate && !custlload && !mergeCartsLoading && loginState) {
      navigate(previousPage ? previousPage : `/${store}`, { 
        state: loginState,
        replace: true 
      });
      setShouldNavigate(false);
    }
    //eslint-disable-next-line
  }, [shouldNavigate, custlload, mergeCartsLoading, loginState]);

  const handleGenerateToken = async (event: any) => {
    event.preventDefault();
    const data = formData;
    setIsLoading(true);

    try {
      const response = await generateCustomerToken({
        variables: data,
      });

      generateCustData = response?.data;

      setResError("");
      setShowErrorAlert(false);

      const token = generateCustData?.generateCustomerToken?.token;

      if (token) {
        await localStorage.setItem("loggedInCust", JSON.stringify(token));
        await localStorage.setItem("LoggedInUser", "true");
        setIslogin(token);

        await handleMergeCarts();
        await custCartQueryDataRefetch();

        setLoginState({
          isLogin: true,
          token: token,
        });
        setShouldNavigate(true);
      }
    } catch (error: any) {
      setIsLoading(false);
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
    }
  };

  const login = useGoogleLogin({
    onSuccess: async (response) => {
      try {
        handleSuccess(response);
      } catch (error) {
        console.error("Google login failed:", error);
        toast.error("Google login failed.");
      }
    },
    onError: (error) => console.log("Login Failed:", error),
  });

  const handleSuccess = async (response: any) => {
    setnewResponse(response);
    try {
      const res = await fetch(
        "https://www.googleapis.com/oauth2/v1/userinfo?alt=json",
        {
          headers: {
            Authorization: `Bearer ${response.access_token}`,
          },
        }
      );
      const dataIs = await res.json();
      const data = {
        email: dataIs?.email,
        firstname: dataIs?.given_name,
        lastname: dataIs?.family_name,
        apitoken: response?.access_token,
      };

      if (newToken !== "undefined") {
        setnewToken(response?.access_token);
        const responseIs = await generateCustomerTokenAPI({
          variables: data,
        });
        const generateCustData = responseIs?.data;
        setResError("");
        setShowErrorAlert(false);

        const isLogin = {
          isLogin: true,
          token: generateCustData?.generateCustomerToken?.token,
        };

        const token = generateCustData?.generateCustomerTokenAPI?.token;

        navigate(`/${store}`, { state: isLogin });

        if (token) {
          await localStorage.setItem("loggedInCust", JSON.stringify(token));

          await localStorage.setItem("LoggedInUser", "true");

          setIslogin(token);

          await handleMergeCarts();

          await custCartQueryDataRefetch();
        }
      }
    } catch (err: any) {
      console.error(err?.message);
      console.error("Failed to fetch user info:", err);
    }
  };

  useEffect(() => {
    handleSuccess(newResponse);
    // handleMergeCarts(islogin);
    // eslint-disable-next-line
  }, [newToken]);

  useEffect(() => {
    if (loggedInToken && !custlload && !mergeCartsLoading) {
      navigate(`/${path}`, { replace: true });
    }
    //eslint-disable-next-line
  }, [loggedInToken, custlload, mergeCartsLoading]);

  return (
    <div className="login-wrapper directionrtl">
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
                  <CardHeader
                    sx={{
                      backgroundColor: "#eee",
                      padding: "12px",
                      "& .MuiTypography-root": {
                        fontSize: "24px",
                        fontWeight: "700",
                        color: "#000",
                      },
                    }}
                    title={t("auth.login.login_text")}
                  />
                  <CardContent>
                    {showErrorAlert && (
                      <Alert severity="error" sx={{mb:1}}>
                        {/* <AlertTitle>Error</AlertTitle> */}
                         <MessageWithLinks message={resError} store={store} />
                      </Alert>
                    )}
                    <Box
                      component="form"
                      noValidate
                      onSubmit={handleGenerateToken}
                      autoComplete="off"
                    >
                      <Grid container spacing={2}>
                        <Grid item xs={12} className="input-field-wrap">
                          <TextField
                            placeholder={t("auth.login.email")}
                            required
                            fullWidth
                            id="email"
                            name="email"
                            value={formData.email}
                            autoComplete="off"
                            onChange={handleChange}
                          />
                        </Grid>
                        <Grid item xs={12} className="input-field-wrap">
                          <TextField
                            placeholder={t("auth.login.pwd")}
                            required
                            fullWidth
                            id="password"
                            name="password"
                            type={showPassword ? "text" : "password"}
                            value={formData.password}
                            autoComplete="off"
                            onChange={handleChange}
                          />
                          <FormControlLabel
                            control={
                              <Checkbox
                                checked={showPassword}
                                onChange={handleShowPassword}
                                name="showPassword"
                              />
                            }
                            label="Show Password"
                          />
                        </Grid>
                        <Grid item xs={12}>
                          <Button
                            fullWidth
                            onClick={handleGenerateToken}
                            variant="contained"
                            disableElevation
                            disabled={isLoading}
                            sx={{
                              my: 2,
                              textTransform: "capitalize",
                              color: "#fff",
                              fontSize: "18px",
                              fontWeight: "500",
                              padding: "6px 34px",
                              position: "relative",
                            }}
                          >
                            {isLoading ? (
                              <>
                                <CircularProgress
                                  size={24}
                                  sx={{
                                    color: "#fff",
                                    position: "absolute",
                                    top: "50%",
                                    left: "50%",
                                    marginTop: "-12px",
                                    marginLeft: "-12px",
                                  }}
                                />
                                <span style={{ visibility: "hidden" }}>
                                  {t("auth.login.login")}
                                </span>
                              </>
                            ) : (
                              t("auth.login.login")
                            )}
                          </Button>
                        </Grid>
                        <Grid item xs={12} sx={{ textAlign: "center", m: -2 }}>
                          <p>OR</p>
                        </Grid>
                        <Grid item xs={12} lg={12} md={12} sm={12}>
                          <div className="google-login-container">
                            <div className="social-button-group">
                              <Button
                              className="social_button"
                                sx={{ width: "100%" }}
                                onClick={() => login()}
                              >
                                {" "}
                                <span className="g_icon">
                                <img src={googleIcon} alt="gIcon" />
                                </span>
                                <span>{t("auth.checkout.sign_in_with_google")}</span> 
                              </Button>
                            </div>
                          </div>
                        </Grid>
                        {/* <Grid item xs={12}></Grid> */}
                        <Grid
                          item
                          xs={12}
                          sx={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                          }}
                        >
                          <Link
                            className="form-sub-text"
                            to={`/${store}/forgotpassword`}
                            style={{ color: "#1082C2" }}
                          >
                            {t("auth.login.forgot_password")}
                          </Link>
                        </Grid>
                        <Grid item xs={12}>
                          <span className="form-sub-text">
                            {t("auth.login.dont_have_acc")}{" "}
                            <Link
                              to={`/${store}/registration`}
                              style={{ color: "#1082C2" }}
                            >
                              {t("auth.login.create_new_acc")}
                            </Link>
                          </span>
                        </Grid>
                        <Grid item xs={12}>
                          <Grid item xs={12}>
                            <span className="form-sub-text">
                              {t("auth.login.continue_text")}{" "}
                              {/* <Link to="/" style={{ color: "#1082C2" }}> */}
                              {t("auth.login.cond_of_use")}
                              {/* </Link> */}
                              {t("auth.login.privacy_notice")}
                            </span>
                          </Grid>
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
export default Login;