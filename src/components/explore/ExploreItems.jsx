
import React, { useEffect, useState } from "react";
import axios from "axios";
import Skeleton from "../UI/Skeleton";
import NFTCard from "../NFTCard";

const ExploreItems = () => {
  const [itemCount, setItemCount] = useState(4);
  const [exploreItems, setExploreItems] = useState([]);
  const [skeletonLoading, setSkeletonLoading] = useState(true);

  // Get the explore items from the API
  const getExploreData = async () => {
    try {
      const response = await axios.get(
        "https://us-central1-nft-cloud-functions.cloudfunctions.net/explore"
      );

      setExploreItems(response.data);
    } catch (error) {
      console.error("Error fetching explore items:", error);
    } finally {
      setSkeletonLoading(false);
    }
  };

  // Filter the items
  const filterItems = async (filter) => {
    setSkeletonLoading(true);
    setItemCount(4);

    try {
      const response = await axios.get(
        `https://us-central1-nft-cloud-functions.cloudfunctions.net/explore?filter=${filter}`
      );

      setExploreItems(response.data);
    } catch (error) {
      console.error("Error filtering explore items:", error);
    } finally {
      setSkeletonLoading(false);
    }
  };

  // Load 4 more items each time the button is clicked
  const handleLoadMore = () => {
    setItemCount((prevCount) =>
      Math.min(prevCount + 4, exploreItems.length)
    );
  };

  // Get the data when the component loads
  useEffect(() => {
    getExploreData();
  }, []);

  return (
    <>
      <div>
        <select
          id="filter-items"
          defaultValue=""
          onChange={(event) => filterItems(event.target.value)}
        >
          <option value="">Default</option>
          <option value="price_low_to_high">Price, Low to High</option>
          <option value="price_high_to_low">Price, High to Low</option>
          <option value="likes_high_to_low">Most liked</option>
        </select>
      </div>

      <div className="row">
        {skeletonLoading ? (
          new Array(8).fill(0).map((_, index) => (
            <div
              key={index}
              className="col-lg-3 col-md-6 col-sm-6 col-xs-12"
            >
              <Skeleton width="100%" height="400px" />
            </div>
          ))
        ) : (
          exploreItems.slice(0, itemCount).map((item, index) => (
            <div
              key={item.nftId || index}
              className="d-item col-lg-3 col-md-6 col-sm-6 col-xs-12"
              style={{
                display: "block",
                backgroundSize: "cover",
              }}
            >
              <NFTCard item={item} />
            </div>
          ))
        )}
      </div>

      <div className="col-md-12 text-center">
        {!skeletonLoading && itemCount < exploreItems.length && (
          <button
            type="button"
            onClick={handleLoadMore}
            id="loadmore"
            className="btn-main lead"
          >
            Load more
          </button>
        )}
      </div>
    </>
  );
};

export default ExploreItems;



