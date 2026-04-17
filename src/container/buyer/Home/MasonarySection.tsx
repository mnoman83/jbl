import React, { useContext } from "react";
import {
  Box,
  Card,
  CardContent,
  Grid,
  ImageList,
  useMediaQuery,
} from "@mui/material";
import ImageListItem from "@mui/material/ImageListItem";
import theme from "../../../theme";
import { Link } from "react-router-dom";
import { CountryContext } from "../MainComponent";

interface PromoData {
  image: string;
  image_mobile?: string;
  name?: string;
  link: string;
  cols?: number;
  rows?: number;
}

interface MasonarySectionProps {
  btPromoData: PromoData[];
}

function srcset(image: string, size: number, rows = 1, cols = 1) {
  return {
    src: `${image}?w=${size * cols}&h=${size * rows}&fit=crop&auto=format`,
    srcSet: `${image}?w=${size * cols}&h=${
      size * rows
    }&fit=crop&auto=format&dpr=2 2x`,
  };
}

const MasonarySection: React.FC<MasonarySectionProps> = ({ btPromoData }) => {
  const { store } = useContext(CountryContext);

  const isSmallScreen = useMediaQuery(theme.breakpoints.down("md"));

  return (
    <Box sx={{ pt: { lg: 5, md: 4, xs: 3 } }}>
      <Grid container>
        <Grid item xs={12} md={12}>
          <Card
            sx={{ maxWidth: "100%", boxShadow: 0 }}
            className="brewers-grid jeb-cust-slide"
          >
            <CardContent>
              <Grid
                container
                spacing={0}
                direction="row"
                justifyContent="center"
                alignItems="stretch"
              >
                <Grid item xs={12}>
                  {btPromoData?.length > 0 ? (
                    <ImageList
                      sx={{
                        height: "100%",
                        width: "100%",
                        overflow: "hidden",
                        my: 0,
                      }}
                      variant="quilted"
                      cols={3}
                      rowHeight={isSmallScreen ? 100 : 300}
                      gap={18}
                    >
                      {btPromoData?.map((item: PromoData) => (
                        <ImageListItem
                          key={item.image}
                          cols={isSmallScreen ? 3 : item.cols || 1}
                          rows={isSmallScreen ? 3 : item.rows || 1}
                          sx={{
                            "&.MuiImageListItem-root": {
                              height: isSmallScreen ? "auto !important" : 300,
                            },
                            position: "relative",
                          }}
                        >
                          <Link to={`/${store}/${item.link}`} rel="preload">
                            <img
                              {...srcset(
                                isSmallScreen
                                  ? item.image_mobile || item.image
                                  : item.image,
                                isSmallScreen ? 100 : 300,
                                item.rows,
                                item.cols
                              )}
                              alt={item.name}
                              loading="lazy"
                              style={{
                                height: isSmallScreen ? "auto" : "100%",
                                width: "100%",
                              }}
                            />
                          </Link>
                        </ImageListItem>
                      ))}
                    </ImageList>
                  ) : (
                    <Box>
                        
                    </Box>
                  )}
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default MasonarySection;
