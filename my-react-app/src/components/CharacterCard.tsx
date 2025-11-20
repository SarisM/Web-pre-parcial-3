import type { Character } from "../types/types";

interface CharacterCardProps{
    character: Character;
    isAdmin: boolean;
    onEdit: () => void;
    onDelete: () => void;
}

const CharacterCard: React.FC<CharacterCardProps> = ({ character, isAdmin, onEdit, onDelete }) => {
    return(
        <div>
            <img src={character.image} alt={character.name} />
            <h2>{character.name}</h2>
            <p>Status: {character.status}</p>
            <p>Species: {character.species}</p>
            {isAdmin && (
                <div>
                    <button onClick={onEdit}>Edit</button>
                    <button onClick={onDelete}>Delete</button>
                </div>
            )}
        </div>
    )
}

export default CharacterCard;
