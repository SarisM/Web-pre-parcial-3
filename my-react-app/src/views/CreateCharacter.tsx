import { useDispatch } from "react-redux"
import CharacterForm from "../components/Form.tsx"
import { useNavigate } from "react-router-dom";
import { addCharacter } from "../store/characterSlice.ts";

export const CreateCharacter = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate()

    const handleSubmit = (values: { name: string, status: string, species: string}) => {
        const newCharacter = {
            id: Date.now(),
            name: values.name,
            status: values.status,
            species: values.species,
            isLocal: true
        }
        dispatch(addCharacter(newCharacter))
        navigate("/")
    } 

  return (
    <div>
        <h1>Create Character</h1>
        <CharacterForm onSubmit={handleSubmit} />
    </div>
  )
}