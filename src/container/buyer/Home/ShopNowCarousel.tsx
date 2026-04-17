import React from "react";
import { Card, CardContent, Grid, Box } from "@mui/material";
import { Link } from "react-router-dom";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";

interface ShopNowOffer {
  name: string;
  image: string;
  image_mobile: string;
  link: string;
}

interface ShopNowCarouselProps {
  tPromoData: ShopNowOffer[];
  store: string;
  isSmallScreen: boolean;
  shop_now_responsive: any;
}

const ShopNowCarousel: React.FC<ShopNowCarouselProps> = ({
  tPromoData,
  store,
  isSmallScreen,
  shop_now_responsive,
}) => {
  return (
    <Box sx={{ pt: { lg: 5, md: 4, xs: 3 } }}>
      <Grid container>
        <Grid item xs={12} md={12}>
          <Card
            sx={{ maxWidth: "100%", boxShadow: 0 }}
            className="shop-now-grid"
          >
            <CardContent
              style={{ paddingBottom: 0, backgroundColor: "#fafafa" }}
            >
              {tPromoData ? (
                <Carousel
                  className="shop-now-grid-slider"
                  responsive={shop_now_responsive}
                  swipeable={isSmallScreen ? true : false}
                  draggable={isSmallScreen ? true : false}
                  autoPlay={false}
                  centerMode={false}
                  arrows={false}
                  infinite={isSmallScreen ? true : false}
                  partialVisible={isSmallScreen ? true : false}
                  showDots={isSmallScreen ? true : false}
                  slidesToSlide={1}
                  deviceType={""}
                >
                  {tPromoData?.map((shopNowOffer: any,index:any) => {
                    return (
                      <div className="shop-now-box" style={{ height: "100%" }} key={index}>
                        <div
                          className="shop-now-box-img"
                          style={{ height: "100%" }}
                        >
                          <Link
                            to={`/${store}/${shopNowOffer?.link}`}
                            rel="preload"
                          >
                            <img
                              className="img-cover"
                              draggable={false}
                              style={{ position: "relative" }}
                              src={
                                isSmallScreen
                                  ? (shopNowOffer?.image_mobile ? shopNowOffer?.image_mobile : "")
                                  : (shopNowOffer?.image ? shopNowOffer?.image : "")
                              }
                              alt={shopNowOffer?.name}
                              loading="lazy"
                            />
                          </Link>
                        </div>
                      </div>
                    );
                  })}
                </Carousel>
              ) : (
                ""
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default React.memo(ShopNowCarousel);
