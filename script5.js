// ================= PRODUCT DATA =================
let products = [
    {id:1, name:"Laptop", category:"electronics", price:800, image:"https://picsum.photos/300?1"},
    {id:2, name:"Headphones", category:"electronics", price:150, image:"https://picsum.photos/300?2"},
    {id:3, name:"T-Shirt", category:"fashion", price:30, image:"https://picsum.photos/300?3"},
    {id:4, name:"Shoes", category:"fashion", price:90, image:"https://picsum.photos/300?4"}
];

let cart = [];

// ================= DISPLAY PRODUCTS =================
function displayProducts(data){
    const container = document.getElementById("productContainer");
    container.innerHTML = "";

    data.forEach(product=>{
        const div = document.createElement("div");
        div.classList.add("product-card");

        div.innerHTML = `
            <img src="${product.image}" loading="lazy">
            <h3>${product.name}</h3>
            <p>Category: ${product.category}</p>
            <p>Price: $${product.price}</p>
            <button onclick="addToCart(${product.id})">Add to Cart</button>
        `;

        container.appendChild(div);
    });
}

// ================= SEARCH =================
function searchProducts(){
    let value = document.getElementById("searchInput").value.toLowerCase();
    let filtered = products.filter(p=>p.name.toLowerCase().includes(value));
    displayProducts(filtered);
}

// ================= FILTER =================
function filterProducts(){
    let category = document.getElementById("categoryFilter").value;
    if(category === "all"){
        displayProducts(products);
    } else {
        let filtered = products.filter(p=>p.category === category);
        displayProducts(filtered);
    }
}

// ================= SORT =================
function sortProducts(){
    let option = document.getElementById("sortFilter").value;
    let sorted = [...products];

    if(option === "low"){
        sorted.sort((a,b)=>a.price-b.price);
    } else if(option === "high"){
        sorted.sort((a,b)=>b.price-a.price);
    }

    displayProducts(sorted);
}

// ================= CART =================
function addToCart(id){
    let product = products.find(p=>p.id===id);
    cart.push(product);
    updateCart();
}

function updateCart(){
    let cartList = document.getElementById("cartList");
    let total = 0;
    cartList.innerHTML = "";

    cart.forEach(item=>{
        total += item.price;
        let li = document.createElement("li");
        li.textContent = item.name + " - $" + item.price;
        cartList.appendChild(li);
    });

    document.getElementById("totalPrice").textContent = "Total: $" + total;
}

// ================= NOTES (LOCAL STORAGE) =================
document.addEventListener("DOMContentLoaded", ()=>{
    displayProducts(products);
    loadNotes();
});

function addNote(){
    let input = document.getElementById("noteInput");
    let note = input.value.trim();
    if(note === "") return;

    let notes = JSON.parse(localStorage.getItem("notes")) || [];
    notes.push(note);
    localStorage.setItem("notes", JSON.stringify(notes));

    input.value="";
    loadNotes();
}

function loadNotes(){
    let noteList = document.getElementById("noteList");
    noteList.innerHTML="";
    let notes = JSON.parse(localStorage.getItem("notes")) || [];

    notes.forEach((note,index)=>{
        let li=document.createElement("li");
        li.textContent=note;

        let btn=document.createElement("button");
        btn.textContent="Delete";
        btn.onclick=function(){
            deleteNote(index);
        };

        li.appendChild(btn);
        noteList.appendChild(li);
    });
}

function deleteNote(index){
    let notes = JSON.parse(localStorage.getItem("notes"));
    notes.splice(index,1);
    localStorage.setItem("notes",JSON.stringify(notes));
    loadNotes();
}

// ================= CONTACT FORM =================
document.getElementById("contactForm").addEventListener("submit", function(e){
    e.preventDefault();

    let name=document.getElementById("name").value;
    let email=document.getElementById("email").value;
    let message=document.getElementById("message").value;

    if(name===""||email===""||message===""){
        document.getElementById("formMessage").textContent="Please fill all fields.";
        return;
    }

    document.getElementById("formMessage").textContent="Message sent successfully!";
    this.reset();
});

// ================= DARK MODE =================
document.getElementById("themeToggle").addEventListener("click", ()=>{
    document.body.classList.toggle("dark-mode");
});