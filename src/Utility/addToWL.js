// import { toast, ToastContainer } from "react-toastify";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
const MySwal = withReactContent(Swal);

const getStoredWL = () => {
  const storedWL = localStorage.getItem("wishList");
  if (storedWL) {
    const parsedData = JSON.parse(storedWL);
    return parsedData;
  } else {
    return [];
  }
};
const addWlToDB = (id) => {
  const storedData = getStoredWL();
  if (storedData.includes(id)) {
      Swal.fire({
          icon: "warning",
          title: "Already Added!",
          text: "This book is already in your Wish List.",
        });
    // toast("❌This Data already Exists in WishList");
  } else {
    storedData.push(id);
    Swal.fire({
          icon: "success",
          title: "Successfully Added!",
          text: "Book added to your Wish List successfully.",
        });
    // toast("✅Successfully Mark as read in WishList");
  }
  const stringifyData = JSON.stringify(storedData);
  localStorage.setItem("wishList", stringifyData);
};

export { addWlToDB, getStoredWL };
