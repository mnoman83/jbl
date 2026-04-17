import { Box, Skeleton, useMediaQuery } from "@mui/material";
import React, { useContext, useMemo } from "react";
import Carousel from "react-multi-carousel";
import { Link } from "react-router-dom";
import { CountryContext } from "../MainComponent";
import theme from "../../../theme";

// Responsive settings for the carousel
const responsive_one = {
  desktop: {
    breakpoint: { max: 3000, min: 1024 },
    items: 1,
    slidesToSlide: 1,
  },
  tablet: {
    breakpoint: { max: 1024, min: 768 },
    items: 1,
    slidesToSlide: 1,
  },
  mobile: {
    breakpoint: { max: 768, min: 0 },
    items: 1,
    slidesToSlide: 1,
  },
};

interface SliderData {
  link: string;
  name: string;
  image: string;
  image_mobile?: string;
}

interface TopCarouselSectionProps {
  sliderData: SliderData[]; // Array of slider data
}

const TopCarouselSection: React.FC<TopCarouselSectionProps> = ({ sliderData }) => {
  const { store } = useContext(CountryContext);
  const isMobileScreen = useMediaQuery(theme.breakpoints.down("sm"));

  // Memoize the images to avoid unnecessary recalculations
  const carouselItems = useMemo(() => {
    return sliderData?.map((data, index) => (
      <Link to={`/${store}/${data.link}`} key={index} rel="preload">
        <img
          src={isMobileScreen ? data.image_mobile || data.image : data.image}
          alt={data.name}
          loading="lazy"
          style={{
            width: "100%",
            objectFit: "cover",
          }}
        />
      </Link>
    ));
  }, [sliderData, isMobileScreen, store]);

  // Render Skeleton while sliderData is not available
  if (!sliderData || sliderData.length === 0) {
    return (
      <Box>
        <div className="top-slider -hero-slider">
          <Skeleton
            variant="rectangular"
            height={229}
            sx={{
              width: "100%",
              borderRadius: "8px",
              backgroundColor: "#f0f0f0",
            }}
          />
        </div>
      </Box>
    );
  }

  return (
    <Box>
      <div className="top-slider -hero-slider">
        <Carousel
          className="top-offer-slider"
          responsive={responsive_one}
          swipeable
          autoPlay
          transitionDuration={4000}
          autoPlaySpeed={6000}
          customTransition="all 3s linear"
          arrows
          infinite
          centerMode={false}
          ssr
          showDots
          removeArrowOnDeviceType={["tablet", "mobile"]}
          slidesToSlide={1}
        >
          {carouselItems}
        </Carousel>
      </div>
    </Box>
  );
};

export default React.memo(TopCarouselSection);
