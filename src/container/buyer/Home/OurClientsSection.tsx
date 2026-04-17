import React, { useMemo } from 'react';
import { Box, Grid, Card, CardContent, Typography } from '@mui/material';
import GridUn from "@mui/material/Unstable_Grid2";
import { useTranslation } from 'react-i18next';

interface Brand {
  link: string;
  image_mobile: string | undefined;
  image: string | undefined;
  name: string | undefined;
}

interface OurClientsSectionProps {
  ourClientsData: Brand[];
  columnsToShow: number;
  isSmallScreen: boolean;
}

const OurClientsSection: React.FC<OurClientsSectionProps> = ({ ourClientsData, columnsToShow, isSmallScreen }) => {
const {t} = useTranslation();

const displayedClients = useMemo(() => ourClientsData.slice(0, columnsToShow), [ourClientsData, columnsToShow]);

  return (
    <Box sx={{ pt: { lg: 5, md: 4, xs: 3 } }}>
    <Grid container>
      <Grid item md={12}>
        <Card
          sx={{ maxWidth: "100%", boxShadow: 0, gridColumns: 8 }}
          className="brand-grid"
        >
          <div className="Clients">
            <div className="section-title">
              <Typography
                gutterBottom
                variant="h5"
                component="span"
                color="text.dark"
              >
                {t("main.our_clients")}
              </Typography>
            </div>
          </div>
          <CardContent sx={{ backgroundColor: "#fafafa" }}>
            <Box sx={{ flexGrow: 1, p: 2 }}>
              <GridUn
                container
                spacing={2}
                sx={{
                  "--Grid-columns": "8 !important",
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
                {displayedClients?.map(
                  (
                    brand: {
                      link: any;
                      image_mobile: string | undefined;
                      image: string | undefined;
                      name: string | undefined;
                    },
                    index: React.Key | null | undefined
                  ) => (
                    <GridUn
                      key={index}
                      {...{ xs: 4, sm: 2, md: 2.5, lg: 1 }}
                      minHeight={110}
                    >
                      <div className="brand-img-box">
                        <div>
                          <img
                            src={isSmallScreen ? brand.image_mobile : brand.image}
                            alt={brand?.name}
                            style={{
                              height: "100%",
                              width: "100%",
                              objectFit: "contain",
                            }}
                            loading="lazy"
                          />
                        </div>
                      </div>
                    </GridUn>
                  )
                )}
              </GridUn>
            </Box>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  </Box>
  );
};

export default React.memo(OurClientsSection);
