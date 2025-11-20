import { useDispatch, useSelector } from "react-redux";
import CharacterForm from "../components/Form"
import { useNavigate, useParams } from "react-router-dom";
import type { RootState } from "../store/store.ts";
import { editCharacter } from "../store/characterSlice.ts";
import type { Character } from "../types/types";

export const EditCharacter = () => {

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { id } = useParams<{ id: string}>();

    const character = useSelector((state: RootState) => state.characters.characters.find((character: Character) => character.id === Number(id)))

    if(!character){
        return <div>Character not found</div>
    }

    const handleSubmit = (values:{name: string, status: string, species: string}) => {
        const updated: Character = {
            ...character,
            ...values,
        }

        dispatch(editCharacter(updated))
        navigate("/")
    }

  return (
    <div>
        <h1>Edit Character</h1>
        <CharacterForm initialValues={character} onSubmit={handleSubmit} />
    </div>
  )
}