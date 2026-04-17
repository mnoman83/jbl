import React, { useContext } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Grid,
  Typography,
  useMediaQuery,
} from "@mui/material";
import GridUn from "@mui/material/Unstable_Grid2";
import { Link } from "react-router-dom";
import { CountryContext } from "../MainComponent";
import { useTranslation } from "react-i18next";
import theme from "../../../theme";

interface BrandData {
  link: string;
  image_mobile?: string;
  image?: string;
  name?: string;
}

interface BrandsProps {
  brandData: BrandData[];
  showAllBrands: boolean;
  setShowAllBrands: React.Dispatch<React.SetStateAction<boolean>>;
}

const Brands: React.FC<BrandsProps> = ({
  brandData,
  showAllBrands,
  setShowAllBrands,
}) => {
  const {  store } = useContext(CountryContext);
  const { t } = useTranslation();

  const isSmallScreen = useMediaQuery(theme.breakpoints.down("md"));
  const initialColumnsToShow = isSmallScreen ? 22 : 36;
  const columnsToShow = showAllBrands
    ? brandData.length
    : initialColumnsToShow;

  return (
    <>
      <Box sx={{ pt: { lg: 5, md: 4, xs: 3 } }}>
        <Grid container>
          <Grid item xs={12} md={12}>
            <Card
              sx={{ maxWidth: "100%", boxShadow: 0 }}
              className="brand-grid"
            >
              <div className="section-title">
                <Link to={`/${store}/brands`} rel="preload">
                  {
                    <Typography
                      gutterBottom
                      variant="h5"
                      component="span"
                      color={"black"}
                    >
                      {t("main.brand-title")}
                    </Typography>
                  }
                </Link>
              </div>
              <CardContent sx={{ backgroundColor: "#fafafa" }}>
                <Box sx={{ flexGrow: 1, p: 2 }}>
                  <GridUn
                    container
                    spacing={2}
                    sx={{
                      "--Grid-borderWidth": "1px",
                      borderTop: "var(--Grid-borderWidth) solid",
                      borderLeft: "var(--Grid-borderWidth) solid",
                      borderColor: "divider",
                      "& > div": {
                        borderRight: "var(--Grid-borderWidth) solid",
                        borderBottom: "var(--Grid-borderWidth) solid",
                        borderColor: "divider",
                      },
                    }}
                  >
                    {brandData.slice(0, columnsToShow).map(
                      (
                        {
                          link,
                          image_mobile,
                          image,
                          name,
                        }: {
                          link: string;
                          image_mobile?: string;
                          image?: string;
                          name?: string;
                        },
                        index: React.Key
                      ) => (
                        <GridUn
                          key={index}
                          {...{ xs: 4, sm: 2, md: 1.5, lg: 1 }}
                          minHeight={110}
                        >
                          <div className="brand-img-box">
                            {link ? (
                              <Link
                                to={`/${store}/category/${link}`}
                                rel="preload"
                              >
                                <img
                                  src={isSmallScreen ? image_mobile : image}
                                  alt={name}
                                  style={{
                                    height: "100%",
                                    width: "100%",
                                    objectFit: "contain",
                                  }}
                                  loading="lazy"
                                />
                              </Link>
                            ) : (
                              <img
                                src={isSmallScreen ? image_mobile : image}
                                alt={name}
                                style={{
                                  height: "100%",
                                  width: "100%",
                                  objectFit: "contain",
                                }}
                                loading="lazy"
                              />
                            )}
                          </div>
                        </GridUn>
                      )
                    )}
                  </GridUn>
                </Box>
                {brandData.length > initialColumnsToShow && (
                  <Button
                    sx={{ mt: 2, textTransform: "none" }}
                    variant="outlined"
                    onClick={() => setShowAllBrands(!showAllBrands)}
                  >
                    {showAllBrands
                      ? t("main.view-less-brand")
                      : t("main.view-all-brand")}
                  </Button>
                )}
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>
    </>
  );
};

export default React.memo(Brands);
