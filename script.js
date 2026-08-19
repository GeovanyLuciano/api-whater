const apiKey = "SUA_KEY";

async function filmdadta() {
  try {
    const response = await fetch(
      `https://api.themoviedb.org/3/search/movie?api_key=${apiKey}&query=avatar`,
    );
    if (!response.ok) {
      throw new Error("Erro ao buscar dados do filme");
    }
    const dataFilm = await response.json();
    console.log(dataFilm);
  } catch (error) {
    console.error("Erro ao buscar dados do filme:", error);
  }
  
}
filmdadta();
