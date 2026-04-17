import React from "react";
import { useTranslation } from "react-i18next";
import "./NoProductsFound.scss";

const NoProductsFound = () => {
  const { t } = useTranslation();

  return (
    <div className="no-products-container">
      <div className="no-products-content">
        <h2 className="title">{t("noProducts.title")}</h2>
        <p className="description">{t("noProducts.description")}</p>
      </div>
    </div>
  );
};

export default NoProductsFound;