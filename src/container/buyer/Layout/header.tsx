import React, { useState, useContext, useMemo, useRef, useCallback } from "react";
import { useTranslation } from "react-i18next";
import { styled, alpha } from "@mui/material/styles";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import InputBase from "@mui/material/InputBase";
import MenuItem from "@mui/material/MenuItem";
import Menu from "@mui/material/Menu";
import SearchIcon from "@mui/icons-material/Search";
import PersonOutlineOutlinedIcon from "@mui/icons-material/PersonOutlineOutlined";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import Button from "@mui/material/Button";
import Select from "@mui/material/Select";
import { useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useLazyQuery, useQuery } from "@apollo/client";
import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import MenuIcon from "@mui/icons-material/Menu";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import Drawer from "@mui/material/Drawer";
import Collapse from "@mui/material/Collapse";
import ExpandLess from "@mui/icons-material/ExpandLess";
import ExpandMore from "@mui/icons-material/ExpandMore";
import GridUn from "@mui/material/Unstable_Grid2";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import { useDebounce } from "use-debounce";
import "./header.scss";
import * as queries from "../../../operations/queries";
import SubMenu from "./subMenu";
import Badge from "@mui/material/Badge";
import AddCart from "./addcart";
import { useMediaQuery } from "@mui/material";
import theme from "../../../theme";
import { CountryContext, mainContext } from "../MainComponent";
import CloseIcon from "@mui/icons-material/Close";
import BottomNavbar from "../Layout/BottomNavbar";
import axios from "axios";
import MainLogo  from "../../../assets/images/Logo.gif"
import MainArabicLogo  from "../../../assets/images/ArabicLogo.gif"

const Search = styled("div")(({ theme }) => ({
  position: "relative",
  borderRadius: theme.shape.borderRadius,
  backgroundColor: alpha(theme.palette.common.white, 1.0),
  "&:hover": {
    backgroundColor: alpha(theme.palette.common.white, 0.9),
  },
  marginRight: theme.spacing(2),
  marginLeft: 0,
  width: "100%",
  [theme.breakpoints.up("lg")]: {
    marginLeft: theme.spacing(9),
    width: "auto",
  },

  [theme.breakpoints.down("lg")]: {
    marginLeft: theme.spacing(0),
    marginRight: theme.spacing(0),
    width: "auto",
  },
}));

const SearchIconWrapper = styled("div")(({ theme }) => ({
  padding: theme.spacing(0, 2),
  height: "100%",
  position: "absolute",
  pointerEvents: "none",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: alpha(theme.palette.common.black, 1.0),
}));
const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: "inherit",
  "& .MuiInputBase-input": {
    padding: theme.spacing(1, 1, 1, 0),
    // vertical padding + font size from searchIcon
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    transition: theme.transitions.create("width"),
    width: "100%",
    color: alpha(theme.palette.common.black, 1.0),

    [theme.breakpoints.up("xl")]: {
      width: "70ch !important",
    },
    [theme.breakpoints.down("xl")]: {
      width: "80ch",
    },
    [theme.breakpoints.down("lg")]: {
      width: "36ch",
    },
    [theme.breakpoints.down("md")]: {
      width: "100%",
    },
  },
  "&.MuiInputBase-root": {
    [theme.breakpoints.down("md")]: {
      width: "100%",
    },
  },
}));

// const drawerWidth = "fit-content";
const settings = [
  { name: "Dashboard", path: "/buyerdashboard" },
  { name: "Logout", path: "" },
];

