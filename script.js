
const perfumes = [
  ["Dior","Sauvage","Мужские",850],
  ["Chanel","Coco Mademoiselle","Женские",950],
  ["Versace","Eros","Мужские",750],
  ["Gucci","Bloom","Женские",900],
  ["Armani","Acqua di Gio","Мужские",880],
  ["Yves Saint Laurent","Libre","Женские",920],
  ["Paco Rabanne","1 Million","Мужские",790],
  ["Lancôme","La Vie Est Belle","Женские",980],
  ["Tom Ford","Oud Wood","Унисекс",1500],
  ["Calvin Klein","CK One","Унисекс",650],
  ["Givenchy","Gentleman","Мужские",890],
  ["Burberry","Her","Женские",850],
  ["Hugo Boss","Bottled","Мужские",720],
  ["Dolce & Gabbana","Light Blue","Женские",800],
  ["Jean Paul Gaultier","Le Male","Мужские",950],
  ["Carolina Herrera","Good Girl","Женские",1100],
  ["Hermès","Terre d'Hermès","Мужские",1200],
  ["Prada","Paradoxe","Женские",1050],
  ["Montblanc","Explorer","Мужские",780],
  ["Valentino","Born in Roma","Женские",1150],
  ["Bvlgari","Man in Black","Мужские",1000],
  ["Chloé","Chloé Eau de Parfum","Женские",980],
  ["Issey Miyake","L'Eau d'Issey","Мужские",850],
  ["Kenzo","Flower","Женские",870],
  ["Azzaro","Wanted","Мужские",820],
  ["Mugler","Alien","Женские",1050],
  ["Lacoste","L.12.12 Blanc","Мужские",700],
  ["Narciso Rodriguez","For Her","Женские",990],
  ["Davidoff","Cool Water","Мужские",600],
  ["Elie Saab","Le Parfum","Женские",1150],
  ["Creed","Aventus","Мужские",2500],
  ["Maison Margiela","Replica","Унисекс",1800],
  ["Byredo","Gypsy Water","Унисекс",2100],
  ["Jo Malone","Wood Sage & Sea Salt","Унисекс",1700],
  ["Amouage","Interlude","Мужские",2800],
  ["Mancera","Cedrat Boise","Унисекс",1600],
  ["Montale","Intense Cafe","Унисекс",1450],
  ["Initio","Oud for Greatness","Унисекс",3000],
  ["Xerjoff","Naxos","Унисекс",3200],
  ["Parfums de Marly","Layton","Мужские",2900],
  ["Boucheron","Quatre","Женские",900],
  ["Bentley","For Men","Мужские",850],
  ["Jimmy Choo","I Want Choo","Женские",950],
  ["Coach","Floral","Женские",880],
  ["Moschino","Toy 2","Женские",920],
  ["Escada","Celebrate Now","Женские",780],
  ["Ralph Lauren","Polo Blue","Мужские",890],
  ["Abercrombie & Fitch","Fierce","Мужские",950],
  ["Ariana Grande","Cloud","Женские",750],
  ["Britney Spears","Fantasy","Женские",650],
  ["Shakira","Dance","Женские",600],
  ["Lalique","Encre Noire","Мужские",900],
  ["Mercedes-Benz","Club Black","Мужские",850],
  ["Ferrari","Black","Мужские",650],
  ["Jaguar","Classic Black","Мужские",620],
  ["Antonio Banderas","The Secret","Мужские",550],
  ["Roberto Cavalli","Paradiso","Женские",850],
  ["Salvatore Ferragamo","Signorina","Женские",950],
  ["Trussardi","Donna","Женские",900],
  ["Dsquared2","Wood","Мужские",850],
  ["Aigner","First Class","Мужские",950],
  ["Police","To Be","Мужские",650],
  ["Replay","Signature","Мужские",600],
  ["Benetton","Colors","Унисекс",550],
  ["Oriflame","Giordani Gold","Женские",650],
  ["Avon","Far Away","Женские",600],
  ["Mary Kay","Journey","Мужские",620],
  ["Yardley","English Rose","Женские",580],
  ["4711","Original Eau de Cologne","Унисекс",700],
  ["Acqua di Parma","Colonia","Мужские",1800],
  ["Penhaligon's","Halfeti","Унисекс",2600],
  ["Frederic Malle","Portrait of a Lady","Женские",3100],
  ["Serge Lutens","Chergui","Унисекс",1900],
  ["Diptyque","Philosykos","Унисекс",1750],
  ["L'Artisan Parfumeur","Mure et Musc","Унисекс",1650],
  ["Etat Libre d'Orange","You or Someone Like You","Унисекс",1550],
  ["The House of Oud","Dates Delight","Унисекс",2200],
  ["Memo Paris","Irish Leather","Унисекс",2300],
  ["Kilian","Angels' Share","Унисекс",2700],
  ["Roja","Elysium","Мужские",3500],
  ["Clive Christian","No. 1","Унисекс",4000],
  ["Bond No. 9","New York Oud","Унисекс",2800],
  ["Ormonde Jayne","Ormonde Woman","Женские",1900],
  ["Tiziana Terenzi","Kirke","Унисекс",2100],
  ["Matiere Premiere","Radical Rose","Унисекс",2000],
  ["Essential Parfums","Bois Imperial","Унисекс",1300],
  ["Juliette Has a Gun","Not a Perfume","Унисекс",1400],
  ["Clean Reserve","Skin","Унисекс",1250],
  ["Philosophy","Amazing Grace","Женские",1100],
  ["Elizabeth Arden","Green Tea","Женские",600],
  ["Clinique","Happy","Женские",950],
  ["Estee Lauder","Beautiful","Женские",1200],
  ["Shiseido","Zen","Женские",1100],
  ["Guerlain","Shalimar","Женские",1400],
  ["Jean Patou","Joy","Женские",1800],
  ["Oscar de la Renta","Bella Blanca","Женские",850],
  ["Tous","LoveMe","Женские",950],
  ["MCM","Eau de Parfum","Унисекс",1300],
  ["Rochas","Moustache","Мужские",900],
  ["Loewe","001 Man","Мужские",1500],
  ["Maison Francis Kurkdjian","Baccarat Rouge 540","Унисекс",3500]
];

