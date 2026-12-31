import toast from "react-hot-toast";

const handleAddRemoveFriends = async (friendId) => {
    try {
      const payload = {
        friendId: friendId,
      };
  
      const response = await fetch("http://localhost:3000/api/add-remove-friends", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });
  
      const addremovedata = await response.json();
  
      console.log("addremovedata", addremovedata);
      
      if (response.ok) {
        toast.success(addremovedata.message || addremovedata.msg || "Success");
      } else {
        toast.error(addremovedata.msg || addremovedata.error || "Something went wrong");
      }
      return addremovedata;
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong");
    }
  };
  
  export default handleAddRemoveFriends;
