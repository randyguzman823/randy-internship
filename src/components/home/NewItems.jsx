
import React, { useEffect, useState } from "react";
import OwlCarousel from "react-owl-carousel";
import { Link } from "react-router-dom";
import axios from "axios";
import CountDown from "../CountDown";
import Skeleton from "../UI/Skeleton";

const NewItems = () => {
  const [newItems, setNewItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const options = {
    items: 4,
    loop: false,
    margin: 10,
    nav: true,
    dots: false,
    responsive: {
      0: {
        items: 1,
      },
      600: {
        items: 2,
      },
      900: {
        items: 3,
      },
      1200: {
        items: 4,
      },
    },
  };

  useEffect(() => {
    const getNewItems = async () => {
      try {
        const response = await axios.get(
          "https://us-central1-nft-cloud-functions.cloudfunctions.net/newItems"
        );

        console.log("New Items API Data:", response.data);
        setNewItems(response.data);
      } catch (error) {
        console.error("New Items API Error:", error);
      } finally {
        setLoading(false);
      }
    };

    getNewItems();
  }, []);

  return (
    <section>
      <div className="container">
        <div className="text-center">
              <h2>New Items</h2>
              <div className="small-border bg-color-2"></div>
            </div>

        {loading ? (
          <div className="row">
            {Array.from({ length: 8 }).map((_, index) => (
              <div
                className="col-lg-3 col-md-6 col-sm-6"
                key={index}
              >
                <Skeleton />
              </div>
            ))}
          </div>
        ) : newItems.length > 0 ? (
          <OwlCarousel
            key="new-items-carousel"
            className="owl-theme"
            {...options}
          >
            {newItems.map((item, index) => (
              <div key={item.nftId || index}>
                <div className="nft__item">

                  <div className="nft__item_countdown">
                    <CountDown expiryDate={item.expiryDate} />
                  </div>

                  <div className="author_list_pp">
                    <Link to={`/author/${item.authorId}`}>
                      <img
                        src={item.authorImage}
                        alt="Creator"
                      />
                      <i className="fa fa-check"></i>
                    </Link>
                  </div>

                  <div className="nft__item_wrap">
                    <div className="nft__item_extra">
                      <div className="nft__item_buttons">
                        <button>Buy Now</button>
                      </div>
                    </div>

                    <Link to={`/item-details/${item.nftId}`}>
                      <img
                        src={item.nftImage}
                        className="lazy nft__item_preview"
                        alt={item.title}
                      />
                    </Link>
                  </div>

                  <div className="nft__item_info">
                    <Link to={`/item-details/${item.nftId}`}>
                      <h4>{item.title}</h4>
                    </Link>

                    <div className="nft__item_price">
                      {item.price} ETH
                    </div>

                    <div className="nft__item_like">
                      <i className="fa fa-heart"></i>
                      <span>{item.likes}</span>
                    </div>
                  </div>

                </div>
              </div>
            ))}
          </OwlCarousel>
        ) : (
          <p>No new items found.</p>
        )}
      </div>
    </section>
  );
};

export default NewItems;











