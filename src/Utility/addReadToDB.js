// import { toast} from "react-toastify";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
const MySwal = withReactContent(Swal);

const getStoredBook = () => {
  const storedBookData = localStorage.getItem("readList");
  if (storedBookData) {
    const storedData = JSON.parse(storedBookData);
    return storedData;
  } else {
    return [];
  }
};
const addReadToDB = (id) => {
  const storedBookData = getStoredBook();
  if (storedBookData.includes(id)) {
    Swal.fire({
      icon: "warning",
      title: "Already Added!",
      text: "This book is already in your Read List.",
    });
    // toast("❌This data already exists in ReadList");
  } else {
    storedBookData.push(id);
    Swal.fire({
      icon: "success",
      title: "Successfully Added!",
      text: "Book added to your Read List successfully.",
    });
    // toast("✅Successfully Mark as read in ReadList");
  }
  const data = JSON.stringify(storedBookData);
  localStorage.setItem("readList", data);
};
export { addReadToDB, getStoredBook };
