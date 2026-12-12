
import React, { useEffect, useState } from "react";
import OwlCarousel from "react-owl-carousel";
import axios from "axios";
import Skeleton from "../UI/Skeleton";
import NFTCard from "../NFTCard";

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
                <NFTCard item={item} />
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


