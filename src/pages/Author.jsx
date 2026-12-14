
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import AuthorBanner from "../images/author_banner.jpg";
import AuthorItems from "../components/author/AuthorItems";
import Skeleton from "../components/UI/Skeleton";

const Author = () => {
  const { authorId } = useParams();

  const [authorData, setAuthorData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);
  const [isFollowing, setIsFollowing] = useState(false);

  useEffect(() => {
    const getAuthorData = async () => {
      setLoading(true);

      setIsFollowing(
        localStorage.getItem(`following-${authorId}`) === "true"
      );

      try {
        const response = await axios.get(
          `https://us-central1-nft-cloud-functions.cloudfunctions.net/authors?author=${authorId}`
        );

        setAuthorData(response.data);
      } catch (error) {
        console.error("Error fetching author:", error);
      } finally {
        setLoading(false);
      }
    };

    getAuthorData();
  }, [authorId]);

  const copyAddress = async () => {
    if (authorData?.address) {
      try {
        await navigator.clipboard.writeText(authorData.address);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch (error) {
        console.error("Unable to copy wallet address:", error);
      }
    }
  };

  const handleFollow = () => {
    const newFollowStatus = !isFollowing;

    setIsFollowing(newFollowStatus);

    localStorage.setItem(
      `following-${authorId}`,
      newFollowStatus.toString()
    );
  };

  if (loading) {
    return (
      <div id="wrapper">
        <div className="no-bottom no-top" id="content">
          <div id="top"></div>

          <section
            id="profile_banner"
            aria-label="section"
            className="text-light"
            style={{ background: `url(${AuthorBanner}) top` }}
          ></section>

          <section aria-label="section">
            <div className="container">
              <div className="row">
                <div className="col-md-12">
                  <div className="d_profile de-flex">
                    <div className="de-flex-col">
                      <div className="profile_avatar">
                        <Skeleton width="150px" height="150px" />

                        <div className="profile_name">
                          <h4>
                            <Skeleton width="180px" height="25px" />
                            <span className="profile_username">
                              <Skeleton width="120px" height="18px" />
                            </span>
                            <span className="profile_wallet">
                              <Skeleton width="220px" height="18px" />
                            </span>
                          </h4>
                        </div>
                      </div>
                    </div>

                    <div className="profile_follow de-flex">
                      <div className="de-flex-col">
                        <div className="profile_follower">
                          <Skeleton width="100px" height="20px" />
                        </div>
                        <Skeleton width="100px" height="40px" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="col-md-12">
                  <div className="row">
                    {new Array(8).fill(0).map((_, index) => (
                      <div
                        key={index}
                        className="col-lg-3 col-md-6 col-sm-6 col-xs-12"
                      >
                        <Skeleton width="100%" height="400px" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    );
  }

  if (!authorData) {
    return <div className="text-center">Unable to load author.</div>;
  }

  return (
    <div id="wrapper">
      <div className="no-bottom no-top" id="content">
        <div id="top"></div>

        <section
          id="profile_banner"
          aria-label="section"
          className="text-light"
          data-bgimage="url(images/author_banner.jpg) top"
          style={{ background: `url(${AuthorBanner}) top` }}
        ></section>

        <section aria-label="section">
          <div className="container">
            <div className="row">
              <div className="col-md-12">
                <div className="d_profile de-flex">
                  <div className="de-flex-col">
                    <div className="profile_avatar">
                      <img
                        src={authorData.authorImage}
                        alt={authorData.authorName}
                      />

                      <i className="fa fa-check"></i>

                      <div className="profile_name">
                        <h4>
                          {authorData.authorName}

                          <span className="profile_username">
                            @{authorData.tag}
                          </span>

                          <span id="wallet" className="profile_wallet">
                            {authorData.address
                              ? `${authorData.address.slice(0, 25)}...`
                              : "Wallet address unavailable"}
                          </span>

                          {authorData.address && (
                            <button
                              id="btn_copy"
                              title="Copy Text"
                              onClick={copyAddress}
                            >
                              {copied ? "Copied!" : "Copy"}
                            </button>
                          )}
                        </h4>
                      </div>
                    </div>
                  </div>

                  <div className="profile_follow de-flex">
                    <div className="de-flex-col">
                      <div className="profile_follower">
                        {Number(authorData.followers) +
                          (isFollowing ? 1 : 0)}{" "}
                        followers
                      </div>

                      <button
                        type="button"
                        className="btn-main"
                        onClick={handleFollow}
                      >
                        {isFollowing ? "Unfollow" : "Follow"}
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-md-12">
                <div className="de_tab tab_simple">
                  <AuthorItems authorData={authorData} />
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Author;



