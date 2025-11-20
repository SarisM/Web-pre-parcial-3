import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { deleteCharacter, setCharacters, setSearchTerm } from "../store/characterSlice.ts";
import type { Character } from "../types/types";
import { useNavigate } from "react-router-dom";
import SearchInput from "../components/searchInput.tsx";
import CharacterCard from "../components/CharacterCard";
import type { AppDispatch, RootState } from "../store/store";
import getAllCharacters from "../utils/Gateway.tsx";

const CharacterList: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { characters, searchTerm } = useSelector(
    (state: RootState) => state.characters
  );
  const userType = useSelector((state: RootState) => state.auth.userType);
  const isAdmin = userType === "admin";

  useEffect(() => {
    if (characters.length === 0) {
      setLoading(true);

      getAllCharacters()
        .then((apiCharacters) => {
          const mapped: Character[] = apiCharacters.map((character: Character) => ({
            id: character.id,
            name: character.name,
            status: character.status,
            species: character.species,
            image: character.image,
            isLocal: false,
          }));

          dispatch(setCharacters(mapped));
        })
        .catch(() => setError("Error al cargar personajes"))
        .finally(() => setLoading(false));
    }
  }, [dispatch, characters.length]);

  const filtered = characters.filter((character) =>
    character.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ padding: "1rem" }}>
      <h1>Personajes Rick & Morty</h1>

      <SearchInput
        value={searchTerm}
        onChange={(value) => dispatch(setSearchTerm(value))}
      />

      {isAdmin && (
        <div style={{ marginBottom: "1rem" }}>
          <button onClick={() => navigate("/create")}>Crear personaje</button>
        </div>
      )}

      {loading && <p>Cargando...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      <div
        style={{
          display: "grid",
          gap: "1rem",
          gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
        }}
      >
        {filtered.map((character: Character) => (
          <CharacterCard
            key={character.id}
            character={character}
            isAdmin={isAdmin}
            onEdit={() => navigate(`/edit/${character.id}`)}
            onDelete={() => dispatch(deleteCharacter(character.id))}
          />
        ))}
      </div>
    </div>
  );
};

export default CharacterList;
