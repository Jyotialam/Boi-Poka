import React, { useEffect, useState } from "react";
import { CiLocationOn } from "react-icons/ci";
import { useLoaderData } from "react-router";
import { Tab, TabList, TabPanel, Tabs } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import publisherImg from "../../assets/publisher.png";
import pagesImg from "../../assets/pages.png";
import { getStoredBook } from "../../Utility/addReadToDB";
// import Book from "../Book/Book";
import { getStoredWL } from "../../Utility/addToWL";
import { IoIosArrowDown } from "react-icons/io";

const ListedBooks = () => {
  const books = useLoaderData();

  //set state for read-list*********************************************
  const [readList, setReadList] = useState([]);
  //useEffect for Read-list
  useEffect(() => {
    const storedRead = getStoredBook();
    // console.log(storedRead)
    const convertedData = storedRead.map((id) => parseInt(id));
    // console.log(convertedData);
    const MyReadList = books.filter((book) =>
      convertedData.includes(book.bookId)
    );
    setReadList(MyReadList);
  }, []);
  //use state for wishlist**********************************************
  const [wishList, setWishList] = useState([]);
  //useEffect for Wish-list
  useEffect(() => {
    const storedWishList = getStoredWL();
    // console.log(storedWishList);
    const convertedData = storedWishList.map((id) => parseInt(id));
    // console.log(convertedData);
    const MyWishList = books.filter((book) =>
      convertedData.includes(book.bookId)
    );
    setWishList(MyWishList);
  }, []);

  ////use state for sort button control read and Wishlist ****************************
  const [sort, setSort] = useState("");
  //handle sort button
  const handleSort = (type) => {
    setSort(type);
    if (type === "pages") {
      //sort for ReadList
      const sortedReadListByPages = [...readList].sort(
        (a, b) => a.totalPages - b.totalPages
      );
      setReadList(sortedReadListByPages);
      //sort for wishlist
      const sortedWishListByPages = [...wishList].sort(
        (a, b) => a.totalPages - b.totalPages
      );
      setWishList(sortedWishListByPages);
    } else if (type === "ratings") {
      //sort for ReadList
      const sortedReadListedByRatings = [...readList].sort(
        (a, b) => a.rating - b.rating
      );
      setReadList(sortedReadListedByRatings);
      //sort for wishlist
      const sortedWishListByRatings = [...wishList].sort(
        (a, b) => a.rating - b.rating
      );
      setWishList(sortedWishListByRatings);
    } else if (type === "PublishedYear") {
      //sort for ReadList
      const sortedReadListByPublishedYear = [...readList].sort(
        (a, b) => a.yearOfPublishing - b.yearOfPublishing
      );
      setReadList(sortedReadListByPublishedYear);
      //sort for wishlist
      const sortWishListByPublishedYear = [...wishList].sort(
        (a, b) => a.yearOfPublishing - b.yearOfPublishing
      );
      setWishList(sortWishListByPublishedYear);
    }
  };

  return (
    <>
      <span className="text-2xl font-bold flex justify-center items-center py-4 mx-2 shadow my-[36px] bg-[#1313130d] rounded-2xl">
        Books
      </span>
      {/*  */}
      <div className="flex justify-center items-center">
        <details className="dropdown">
          <summary className="btn m-1 bg-[#23BE0A] rounded-md text-white">
            Sort By {sort ? sort : <IoIosArrowDown />}
          </summary>
          <ul className="menu dropdown-content bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
            <li>
              <a
                onClick={() => handleSort("ratings")}
                className={`${
                  sort === "ratings" ? "bg-amber-300 font-bold" : ""
                }`}
                href="#"
              >
                Rating
              </a>
            </li>
            <li>
              <a
                onClick={() => handleSort("pages")}
                className={`${
                  sort === "pages" ? "bg-amber-300 font-bold" : ""
                }`}
                href="#"
              >
                Number of pages
              </a>
            </li>
            <li>
              <a
                onClick={() => handleSort("PublishedYear")}
                className={`${
                  sort === "PublishedYear" ? "bg-amber-300 font-bold" : ""
                }`}
                href="#"
              >
                Publisher year
              </a>
            </li>
          </ul>
        </details>
      </div>

      <div className="my-[56px] mx-2">
        <Tabs>
          <TabList>
            <Tab>Read Books</Tab>
            <Tab>Wishlist Books</Tab>
          </TabList>

          <TabPanel>
            <div className="flex gap-8 flex-col">
              {
                // readList.map(book=> <Book key={book.bookId} book={book}></Book>)
                readList.map((book) => (
                  <div
                    key={book.bookId}
                    className="flex gap-8 border p-3 rounded-xl mt-2 border-gray-300 shadow-md flex-col md:flex-row"
                  >
                    <figure className="bg-[#1313130d] rounded-xl md:w-[20%] w-full flex justify-center items-center p-6">
                      <img
                        className="md:w-[120px] md:h-[150px] w-[200px] h-[250px]"
                        src={book.image}
                        alt=""
                      />
                    </figure>

                    <div className="space-y-3 md:w-[75%] w-full">
                      <h1 className="text-2xl">{book.bookName}</h1>
                      <p className="font-medium text-gray-600">
                        By: {book.author}
                      </p>
                      {/*  */}
                      <div className="flex md:gap-3 gap-3 items-center ">
                        <span className="font-bold">Tag</span>
                        <div className="badge bg-[#23be0a0d] text-green-500">
                          #{book.tags[0]}
                        </div>
                        <div className="badge bg-[#23be0a0d] text-green-500">
                          #{book.tags[1]}
                        </div>

                        <span className="flex justify-center items-center text-sm">
                          <CiLocationOn /> Year of Publishing:  
                           {book.yearOfPublishing}
                        </span>
                      </div>
                      {/*  */}
                      <div className="flex gap-5 items-center border-b border-gray-200 pb-5">
                        <div className="flex gap-1 items-center">
                          <img className="w-4 h-4" src={publisherImg} alt="" />
                          <p className="text-sm">Publisher: {book.publisher}</p>
                        </div>
                        <div className="flex gap-1 items-center">
                          <img className="w-4 h-4" src={pagesImg} alt="" />
                          <p className="text-sm">Page: {book.totalPages}</p>
                        </div>
                      </div>
                      {/*  */}
                      <div className="flex items-center gap-2 text-sm">
                        <span className=" text-[#328eff] bg-[#328eff26] py-1 px-3 rounded-full">
                          category: {book.category}
                        </span>
                        <span className="bg-[#ffac3326] text-[#ffac33] py-1 px-3 rounded-full">
                          rating: {book.rating}
                        </span>
                        <a
                          
                          className="btn bg-[#23be0a] text-white rounded-full"
                        >
                          View Details
                        </a>
                      </div>
                      {/*  */}
                    </div>
                  </div>
                ))
              }
            </div>
          </TabPanel>

          <TabPanel>
            <div className="flex gap-8 flex-col">
              {
                // readList.map(book=> <Book key={book.bookId} book={book}></Book>)
                wishList.map((book) => (
                  <div
                    key={book.bookId}
                    className="flex gap-8 border p-3 rounded-xl mt-2 border-gray-300 shadow-md flex-col md:flex-row"
                  >
                    <figure className="bg-[#1313130d] rounded-xl md:w-[20%] w-full flex justify-center items-center p-6">
                      <img
                        className="md:w-[120px] md:h-[150px] w-[200px] h-[250px]"
                        src={book.image}
                        alt=""
                      />
                    </figure>

                    <div className="space-y-3 md:w-[75%] w-full">
                      <h1 className="text-2xl">{book.bookName}</h1>
                      <p className="font-medium text-gray-600">
                        By: {book.author}
                      </p>
                      {/*  */}
                      <div className="flex md:gap-3 gap-3 items-center ">
                        <span className="font-bold">Tag</span>
                        <div className="badge bg-[#23be0a0d] text-green-500">
                          #{book.tags[0]}
                        </div>
                        <div className="badge bg-[#23be0a0d] text-green-500">
                          #{book.tags[1]}
                        </div>

                        <span className="flex justify-center items-center text-sm">
                          <CiLocationOn /> Year of Publishing:  
                           {book.yearOfPublishing}
                        </span>
                      </div>
                      {/*  */}
                      <div className="flex gap-5 items-center border-b border-gray-200 pb-5">
                        <div className="flex gap-1 items-center">
                          <img className="w-4 h-4" src={publisherImg} alt="" />
                          <p className="text-sm">Publisher: {book.publisher}</p>
                        </div>
                        <div className="flex gap-1 items-center">
                          <img className="w-4 h-4" src={pagesImg} alt="" />
                          <p className="text-sm">Page: {book.totalPages}</p>
                        </div>
                      </div>
                      {/*  */}
                      <div className="flex items-center gap-2 text-sm">
                        <span className=" text-[#328eff] bg-[#328eff26] py-1 px-3 rounded-full">
                          category: {book.category}
                        </span>
                        <span className="bg-[#ffac3326] text-[#ffac33] py-1 px-3 rounded-full">
                          rating: {book.rating}
                        </span>
                        <a
                          
                          className="btn bg-[#23be0a] text-white rounded-full"
                        >
                          View Details
                        </a>
                      </div>
                      {/*  */}
                    </div>
                  </div>
                ))
              }
            </div>
          </TabPanel>
        </Tabs>
      </div>
    </>
  );
};

export default ListedBooks;