function Header(props: any) {
  const navigate = useNavigate();
  const location = useLocation();
  const { country, setCountry, store, setStore } =
    useContext(CountryContext);
  const {
    cartData,
    cartCount,
    quest_cart_id,
    setCartCount,
    set_quest_cart_id,
    cartAdded
  } = useContext(mainContext);
  const { t, i18n } = useTranslation();
  const token = localStorage.getItem("loggedInCust");
  const userLoggedIn = localStorage.getItem("LoggedInUser");
  let loggedInToken = token;
  const [anchorElUser, setAnchorElUser] = useState<null | HTMLElement>(null);

  const handleOpenUserMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorElUser(event.currentTarget);
  };
  const handleCloseUserMenu = (btn: any) => {
    if (btn === "Logout") {
      localStorage.removeItem("loggedInCust");
      localStorage.removeItem("LoggedInUser");
      localStorage.removeItem("quest_cart_id");
      sessionStorage.removeItem("storeAndCart");
      sessionStorage.removeItem("loggedInCust");
      sessionStorage.removeItem("wishlistId");
      set_quest_cart_id("");
      loggedInToken = "";
      setCartCount(0);
      // refetchCartData();
      
    }
    setAnchorElUser(null);
  };
  const menuId = "primary-search-account-menu";

  const renderMenu = (
    <Menu
      style={{ marginTop: "32px", marginLeft: "45px" }}
      sx={{ mt: "45px" }}
      id="menu-appbar"
      anchorEl={anchorElUser}
      anchorOrigin={{
        vertical: "top",
        horizontal: "right",
      }}
      keepMounted
      transformOrigin={{
        vertical: "top",
        horizontal: "right",
      }}
      open={Boolean(anchorElUser)}
      onClose={handleCloseUserMenu}
    >
      {settings?.map((setting) => (
        <Link
          to={`${store}${setting.path}`}
          style={{ textDecoration: "none", color: "#000" }}
        >
          <MenuItem
            key={setting.name}
            onClick={() => handleCloseUserMenu(setting.name)}
          >
            <Typography textAlign="center">{setting.name}</Typography>
          </MenuItem>
        </Link>
      ))}
    </Menu>
  );

  const isSmallScreen = useMediaQuery(theme.breakpoints.down("md"));
  const [anchor, setAnchor] = useState<HTMLButtonElement | null>(null);
  const [openPopup, setOpenPopup] = useState(false);
  const { windows } = props;
  const [mobileOpen, setMobileOpen] = useState(false);
  const [open, setOpen] = useState(true);
  const [collapseIndex, setCollapseIndex] = useState();
  const container =
    windows !== undefined ? () => windows().document.body : undefined;
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [language, setLanguage] = useState("ae_ar");
  const [selectLang, setSelectLanguage] = useState("ae_ar");
  const [selectedStore, setSelectedStore] = useState("ae_ar");
  const [searchText, setSearchText] = useState("");
  const [debouncedSearchText] = useDebounce(searchText, 1000);
  const [showSearch, setShowSearch] = useState(false);
  const [clickOutside, setClickOutside] = useState(false);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [cartClickOutside, setCartClickOutside] = useState(false);
  const [headerDataIs, setHeaderDataIs] = useState<any>(null);
  const storePath = window.location.pathname;
  const isMobileScreen = useMediaQuery(theme.breakpoints.down("sm"));
  const sessionStoreData = sessionStorage.getItem("storeAndCart");
  const currentsessionStore = sessionStoreData
    ? JSON.parse(sessionStoreData)
    : [];

  const selectedStores = storePath?.split("/")?.[1];

  const searchRef = useRef<any>(null);
  const addToCartRef = useRef<any>(null);

  useEffect(() => {
    function handler(event: any) {
      if (!searchRef.current?.contains(event.target)) {
        setClickOutside(true);
      }
    }
    window.addEventListener("click", handler);
    return () => window.removeEventListener("click", handler);
  }, []);

  const handleClosePopup = () => {
    setOpenPopup(false);
  };

  useMemo(() => {
    if (cartCount) {
      if (!isMobileScreen) {
        setOpenPopup(true);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cartData]);

  useEffect(() => {
    if (cartCount) {
      if (!isMobileScreen) {
        setOpenPopup(true);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cartData]);
  const handleDrawerToggle = () => {
    setMobileOpen((prevState) => !prevState);
  };
  const handleClick = (index: any) => {
    setOpen(!open);
    setCollapseIndex(index);
  };

  const fetchHeaderData = useCallback(async () => {
    const url = `https://access.jebelz.com/media/contents/header-${store}.json`;
    try {
      const response = await axios.get(url,
        {
          headers: {
            'Cache-Control': 'max-age=1800',
          },
        }
      );
      setHeaderDataIs(response?.data); 
    } catch (err) {
      console.log("error", err);
    }
    //eslint-disable-next-line
  }, [store]);

  useEffect(() => {
    if(store){
      fetchHeaderData();
    }
  }, [fetchHeaderData,store]);

  // const logoData = headerDataIs?.logo?.data?.storeConfig || "";
  const menuData: any[] = headerDataIs?.menu?.data?.categories?.items || []
  const storeData = headerDataIs?.stores?.data?.getStores || [];

  const { data: searchRes } = useQuery(queries.headerQueries.SEARCH_QUERY, {
    variables: { searchText: debouncedSearchText, currentPage: 1 },
    context: {
      headers: {
        Connection: "keep-alive",
        store: store && store !== "" ? store : storePath?.split("/")?.[1],
      },
    },
    skip: debouncedSearchText === "",
  });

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
        store: store && store !== "" ? store : storePath?.split("/")?.[1],
      },
    },
  });

  useEffect(() => { 
    if (loggedInToken) {
      fetchQueryId();
    } 
  }, [loggedInToken, userLoggedIn,fetchQueryId]);

  useEffect(() => {
    if (
      loggedInToken !== null &&
      loggedInToken !== undefined &&
      loggedInToken !== ""
    ) {
      set_quest_cart_id(custQueryDataRes?.customerCart?.id);
    } else if (loggedInToken === "" || currentsessionStore.length > 0) {
      const filteredArray =
        currentsessionStore &&
        currentsessionStore?.filter(
          (object: any) => object.genStore === selectedStores
        );
      if (filteredArray[0]) {
        set_quest_cart_id(filteredArray[0].sessionGenCartId);
      }
    }
    // eslint-disable-next-line
  }, [loggedInToken, custQueryDataRes]);

  const [fetchCartDetails, { data: cartDetailsRes,refetch:refetchCartData }] = useLazyQuery(
    queries.cartQueries.GET_CART_DETAILS,
    {
      context: {
        headers: {
          Authorization: loggedInToken
            ? `Bearer ${JSON.parse(loggedInToken)}`
            : "",
          Connection: "keep-alive",
          store: store && store !== "" ? store : storePath?.split("/")?.[1],
        },
      },
    }
  );
  
  useEffect(() => { 
    if (quest_cart_id && quest_cart_id !== "") {
      fetchCartDetails({
        variables: { cart_id: quest_cart_id },
      });
    } 
  }, [quest_cart_id, fetchCartDetails,cartCount]);

  useEffect(() => {
    if (!loggedInToken && userLoggedIn !== null) {
    custCartQueryDataRefetch()
      .then((result: any) => {
        if (result?.data?.customerCart?.id) {
          refetchCartData();
        }
      })
      .catch((error) => {
        console.error("login page Refetch error", error);
      });
    }
    // eslint-disable-next-line
  }, [loggedInToken, cartDetailsRes, cartCount,cartAdded,userLoggedIn]);

  useEffect(() => {
    if (
      cartDetailsRes &&
      cartDetailsRes?.cart &&
      cartDetailsRes?.cart?.items?.length
    ) {
      setCartCount(cartDetailsRes?.cart?.items?.length);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cartDetailsRes,cartAdded]);

  const handleDefLangChange = () => {
    setSelectedStore(selectedStore);
    if (store === "en" || store.split("_")[1] === "en") {
      let beforeVal: any;
      if (store.indexOf("_") !== -1) {
        beforeVal = store.split("_")[0] + "_ar";
      } else {
        beforeVal = "ar";
      }
      setSelectLanguage(beforeVal);
      // setCountry(beforeVal)
      setStore(beforeVal);
      const path = location.pathname.split("/");
      const route = location.pathname.replace(path[1], beforeVal);
      navigate(`${route}`)
    //   const updatedPath = path.join("/"); // Reconstruct the path
    // navigate(updatedPath);;
      setLanguage("ar");
      i18n.changeLanguage("ar");
      document.documentElement.setAttribute("lang", "ar");
      document.body.classList.add("ar");
      document.body.classList.remove("en");
    } else {
      let beforeVal: any;
      if (store.indexOf("_") !== -1) {
        beforeVal = store.split("_")[0] + "_en";
      } else {
        beforeVal = "en";
      }
      setSelectLanguage(beforeVal);
      // setCountry(beforeVal);
      setStore(beforeVal);
      const path = location.pathname.split("/");
      const route = location.pathname.replace(path[1], beforeVal);
      navigate(`${route}`);
      setLanguage("ar");
      i18n.changeLanguage("en");
      document.documentElement.setAttribute("lang", "en");
      document.body.classList.add("en");
      document.body.classList.remove("ar");
    }
  };

  const searchTerms = searchRes?.searchTerms;
  let searchData = searchRes?.products;

  useEffect(() => {
    if (searchData?.items?.length > 0) {
      setShowSearch(true);
      setClickOutside(false);
    }
  }, [searchData]);

 
  const {
    // eslint-disable-next-line no-useless-rename
    error: error,
    data: custDetailsDataRes,
  } = useQuery(queries.customerQueries.GET_CUSTOMER_INFO, {
    skip: !loggedInToken,
    context: {
      headers: {
        Authorization: loggedInToken
          ? `Bearer ${JSON.parse(loggedInToken)}`
          : location?.state
          ? location?.state?.token
          : "",
        Connection: "keep-alive",
        store: store && store !== "" ? store : storePath?.split("/")?.[1],
      },
    },
  });

  if (
    !location?.state?.isLogin &&
    loggedInToken &&
    error &&
    error?.message === "The current customer isn't authorized."
  ) {
    localStorage.removeItem("loggedInCust");
    localStorage.removeItem("quest_cart_id");
    localStorage.removeItem("LoggedInUser");
    set_quest_cart_id("");
  }
  const firstName = custDetailsDataRes?.customer?.firstname;
  const lastName = custDetailsDataRes?.customer?.lastname;

  const firstCharacterOfFirstName = firstName ? firstName[0] : "";
  const firstCharacterOfLastName = lastName ? lastName[0] : "";

  const loggedInString = `${firstCharacterOfFirstName}${firstCharacterOfLastName}`;

  useMemo(() => {
    if (country !== selectLang) {
      setSelectedStore(country);
      setSelectLanguage(props.isFCountry);
      setCountry(props.isFCountry);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props.isFCountry, storeData]);

  // const logoUrl =
  //   logoData?.secure_base_media_url + "logo/" + logoData?.header_logo_src;

  const handleChangeInput = () => {
    setSearchText("");
    const searchStr = searchText.split(" ")?.join("+");
    navigate(`/${store}/search/${searchStr}.html`);
  };

  useEffect(() => {
    if (window.location.pathname === `/${store}/ordersuccess`) {
      setCartCount(0);
    }
    // eslint-disable-next-line
  }, [cartCount]);

  const drawer = (
    <Box
      sx={{ textAlign: "center", backgroundColor: "#050505", color: "#ffffff" }}
    >
      {menuData ? (
        <List>
          {menuData?.map((item: any, index: any) => {
            return (
              <div key={index} style={{ borderBottom: "1px solid #454545" }}>
                <ListItem key={item.url_key} disablePadding>
                  <ListItemButton
                    sx={{
                      textAlign:
                        store === "ae_ar" || store === "ar" || store === "sa_ar"
                          ? "right"
                          : "left",
                    }}
                    
                  >
                    <ListItemText primary={item.name} onClick = { () =>{
                      navigate(`/${store}/category/${item?.url_key}.html`)
                      handleDrawerToggle()
                    }}/>
                    {item?.children?.length > 0 ? (
                      open && collapseIndex === index ? (
                        <ExpandLess onClick={() => handleClick(index)}/>
                      ) : (
                        <ExpandMore onClick={() => handleClick(index)}/>
                      )
                    ) : (
                      ""
                    )}
                  </ListItemButton>
                </ListItem>

                {collapseIndex === index &&
                  item?.children?.map((option: any, index: any) => {
                    return (
                      <Collapse in={open} timeout="auto" unmountOnExit={true}>
                        <List component="div" disablePadding key={item?.id}>
                          <Link
                            to={`/${store}/category/${option?.url_path}.html`}
                            onClick={handleDrawerToggle}
                          >
                            <ListItemButton
                              sx={{
                                pl:
                                  store === "ae_ar" ||
                                  store === "ar" ||
                                  store === "sa_ar"
                                    ? 0
                                    : 4,
                                mr:
                                  store === "ae_ar" ||
                                  store === "ar" ||
                                  store === "sa_ar"
                                    ? 2
                                    : 0,
                                textAlign:
                                  store === "ae_ar" ||
                                  store === "ar" ||
                                  store === "sa_ar"
                                    ? "right"
                                    : "left",
                              }}
                            >
                              <ListItemText primary={option.name} />
                            </ListItemButton>
                          </Link>
                        </List>
                      </Collapse>
                    );
                  })}
              </div>
            );
          })}
        </List>
      ) : (
        ""
      )}
    </Box>
  );
  const handleKeyPress = (e: any) => {
    if (e.key === "Enter") {
      e.preventDefault();
      setSearchText("");
      const searchStr = e.target.value?.split(" ")?.join("+");
      navigate(`/${store}/search/${searchStr}.html`);
    }
  };

  // const [placeholder, setPlaceholder] = useState("products...");
  // const [currentCharIndex, setCurrentCharIndex] = useState(0);
  // const [isDeleting, setIsDeleting] = useState(false);
  // const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0);

  // const phrases = ["products...", "categories...", "best deals...","brands..." , "something special?"];
  // const typingSpeed = 100; 
  // const deletingSpeed = 50; 
  // const pauseTime = 1500;

  // useEffect(() => {
  //   const handleTyping = () => {
  //     const currentPhrase = phrases[currentPhraseIndex];

  //     if (!isDeleting && currentCharIndex < currentPhrase.length) {
  //       setPlaceholder((prev) => currentPhrase.substring(0, currentCharIndex + 1));
  //       setCurrentCharIndex((prev) => prev + 1);
  //     } else if (isDeleting && currentCharIndex > 0) {
  //       setPlaceholder((prev) => currentPhrase.substring(0, currentCharIndex - 1));
  //       setCurrentCharIndex((prev) => prev - 1);
  //     } else if (!isDeleting && currentCharIndex === currentPhrase.length) {
  //       setTimeout(() => setIsDeleting(true), pauseTime);
  //     } else if (isDeleting && currentCharIndex === 0) {
  //       setIsDeleting(false);
  //       setCurrentPhraseIndex((prev) => (prev + 1) % phrases.length);
  //     }
  //   };

  //   const typingTimeout = setTimeout(
  //     handleTyping,
  //     isDeleting ? deletingSpeed : typingSpeed
  //   );

  //   return () => clearTimeout(typingTimeout);
  //   //eslint-disable-next-line
  // }, [currentCharIndex, isDeleting, currentPhraseIndex]);


  return (
    <>
      {( headerDataIs !== undefined || headerDataIs !== null ) && (
        <div className="page-header">
          <div className="header-content">
            <Box sx={{ flexGrow: 1, mb: { xs: "5px", md: "0px" } }}>
              <AppBar position="static">
                <Toolbar sx={{ display: { md: "flex", xs: "block" } }}>
                  <Box
                    sx={{
                      display: "flex",
                      marginBottom: { md: 0, xs: 2 },
                      width: "100%",
                    }}
                  >
                    <IconButton
                      className="toggle-nav-btn"
                      color="inherit"
                      aria-label="open drawer"
                      edge="start"
                      onClick={handleDrawerToggle}
                      sx={{ mr: 1, display: { md: "none" }, color: "#fff" }}
                    >
                      {!mobileOpen ? <MenuIcon /> : <CloseIcon />}
                    </IconButton>
                    <div className="logo-nav">
                      <div className="logo-container">
                        <Link
                          className="brand-link"
                          to={`/${store}`}
                          style={{ height: "100%", display: "flex" }}
                        >
                          <img
                            // src={logoUrl ? logoUrl : "https://access.jebelz.com/media/logo/stores/10/Logo.gif" }
                            src={store === "ae_ar" || store === "ar" || store === "sa_ar" ? MainArabicLogo : MainLogo}
                            alt="Jebelz"
                            className="logo"
                            loading="lazy"
                            height="100%"
                          />
                          {/* <img src={logoData?.header_logo_src} alt="React Logo" className="logo" /> */}
                        </Link>
                      </div>
                    </div>
                    <div ref={searchRef}>
                      <Search
                        className="search-nav"
                        sx={{
                          display: { xs: "none", md: "block" },
                          marginLeft: "10px",
                        }}
                      >
                        <IconButton
                          className="right-search-icon-btn"
                          edge="end"
                          style={{
                            borderRadius: "0 4px 4px 0",
                            backgroundColor: "#00BFFF",
                            padding: "7.8px",
                            margin: "0",
                            boxSizing: "border-box",
                            float: "right",
                          }}
                          onClick={handleChangeInput}
                        >
                          <SearchIcon
                            className={`search-icon-btn ${
                              store === "ae_ar" ||
                              store === "sa_ar" ||
                              store === "ar"
                                ? "posiction rtl"
                                : ""
                            }`}
                            style={{ color: "black" }}
                          />
                        </IconButton>

                        <StyledInputBase
                         placeholder={t("main.search-placeholder")}
                          inputProps={{ "aria-label": "search" }}
                          value={searchText}
                          onKeyUp={handleKeyPress}
                          onChange={(e) => setSearchText(e.target.value)}
                          autoComplete="true"
                        />
                        {showSearch &&
                        searchData?.items?.length > 0 &&
                        !clickOutside ? (
                          <div className="search-result">
                            <div className="search-term-box">
                              <p className="sb-title">
                                {t("header.search-term")}
                              </p>
                              {searchTerms ? (
                                <GridUn
                                  container
                                  columns={{ xs: 4, sm: 8, md: 12 }}
                                >
                                  {Array.from(Array(searchTerms?.length))?.map(
                                    (_, index) => (
                                      <GridUn xs={2} sm={4} md={4} key={index}>
                                        {/* <Link to={`/details/${productdata.sku}`}> */}
                                        {/* <Link to={`/details`}> */}
                                        <Box
                                          sx={{
                                            display: "flex",
                                            justifyContent: "space-between",
                                            padding: "5px",
                                            border: "1px solid #DDDADA",
                                          }}
                                        >
                                          <p
                                            style={{
                                              marginTop: 2,
                                              marginBottom: 2,
                                            }}
                                          >
                                            {searchTerms[index]?.title}
                                          </p>
                                          <p
                                            style={{
                                              marginTop: 2,
                                              marginBottom: 2,
                                            }}
                                          >
                                            {searchTerms[index]?.num_results}
                                          </p>
                                        </Box>
                                        {/* </Link> */}
                                      </GridUn>
                                    )
                                  )}
                                </GridUn>
                              ) : (
                                ""
                              )}
                            </div>
                            <div className="search-prod-box">
                              <p className="sb-title">Products</p>
                              <GridUn
                                container
                                spacing={{ xs: 1 }}
                                columns={{ xs: 4, sm: 8, md: 12 }}
                              >
                                {Array.from(
                                  Array(searchData?.items?.length)
                                )?.map((_, index) => (
                                  <GridUn xs={12} key={index}>
                                    <div onClick={() => setShowSearch(false)}>
                                      <Link
                                        to={`/${store}/${searchData?.items[index].url_key}.html`}
                                      >
                                        <Card
                                          sx={{
                                            display: "flex",
                                            boxShadow: "none",
                                            border: "1px solid #DDDADA",
                                          }}
                                        >
                                          <div
                                            style={{
                                              height: "80px",
                                              width: "80px",
                                            }}
                                          >
                                            <CardMedia
                                              component="img"
                                              sx={{
                                                width: "100%",
                                                border: "1px solid #e5e5e5",
                                                height: "100%",
                                                objectFit: "cover",
                                              }}
                                              image={
                                                isSmallScreen
                                                  ? searchData?.items[index]
                                                      ?.small_image?.url
                                                  : searchData?.items[index]
                                                      .image?.url
                                              }
                                              alt="Live from space album cover"
                                              loading="lazy"
                                            />
                                          </div>
                                          <Box
                                            sx={{
                                              display: "flex",
                                              flexDirection: "column",
                                            }}
                                          >
                                            <CardContent
                                              sx={{
                                                flex: "1 0 auto",
                                                padding: "3px 8px",
                                                paddingBottom: "0px !important",
                                              }}
                                            >
                                              <Typography
                                                component="div"
                                                variant="subtitle1"
                                              >
                                                {searchData.items[index].name}
                                              </Typography>
                                              <Typography
                                                variant="subtitle2"
                                                color="text.secondary"
                                                component="h6"
                                              >
                                                {
                                                  searchData.items[index]
                                                    .price_range.minimum_price
                                                    .final_price.currency
                                                }{" "}
                                                &nbsp;
                                                {
                                                  searchData.items[index]
                                                    .price_range.minimum_price
                                                    .final_price.value
                                                }
                                              </Typography>
                                              <Typography
                                                variant="subtitle2"
                                                color="text.secondary"
                                                component="h6"
                                              >
                                                {country === "IN"
                                                  ? t("main.inclusive_of_gst")
                                                  : t("main.inclusive_of_vat")}
                                              </Typography>
                                            </CardContent>
                                          </Box>
                                        </Card>
                                      </Link>
                                    </div>
                                  </GridUn>
                                ))}
                              </GridUn>
                            </div>
                          </div>
                        ) : (
                          ""
                        )}
                      </Search>
                    </div>

                    <Box sx={{ flexGrow: 1 }} />
                    <Box
                      sx={{ display: { xs: "flex" }, color: "#fff" }}
                      className="right-icon-box"
                    >
                      <Stack
                        direction="row"
                        divider={
                          <Divider
                            orientation="vertical"
                            flexItem
                            sx={{ display: { xs: "none", sm: "block" } }}
                          />
                        }
                        spacing={{ sm: 2, xs: 1 }}
                        sx={{ height: "20px", alignSelf: "center" }}
                      >
                        <div className="language-box icon-btn-wrap">
                          {selectLang !== "in" ? (
                            <Button
                              sx={{
                                paddingTop: "0px",
                                paddingBottom: "0px",
                                textTransform: "unset",
                              }}
                              size="medium"
                              onClick={(ev) => handleDefLangChange()}
                            >
                              {t("main.language")}
                            </Button>
                          ) : (
                            ""
                          )}
                          <div
                            className="flag-wrap"
                            style={{ display: "flex" }}
                          >
                            {storeData ? (
                              <Select
                                value={selectedStore}
                                disabled
                                className="lang-control"
                                inputProps={{
                                  "aria-label": "Language selection label",
                                }}
                              >
                                {storeData?.map((locale: any,index:any) => (
                                  <MenuItem
                                    key={locale?.store_code}
                                    value={locale?.store_code}
                                    className="lang-items"
                                  >
                                    <div className="store-selection-drop" key={index}>
                                      <div className="flag-img">
                                        <img
                                          src={locale?.flag ? locale?.flag : ""}
                                          alt="flag"
                                          className="img-cover"
                                          loading="lazy"
                                        />
                                      </div>
                                    </div>
                                  </MenuItem>
                                ))}
                              </Select>
                            ) : (
                              ""
                            )}
                          </div>
                        </div>
                        <div className="icon-btn-wrap">
                          {loggedInToken !== "" && loggedInToken !== null ? (
                            <IconButton
                              size="medium"
                              aria-label="account of current user"
                              aria-controls={menuId}
                              aria-haspopup="true"
                              onClick={handleOpenUserMenu}
                              color="inherit"
                              sx={{ p: 0 }}
                            >
                              <Box
                                sx={{
                                  display: {
                                    md: "flex",
                                    height: "32px",
                                    width: "32px",
                                    backgroundColor: "#fff",
                                    borderRadius: "100%",
                                    padding: "14px",
                                    justifyContent: "center",
                                    alignItems: "center",
                                  },
                                }}
                              >
                                <span
                                  style={{
                                    fontSize: "12px",
                                    fontWeight: "600",
                                    color: "#0e5284",
                                  }}
                                >
                                  {loggedInString}
                                </span>
                              </Box>
                              {/* <PersonOutlineOutlinedIcon /> */}
                            </IconButton>
                          ) : (
                            <>
                              <Link to={`/${store}/login`}>
                                <Box
                                  sx={{
                                    display: { xs: "none", md: "flex" },
                                    fontSize: "15px",
                                    marginRight: "5px",
                                  }}
                                >
                                  {t("main.login")}
                                </Box>
                                <PersonOutlineOutlinedIcon />
                              </Link>
                            </>
                          )}

                          {renderMenu}
                        </div>
                        <div className="icon-btn-wrap">
                          <IconButton
                            size="medium"
                            ref={setAnchor}
                            onClick={() => setOpenPopup((val) => !val)}
                            // onClick={handleAddToCart}
                            aria-label="shopping cart"
                            color="inherit"
                            type="button"
                            sx={{ p: 0 }}
                          >
                            <Box
                              sx={{
                                display: {
                                  xs: "none",
                                  md: "flex",
                                  fontSize: "16px",
                                  marginRight: "6px",
                                },
                                fontSize: "15px",
                                marginRight: "5px",
                              }}
                            >
                              {t("main.cart")}
                            </Box>
                            <Badge badgeContent={cartCount} color="primary">
                              <ShoppingCartOutlinedIcon />
                            </Badge>
                          </IconButton>
                          <div ref={addToCartRef}>
                            <AddCart
                              isOpenPopup={openPopup}
                              isAnchor={anchor}
                              handleClosePopup={handleClosePopup}
                              isCartId={quest_cart_id}
                            />
                          </div>
                        </div>
                      </Stack>
                    </Box>
                  </Box>
                  <Search
                    className="search-nav"
                    sx={{ display: { xs: "flex", md: "none", lg: "none" } }}
                  >
                    <SearchIconWrapper className="search-icon">
                      <SearchIcon />
                    </SearchIconWrapper>
                    <StyledInputBase
                      placeholder={t("main.search-placeholder")}
                      inputProps={{ "aria-label": "search" }}
                      value={searchText}
                      onKeyUp={handleKeyPress}
                      onChange={(e) => setSearchText(e.target.value)}
                      autoComplete="true"
                    />
                    {showSearch &&
                    searchData?.items?.length > 0 &&
                    !clickOutside ? (
                      <div className="search-result" ref={searchRef}>
                        <div className="search-term-box">
                          <p className="sb-title">Search Terms</p>
                          {searchTerms ? (
                            <GridUn
                              container
                              columns={{ xs: 4, sm: 8, md: 12 }}
                            >
                              {Array.from(Array(searchTerms?.length))?.map(
                                (_, index) => (
                                  <GridUn xs={2} sm={4} md={4} key={index}>
                                    <Box
                                      sx={{
                                        display: "flex",
                                        justifyContent: "space-between",
                                        padding: "5px",
                                        border: "1px solid #DDDADA",
                                      }}
                                    >
                                      <p
                                        style={{
                                          marginTop: 2,
                                          marginBottom: 2,
                                        }}
                                      >
                                        {searchTerms[index]?.title}
                                      </p>
                                      <p
                                        style={{
                                          marginTop: 2,
                                          marginBottom: 2,
                                        }}
                                      >
                                        {searchTerms[index]?.num_results}
                                      </p>
                                    </Box>
                                    {/* </Link> */}
                                  </GridUn>
                                )
                              )}
                            </GridUn>
                          ) : (
                            ""
                          )}
                        </div>
                        <div className="search-prod-box">
                          <p className="sb-title">Products</p>
                          <GridUn
                            container
                            spacing={{ xs: 1 }}
                            columns={{ xs: 4, sm: 8, md: 12 }}
                          >
                            {Array.from(Array(searchData?.items?.length))?.map(
                              (_, index) => (
                                <GridUn xs={12} key={index}>
                                  <div onClick={() => setShowSearch(false)}>
                                    <Link
                                      to={`/${store}/${searchData?.items[index].url_key}.html`}
                                    >
                                      <Card
                                        sx={{
                                          display: "flex",
                                          boxShadow: "none",
                                          border: "1px solid #DDDADA",
                                        }}
                                      >
                                        <div
                                          style={{
                                            height: "80px",
                                            width: "80px",
                                          }}
                                        >
                                          <CardMedia
                                            component="img"
                                            sx={{
                                              width: "100%",
                                              border: "1px solid #e5e5e5",
                                              height: "100%",
                                              objectFit: "cover",
                                            }}
                                            image={
                                              isSmallScreen
                                                ? searchData?.items[index]
                                                    ?.small_image?.url
                                                : searchData?.items[index].image
                                                    ?.url
                                            }
                                            alt="Live from space album cover"
                                            loading="lazy"
                                          />
                                        </div>
                                        <Box
                                          sx={{
                                            display: "flex",
                                            flexDirection: "column",
                                          }}
                                        >
                                          <CardContent
                                            sx={{
                                              flex: "1 0 auto",
                                              padding: "3px 8px",
                                              paddingBottom: "0px !important",
                                            }}
                                          >
                                            <Typography
                                              component="div"
                                              variant="subtitle1"
                                            >
                                              {searchData.items[index].name}
                                            </Typography>
                                            <Typography
                                              variant="subtitle2"
                                              color="text.secondary"
                                              component="h6"
                                            >
                                              {
                                                searchData.items[index]
                                                  .price_range.minimum_price
                                                  .final_price.currency
                                              }{" "}
                                              &nbsp;
                                              {
                                                searchData.items[index]
                                                  .price_range.minimum_price
                                                  .final_price.value
                                              }
                                            </Typography>
                                            <Typography
                                              variant="subtitle2"
                                              color="text.secondary"
                                              component="h6"
                                            >
                                              {country === "IN"
                                                ? t("main.inclusive_of_gst")
                                                : t("main.inclusive_of_vat")}
                                            </Typography>
                                          </CardContent>
                                        </Box>
                                      </Card>
                                    </Link>
                                  </div>
                                </GridUn>
                              )
                            )}
                          </GridUn>
                        </div>
                      </div>
                    ) : (
                      ""
                    )}
                  </Search>
                </Toolbar>
              </AppBar>
              <nav>
                <Drawer
                  container={container}
                  variant="temporary"
                  open={mobileOpen}
                  onClose={handleDrawerToggle}
                  anchor={
                    store === "ae_ar" || store === "ar" || store === "sa_ar" ? "right" : "left"
                  }
                  // anchor="right"
                  ModalProps={{
                    keepMounted: true,
                  }}
                  sx={{
                    display: { xs: "block", md: "none" },
                    "& .MuiDrawer-paper": {
                      boxSizing: "border-box",
                      width: 230,
                      direction:
                        store === "ae_ar" || store === "ar" || store === "sa_ar"
                          ? "rtl"
                          : "ltr",
                    },
                  }}
                  className="sidebar-drawer"
                >
                  {drawer}
                </Drawer>
              </nav>
            </Box>
            <BottomNavbar
              loggedInToken={loggedInToken}
              handleOpenUserMenu={handleOpenUserMenu}
              handleCloseUserMenu={handleCloseUserMenu}
              loggedInString={loggedInString}
            />

            <SubMenu menuData={menuData} />
          </div>
        </div>
      )}
    </>
  );
}
export default React.memo(Header);
