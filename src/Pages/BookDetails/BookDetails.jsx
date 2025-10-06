import React from "react";
import { useLoaderData, useParams } from "react-router";
import { addReadToDB } from "../../Utility/addReadToDB";
import { addWlToDB } from "../../Utility/addToWL";
// import { ToastContainer } from "react-toastify";

const BookDetails = () => {
  //id ber
  const { id } = useParams();
  const parseIntId = parseInt(id);
  //use loader and find id
  const books = useLoaderData();
  const singleBook = books.find((book) => book.bookId === parseIntId);
  console.log(singleBook);
  //destructure
  const {
    bookName,
    image,
    author,
    category,
    publisher,
    rating,
    tags,
    review,
    totalPages,
    yearOfPublishing,
  } = singleBook;
  //toggle btn
  const handleMarkAsRead = (id) => {
    addReadToDB(id);
    
    //store with id
    //store in local storage
    //array or collection
    //if book already exist the show a alert
    //if book not exist then push in the collection or array          
  };
  const handleWishList = (id) => {
    addWlToDB(id);
    
  };

  return (
    <div className="flex gap-10 mx-2 my-[50px] md:flex-row flex-col">
      <figure className="bg-[#1313130d] p-12 rounded-xl md:w-[50%] w-full flex justify-center items-center">
        <img className="w-[350px] h-[450px]" src={image} alt={bookName} />
      </figure>
      <div className="space-y-2 md:w-[50%] w-full p-4">
        <h1 className="text-2xl">{bookName}</h1>
        <p className="font-medium text-gray-600">By: {author}</p>
        <div className="border-y border-gray-300 py-1">
          <span className=" font-medium text-gray-600">{category}</span>
        </div>
        <p className="mt-3 text-sm">
          <span className="text-bold">Review:</span> {review}
        </p>
        <div className="flex gap-3 border-b border-gray-300 pb-5">
          <span className="font-bold">Tag</span>
          <div className="badge bg-[#23be0a0d] text-green-500">#{tags[0]} </div>
          <div className="badge bg-[#23be0a0d] text-green-500">#{tags[1]}</div>
        </div>
        <div className="flex gap-20 text-sm">
          <p>Number of Pages:</p>
          <span className="font-bold">{totalPages}</span>
        </div>
        <div className="flex gap-33 text-sm">
          <p>Publisher:</p>
          <span className="font-bold">{publisher}</span>
        </div>
        <div className="flex gap-19 text-sm">
          <p>Year of Publishing:</p>
          <span className="font-bold">{yearOfPublishing}</span>
        </div>
        <div className="flex gap-39 text-sm">
          <p>Rating:</p>
          <span className="font-bold">{rating}</span>
        </div>

        <div className="flex gap-3 mt-3">
          <a
            onClick={() => handleMarkAsRead(id)}
            className="btn border rounded-md"
          >
            Mark as Read
          </a>
          <a
            onClick={() => handleWishList(id)}
            className="btn bg-[#59C6D2] rounded-md text-white"
          >
            Add to WishList
          </a>
        </div>
      </div>
    </div>
   
  );
};

export default BookDetails;
