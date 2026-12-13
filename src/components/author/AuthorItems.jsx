
import React from "react";
import Skeleton from "../UI/Skeleton";
import NFTCard from "../NFTCard";

const AuthorItems = ({ authorData }) => {
  const skeletonLoading = new Array(8).fill(0).map((_, index) => (
    <div
      key={index}
      className="col-lg-3 col-md-6 col-sm-6 col-xs-12"
    >
      <Skeleton width="100%" height="400px" />
    </div>
  ));

  return (
    <div className="de_tab_content">
      <div className="tab-1">
        <div className="row">
          {!authorData || !authorData.nftCollection ? (
            skeletonLoading
          ) : (
            authorData.nftCollection.map((item, index) => (
              <div
                className="col-lg-3 col-md-6 col-sm-6 col-xs-12"
                key={item.nftId || index}
              >
                <NFTCard
                  item={{
                    ...item,
                    authorId: authorData.authorId,
                    authorName: authorData.authorName,
                    authorImage: authorData.authorImage,
                  }}
                />
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default AuthorItems;