const images = [
  "photo-1541643600914-78b084683601",
  "photo-1594035910387-fea47794261f",
  "photo-1592945403244-b3fbafd7f539",
  "photo-1595425970377-c9703cf48b6d",
  "photo-1590736969955-71cc94901144",
  "photo-1590156206657-aec7b1d8b2d8",
  "photo-1598440947619-2c35fc9aa908",
  "photo-1594035910387-fea47794261f"
];

let cart = 0;

const productsList = document.getElementById("products-list");
const search = document.getElementById("search");
const category = document.getElementById("category");
const sort = document.getElementById("sort");

function displayProducts() {
  let filtered = perfumes.filter(p => {
    const matchesSearch = (p[0] + " " + p[1])
      .toLowerCase()
      .includes(search.value.toLowerCase());

    const matchesCategory =
      category.value === "Все" || p[2] === category.value;

    return matchesSearch && matchesCategory;
  });

  if (sort.value === "low") {
    filtered.sort((a,b) => a[3] - b[3]);
  }

  if (sort.value === "high") {
    filtered.sort((a,b) => b[3] - a[3]);
  }

  productsList.innerHTML = filtered.map((p, index) => `
    <article class="product">
      <img src="https://images.unsplash.com/${images[index % images.length]}?auto=format&fit=crop&w=600&q=80" alt="${p[1]}">
      <div class="product-info">
        <p class="brand">${p[0]}</p>
        <h3>${p[1]}</h3>
        <p>${p[2]}</p>
        <div class="price">${p[3]} сомони</div>
        <button onclick="addToCart()">Добавить в корзину</button>
      </div>
    </article>
  `).join("");

  if (filtered.length === 0) {
    productsList.innerHTML = "<p>Ничего не найдено.</p>";
  }
}

function addToCart() {
  cart++;
  document.getElementById("cart-count").textContent = cart;
  alert("Товар добавлен в корзину!");
}

search.addEventListener("input", displayProducts);
category.addEventListener("change", displayProducts);
sort.addEventListener("change", displayProducts);

displayProducts();
