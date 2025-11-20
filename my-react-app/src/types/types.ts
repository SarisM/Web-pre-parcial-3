export type UserType = "admin" | "user";

export interface Character {
    id: number
    name: string
    status: string
    species: string
    image?: string
}
