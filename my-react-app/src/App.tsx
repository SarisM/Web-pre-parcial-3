import { Route, Routes } from "react-router-dom";
import { useSelector, useDispatch} from 'react-redux';
import "./App.css";
import { toggleUserType } from "./store/authSlice.ts";
import type { RootState } from "./store/store.ts";
import { Link } from "react-router-dom";

import CharacterList from "./views/CharacterList.tsx";
import {CreateCharacter} from "./views/CreateCharacter.tsx";
import {EditCharacter} from "./views/EditCharacterForm.tsx";

function App () {
  const dispatch = useDispatch();
  const userType = useSelector((state: RootState) => state.auth.userType);

  const handleToggleUserType = () => {
    dispatch(toggleUserType());
  }
  
  return (
  <>
    <div>
      <button onClick={handleToggleUserType}>
        Switch to {userType === "admin" ? "user" : "admin"} mode
      </button>
      <p>Current user type: {userType}</p>
    </div>
    <Link to="/"> go to Home</Link>
    <Routes>
      <Route index element={<CharacterList />} />
      <Route path="/create" element={<CreateCharacter />} />
      <Route path="/edit/:id" element={<EditCharacter />} />
    </Routes>
  </>
  )
}

export default App;
