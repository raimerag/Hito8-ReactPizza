import { UserContext } from "../Context/UserContext";
import { useContext } from "react";

const Profile = () => {
  const { userEmail, handleLogout } = useContext(UserContext);
  return (
    <>
      <div className="text-black flex justify-center m-12 text-center">
        <div>
          <h4>¡Hola! {userEmail}</h4>

          <button className="btn btn-neutral mt-4" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>
    </>
  );
};

export default Profile;
