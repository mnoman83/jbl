import { gql } from "@apollo/client";

export const GET_CUSTOMER_INFO = gql`
  query getCustInfo {
    customer {
      firstname
      lastname
      suffix
      email
      default_billing
      default_shipping
      addresses {
          id
        firstname
        lastname
        company
        street
        city
        region {
          region_code
          region
        }
        postcode
        country_code
        telephone
        default_shipping
        default_billing
      }
    }
  }
`;
export const GET_CUSTOMER_CART_QUERY = gql`
  query GetCustomerCartQuery {
    customerCart {
      id
    }
  }
`;

export const GET_CUSTOMER_ORDER_LIST = gql`
  query GetCustomerOrderList{
    customer {
      firstname
      lastname
      email
      orders(
        filter: {
          
        }) {
        items {
          number
          order_date
          status
          total {
              base_grand_total {
                  value
                  currency
              }
              grand_total {
                  value
                  currency
              }
          }
          shipping_method
          payment_methods {
              name
          }
          shipments{
              comments {
                  message
              }
              items {
                  order_item{
                      quantity_invoiced
                      quantity_shipped
                      quantity_canceled
                      product_name
                      product_sale_price {
                          value
                      }
                      product_sku
                      
                  }
              }
          }
          items {
            product_name
            product_sku
            
            product_type
            quantity_ordered
            quantity_invoiced
            quantity_shipped
            quantity_refunded
            product_sale_price {
                value
            }
            ...on BundleOrderItem {
              bundle_options {
                id
                label
                values {
                  id
                  product_name
                  product_sku
                  quantity
                  price {
                    value
                    currency
                  }
                }
              }
            }
            ...on DownloadableOrderItem {
              downloadable_links {
                uid
                title
              }
            }
          }
        }
      }
    }
  }
`;

export const GET_CUSTOMER_ORDERS = gql`
  query GetCustomerOrders($date_from: String, $date_to: String, $pageSize: Int, $currentPage: Int) {
    customerOrdersList(
        date_from: $date_from
        date_to: $date_to
        pageSize: $pageSize
        currentPage: $currentPage
    ) {
      items {
        order_number
        item_id
        date
        updatedate
        status
        product_name
        product_sku
        product_image
        price
        qty
        sub_total
        currency
      }
      pageInfo {
        current_page
        total_pages
        page_size
      }
    }
  }
`;


export const CUSTOMER_ORDER_DETAILS_QUERY = gql`
  query GetCustomerOrderDetails($orderNumber: String!,$item_id:String!) {
    customer {
    firstname
    lastname
    email
    orders(
      filter: {
        number: {
            eq: $orderNumber
        }
      }) {
      items {
        number
        order_date
        status
        total {
            base_grand_total {
                value
                currency
            }
            grand_total {
                value
                currency
            }
        }
        shipping_method
        payment_methods {
            name
        }
        shipments{
            comments {
                message
            }
            items {
                order_item{
                    quantity_invoiced
                    quantity_shipped
                    quantity_canceled
                    product_name
                    product_sale_price {
                        value
                        currency
                    }
                    product_sku
                    
                }
            }
        }
        shipping_address {
            firstname
            lastname
            street
            city
            region 
            postcode
            country_code
            telephone
        }
        billing_address {
            firstname
            lastname
            street
            city
            region 
            postcode
            country_code
            telephone
        }
            orderTrackingHistory {
            list {
                note
                actionTime
                status
                statusCode
                cityName
                hub {
                    code
                }
            }
        }
        items {
          product_name
          product_sku
          
          product_type
          quantity_ordered
          quantity_invoiced
          quantity_shipped
          quantity_refunded
          product_sale_price {
              value
          }
          ...on BundleOrderItem {
            bundle_options {
              id
              label
              values {
                id
                product_name
                product_sku
                quantity
                price {
                  value
                  currency
                }
              }
            }
          }
          ...on DownloadableOrderItem {
            downloadable_links {
              uid
              title
            }
          }
        }
      }
    }
  }
  }
`;

export const GET_ORDER_DETAILS = gql`
query GetCustomerOrdersDetail($order_number: String!, $item_id: String!) {
  customerOrdersDetail(order_number: $order_number, item_id: $item_id) {
    order_number
    item_id
    date
    status
    product_name
    product_sku
    product_image
    price
    qty
    sub_total
    currency
    is_returnable
    shipping_address {
                firstname
                lastname
                company
                street
                city
                region
                postcode
                country
                telephone
    }
  }
}
`;

export const GET_INVOICE_LINK = gql`
query GetcustomerOrderInvoice($order_number: String, $item_id: String) {
    customerOrderInvoice(
        order_number: $order_number
        item_id: $item_id
    )
    {
        invoice_url
    }
}
`;

export const GET_RECENT_CUSTOMER_ORDER = gql`
query GetRecentOrder($currentPage: Int!, $pageSize: Int!) {
  customer {
    firstname
    lastname
    email
    orders(currentPage: $currentPage, pageSize: $pageSize) {
      items {
        number
        order_date
        status
        total {
          base_grand_total {
            value
          }
          grand_total {
            value
          }
        }
        shipping_method
        payment_methods {
          name
        }
        shipments {
          comments {
            message
          }
          items {
            order_item {
              quantity_invoiced
              quantity_shipped
              quantity_canceled
              product_name
              product_sale_price {
                value
              }
              product_sku
            }
          }
        }
        items {
          product_name
          product_sku
          product_type
          quantity_ordered
          quantity_invoiced
          quantity_shipped
          quantity_refunded
          product_sale_price {
            value
          }
          ...on BundleOrderItem {
            bundle_options {
              id
              label
              values {
                id
                product_name
                product_sku
                quantity
                price {
                  value
                  currency
                }
              }
            }
          }
          ...on DownloadableOrderItem {
            downloadable_links {
              uid
              title
            }
          }
        }
      }
    }
  }
}
`;
export const CANCEL_CUSTOMER_ORDER = gql`
mutation($order_id: String, $reason: String) {
    cancelOrder (
        input:{
            order_id: $order_id,
            reason: $reason
        }
    ){
        error
        order {
            status
        }
    }
}
`;