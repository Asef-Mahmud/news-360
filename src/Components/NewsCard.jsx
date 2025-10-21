import React from 'react';
import { CiBookmark, CiShare2 } from 'react-icons/ci';
import { FaRegEye, FaStar } from 'react-icons/fa';

const NewsCard = ({news}) => {
    const {
    title,
    author,
    thumbnail_url,
    details,
    rating,
    total_view,
    tags,
  } = news;

    const formattedDate = new Date(author.published_date).toLocaleDateString(
    "en-US",
    { year: "numeric", month: "long", day: "numeric" }
  );

    return (
          <div className="card bg-base-100 shadow-md border border-base-200 rounded-2xl overflow-hidden">
      {/* Author Section */}
      <div className="flex items-center justify-between px-5 pt-5">
        <div className="flex items-center gap-3">
          <img
            src={author.img}
            alt={author.name}
            className="w-10 h-10 rounded-full border"
          />
          <div>
            <h3 className="font-semibold text-sm">{author.name}</h3>
            <p className="text-xs text-gray-500">{formattedDate}</p>
          </div>
        </div>
        <div className="flex gap-3">
          <button className="text-gray-500">
            <CiBookmark size={20}></CiBookmark>
          </button>
          <button className="text-gray-500">
            <CiShare2 size={20}></CiShare2>
          </button>
        </div>
      </div>

      {/* Title */}
      <h2 className="text-lg font-bold px-5 pt-4">
        {title}
      </h2>

      {/* Image */}
      <figure className="px-5 pt-3">
        <img
          src={thumbnail_url}
          alt={title}
          className="rounded-lg w-full object-cover"
        />
      </figure>

      {/* Details */}
      <div className="px-5 py-4 text-sm text-gray-700">
        {details.length > 200 ? (
          <p>
            {details.slice(0, 200)}...
            <span className="text-secondary font-semibold cursor-pointer">
              {" "}
              Read More
            </span>
          </p>
        ) : (
          <p>{details}</p>
        )}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between border-t border-base-200 px-5 py-3">
        <div className="flex items-center gap-2 text-orange-500">
          {[...Array(5)].map((_, i) => (
            <FaStar
              key={i}
              className={i < rating.number ? "text-orange-500" : "text-gray-300"}
            />
          ))}
          <span className="text-gray-700 text-sm font-medium">
            {rating.number.toFixed(1)}
          </span>
        </div>

        <div className="flex items-center gap-2 text-gray-500">
          <FaRegEye />
          <span className="text-sm">{total_view}</span>
        </div>
      </div>
    </div>
    );
};

export default NewsCard;