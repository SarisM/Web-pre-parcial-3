import { createSlice } from "@reduxjs/toolkit";
import type { Character } from "../types/types";
import type { PayloadAction } from "@reduxjs/toolkit";

interface CharacterState {
    characters: Character[];
    searchTerm: string;
}

const initialState: CharacterState = {
    characters: [],
    searchTerm: ""
};

const characterSlice = createSlice({
    name: 'characters',
    initialState,
    reducers: {
      setCharacters: (state, action: PayloadAction<Character[]>) => {
        state.characters = action.payload
      },
      addCharacter: (state, action: PayloadAction<Character>) => {
        state.characters.push(action.payload)
      },
      editCharacter: (state, action: PayloadAction<Character>) => {
        const index = state.characters.findIndex(characters => characters.id === action.payload.id)
        if (index !== -1) {
          state.characters[index] = action.payload
        }
      },
      deleteCharacter: (state, action: PayloadAction<number>) => {
        state.characters = state.characters.filter(character => character.id !== action.payload)
      },
      setSearchTerm: (state, action: PayloadAction<string>) => {
        state.searchTerm = action.payload;
    }
    
    }
  })

export const { setCharacters, addCharacter, editCharacter, deleteCharacter, setSearchTerm } = characterSlice.actions;
export default characterSlice.reducer;