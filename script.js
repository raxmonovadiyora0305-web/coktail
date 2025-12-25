document.addEventListener("DOMContentLoaded", async function(e){
    const endpoints = [
        "https://www.thecocktaildb.com/api/json/v1/1/search.php?s=margarita",
        "https://www.thecocktaildb.com/api/json/v1/1/search.php?f=a",
        "https://www.thecocktaildb.com/api/json/v1/1/lookup.php?i=11007",
        "https://www.thecocktaildb.com/api/json/v1/1/popular.php",
        "https://www.thecocktaildb.com/api/json/v1/1/filter.php?i=Gin",
        "https://www.thecocktaildb.com/api/json/v1/1/filter.php?a=Alcoholic",
        "https://www.thecocktaildb.com/api/json/v1/1/filter.php?c=Cocktail"
    ];

    for (let endpoint of endpoints) {
        try {
            let response = await fetch(endpoint);
            let data = await response.json();
            
            if (data.drinks && Array.isArray(data.drinks)) {
                data.drinks.forEach(drink => {
                    let div = document.createElement("div");
                    div.classList.add("col-3", "mt-2");
                    div.innerHTML = `
                    <div class="card" style="width: 18rem;">
                        <img src="${drink.strDrinkThumb}" class="card-img-top" alt="${drink.strDrink}">
                        <div class="card-body">
                            <h5 class="card-title">${drink.strDrink}</h5>
                            <p class="card-text">${drink.strCategory || "Cocktail"}</p>
                        </div>
                    </div>
                    `;
                    document.querySelector(".row").append(div);
                });
            }
        } catch (error) {
            console.error("Error fetching from", endpoint, ":", error);
        }
    }
});





























document.getElementById('searchBtn').addEventListener('click', searchCocktails);

document.getElementById('searchInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        searchCocktails();
    }
});

async function searchCocktails() {
    let searchValue = document.getElementById('searchInput').value.trim();
    
    if (!searchValue) return;
    
    try {
        let response = await fetch(`https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${searchValue}`);
        let data = await response.json();
        
        displayResults(data.drinks);
    } catch (error) {
        console.error('Error:', error);
    }
}

function displayResults(drinks) {
    let resultsRow = document.getElementById('resultsRow');
    resultsRow.innerHTML = '';
    
    if (!drinks) {
        resultsRow.innerHTML = '<p class="text-center">No results found.</p>';
        return;
    }
    
    drinks.forEach(drink => {
        let col = document.createElement('div');
        col.className = 'col-md-3 col-sm-6 mb-3';
        
        col.innerHTML = `
            <div class="card">
                <img src="${drink.strDrinkThumb}" class="card-img-top" style="height: 200px; object-fit: cover;">
                <div class="card-body">
                    <h5 class="card-title">${drink.strDrink}</h5>
                    <p class="card-text">${drink.strCategory}</p>
                </div>
            </div>
        `;
        
        resultsRow.appendChild(col);
    });
}