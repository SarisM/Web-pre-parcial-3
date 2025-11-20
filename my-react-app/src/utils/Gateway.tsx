export default function getAllCharacters() {
    return fetch('https://rickandmortyapi.com/api/character')
        .then(response => response.json())
        .then((data) => data.results.slice(0, 10))
        .catch(error => {
            console.error('Error fetching characters:', error);
            throw error;
        });
}