import { useQuery } from "@apollo/client";
import * as queries from "../../operations/queries";
import { useContext, useEffect, useState } from "react";
import { CountryContext } from "../../container/buyer/MainComponent";
import { useLocation } from "react-router-dom";
import "./payment.scss";
import { Helmet } from "react-helmet";
import { Box, Container, Skeleton } from "@mui/material";
import { useTranslation } from "react-i18next";

function Payment() {
  const { store } = useContext(CountryContext);
  const location = useLocation();
  const identifier = location?.pathname?.split("/");
  const [isRefetching, setIsRefetching] = useState(false);
  const [contentNotFound, setContentNotFound] = useState(false);
  const [currentIdentifier, setCurrentIdentifier] = useState<
    string | undefined
  >(identifier[identifier.length - 1]);
  const { t } = useTranslation();

  useEffect(() => {
    window?.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const newIdentifier = location?.pathname?.split("/").pop();
    setCurrentIdentifier(newIdentifier);
    setContentNotFound(false);
    setIsRefetching(true);
  }, [store, location.pathname]);

  const customHeader = {
    store: store,
    Connection: "keep-alive",
  };

  const {
    data: paymentData,
    refetch: refetchPaymentData,
    loading: paymentLoading,
    error: paymentError,
  } = useQuery(queries.cmsQueries.GET_PAYMENT_PAGE, {
    variables: { identifier: currentIdentifier },
    context: {
      headers: customHeader,
    },
    onError: (error) => {
      if (error.message.includes("not found")) {
        setContentNotFound(true);
      }
    },
    fetchPolicy: "network-only",
  });

  let paymentHtml = paymentData?.cmsPage?.content;
  const str = paymentHtml?.replaceAll("&lt;", "<");
  const finalStr = str?.replaceAll("&gt;", ">");

  useEffect(() => {
    if (isRefetching) {
      refetchPaymentData({
        identifier: currentIdentifier,
      })
        .catch((error) => {
          if (error.message.includes("not found")) {
            setContentNotFound(true);
          }
        })
        .finally(() => setIsRefetching(false));
    }
  }, [isRefetching, currentIdentifier, refetchPaymentData]);

  const showSkeleton = paymentLoading || isRefetching;
  const showError = contentNotFound || paymentError;

  if (showError) {
    return (
      <Box
        className="PaymentWrapper directionrtl"
        sx={{ display: "flex", justifyContent: "center", alignItems: "center" }}
      >
        <Container sx={{ py: 4, textAlign: "center" }}>
          <Box sx={{ p: 4, borderRadius: 2 }}>
            <h2>{t("footer.content_main")}</h2>
            <p>{t("footer.content_desc")}</p>
          </Box>
        </Container>
      </Box>
    );
  }

  return (
    <div className="PaymentWrapper directionrtl">
      <Helmet>
        <title>
          {paymentData?.cmsPage?.meta_title ||
            `jebelz.com ${paymentData?.cmsPage?.title}`}
        </title>
        <meta
          name="description"
          content={
            paymentData?.cmsPage?.meta_description ||
            `jebelz.com ${paymentData?.cmsPage?.title}`
          }
        />
        <meta
          name="keywords"
          content={
            paymentData?.cmsPage?.meta_keyword ||
            `jebelz.com ${paymentData?.cmsPage?.title}`
          }
        />
        <meta name="DC.title" content={paymentData?.cmsPage?.meta_title} />
        <meta name="geo.region" content={store === "in" ? "IN-UP" : "AE-DU"} />
        <meta
          name="geo.placename"
          content={store === "in" ? "Noida" : "Dubai"}
        />
        <meta
          name="geo.position"
          content={
            store === "in" ? "28.58508;77.315262" : "25.121614;55.377031"
          }
        />
        <meta
          name="ICBM"
          content={
            store === "in" ? "28.58508, 77.315262" : "25.121614, 55.377031"
          }
        />
        <meta
          property="og:title"
          content={
            paymentData?.cmsPage?.meta_title ||
            `jebelz.com ${paymentData?.cmsPage?.title}`
          }
        />
        <meta
          property="og:description"
          content={
            paymentData?.cmsPage?.meta_keyword ||
            `jebelz.com ${paymentData?.cmsPage?.title}`
          }
        />
        <meta property="og:url" content={window.location.href} />
        <meta
          property="og:image"
          content={
            store.includes("ar")
              ? "https://access.jebelz.com/media/logo/stores/4/JebelzA.gif"
              : "https://access.jebelz.com/media/logo/stores/10/Logo.gif"
          }
        />
        <meta
          property="og:type"
          content={
            paymentData?.cmsPage?.content_heading ||
            `jebelz.com ${paymentData?.cmsPage?.content_heading}`
          }
        />
      </Helmet>
      {showSkeleton ? (
        <Container sx={{ py: 4 }}>
          <Box>
            <Skeleton variant="text" width={150} height={40} />
            {[1, 2, 3].map((item) => (
              <Box key={item} sx={{ mt: 3 }}>
                <Skeleton variant="text" width={200} height={30} />
                <Skeleton
                  variant="rectangular"
                  width="100%"
                  height={60}
                  sx={{ mt: 1 }}
                />
              </Box>
            ))}
          </Box>
        </Container>
      ) : (
        <div dangerouslySetInnerHTML={{ __html: finalStr }}></div>
      )}
    </div>
  );
}

export default Payment;
