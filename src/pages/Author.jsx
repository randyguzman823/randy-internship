
import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import AuthorBanner from "../images/author_banner.jpg";
import AuthorItems from "../components/author/AuthorItems";

const Author = () => {
  const { authorId } = useParams();

  const [authorData, setAuthorData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);
  const [isFollowing, setIsFollowing] = useState(false);

  // Get author information from the API
  useEffect(() => {
    const getAuthorData = async () => {
      setLoading(true);

      // Check if this author is already followed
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

  // Copy wallet address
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

  // Follow or unfollow author
  const handleFollow = () => {
    const newFollowStatus = !isFollowing;

    setIsFollowing(newFollowStatus);

    localStorage.setItem(
      `following-${authorId}`,
      newFollowStatus.toString()
    );
  };

  if (loading) {
    return <div className="text-center">Loading author...</div>;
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


