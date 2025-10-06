import React from "react";
import starImg from "../../assets/star.png";
import { Link } from "react-router";

const Book = ({ book }) => {
  //   const data = use(book);
  //   console.log(book);
  const { author, bookId, bookName, category, image, rating, tags } = book;
  return (
    <Link to={`/bookDetails/${bookId}`}>
      <div className="card bg-base-100 w-96 shadow-sm p-4 border border-gray-200">
        <figure className="bg-[#f3f3f3] rounded-xl p-4">
          <img className="w-[134px] h-[166px]" src={image} alt="Shoes" />
        </figure>
        <div className="card-body space-y-2">
          <div className="flex gap-2 ">
            <div className="badge bg-[#23be0a0d] text-green-500">
              {tags[0]}{" "}
            </div>
            <div className="badge bg-[#23be0a0d] text-green-500">{tags[1]}</div>
          </div>
          <h2 className="card-title">{bookName}</h2>
          <p className="text-[#131313cc]">By: {author}</p>
          <div className="card-actions items-center border-t border-dashed border-gray-300 mt-3 pt-4 flex justify-between">
            <span className="text-[#131313cc] font-semibold">{category}</span>
            <div className="flex gap-1 items-center">
              <span className="text-base font-semibold text-[#131313cc]">
                {rating}
              </span>
              <img src={starImg} alt="star" />
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default Book;
