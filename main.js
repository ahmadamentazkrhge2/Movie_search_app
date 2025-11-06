const movieInput=document.getElementById("movieInput")
const api_key=`dc516557`
const searchBtn=document.getElementById("searchBtn")
const movieResult=document.getElementById("movieResult")
const MOVIE_NAME="the karate kid"
searchBtn.addEventListener("click",(e)=>{
    const movieName=movieInput.value.trim()
    if(!movieName){
        alert("Enter a valid film")
        return
    }
    fetch(`https://www.omdbapi.com/?apikey=${api_key}&t=${encodeURIComponent(movieName)}`)
    .then(res=>res.json())
    .then(data=>{
           movieResult.innerHTML = ""
            if (data.Response === "True") {
        const div=document.createElement("div")
        const img=document.createElement("img")
        img.src = data.Poster !== "N/A" ? data.Poster : "https://via.placeholder.com/200x300?text=No+Image";

        const h1=document.createElement("h1")
        h1.textContent=`Title : ${data.Title}`
        const p=document.createElement("p")
        p.textContent=`Year : ${data.Year}`
        const p1=document.createElement("p")
        p1.textContent=`Runtime : ${data.Runtime}`
       const p2=document.createElement("p")
        p2.textContent=`Writer : ${data.Writer}`
         div.append(img,h1,p,p1,p2)
         movieResult.appendChild(div)}
         else{
              movieResult.innerHTML = `<p>Movie not found!</p>`
         }
        // console.log(data.Title)
        // console.log(data.Year)
        // console.log(data.Runtime)
        // console.log(data.Writer)
        movieInput.value=""
    })
    .catch(error=>console.error(error))

})

movieInput.addEventListener("keyup", (e) => {
  if (e.key === "Enter") searchBtn.click();
});