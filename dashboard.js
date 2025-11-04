// welcome to chaos central 😈💕 where shopkeepers slay and products obey

const mainContent = document.getElementById('main-content');
const links = document.querySelectorAll('.nav-link');

// ok babes, we're making the nav actually work now 😌
links.forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();

    links.forEach(l => l.classList.remove('active'));
    this.classList.add('active');

    const page = this.getAttribute('data-page');
    loadPage(page);
  });
});

// this bad boy controls the whole vibe 🧚‍♀️
function loadPage(page) {
  switch (page) {
    case 'dashboard':
      mainContent.innerHTML = `
        <div class="card">
          <h3>Heyyy boss witch 🧙‍♀️✨</h3>
          <p>You're on the throne now. Monitor your shop empire here 💄</p>
        </div>
      `;
      break;

    case 'products':
      const products = JSON.parse(localStorage.getItem('products')) || [];
      if (products.length === 0) {
        mainContent.innerHTML = `
          <div class="card">
            <h3>Oopsies no products yet 🫠</h3>
            <p>Add some sparkle to your shop, babes ✨</p>
          </div>
        `;
      } else {
        let cards = products.map(prod => `
          <div class="card sparkle">
            <h3>${prod.title}</h3>
            <img src="${prod.image}" alt="${prod.title}" style="width:100px;border-radius:10px;margin-bottom:10px;">
            <p><strong>₹${prod.price}</strong></p>
            <p><small>${prod.description}</small></p>
            <p>Qty: ${prod.quantity}</p>
          </div>
        `).join('');
        mainContent.innerHTML = cards;
      }
      break;

    case 'add-product':
      mainContent.innerHTML = `
        <div class="card">
          <h3>Add a lil product magic 🧃</h3>
          <form id="addProductForm">
            <input type="text" placeholder="Product name duh" id="title" required /><br><br>
            <input type="text" placeholder="Price like ₹999" id="price" required /><br><br>
            <textarea placeholder="Describe your fabulous item" id="desc" required></textarea><br><br>
            <input type="text" placeholder="Image URL (make it aesthetic pls)" id="image" required /><br><br>
            <input type="number" placeholder="How many u got?" id="qty" required /><br><br>
            <button type="submit" class="create-btn">✨ Add Product ✨</button>
          </form>
        </div>
      `;

      document.getElementById('addProductForm').addEventListener('submit', function (e) {
        e.preventDefault();
        const title = document.getElementById('title').value;
        const price = document.getElementById('price').value;
        const desc = document.getElementById('desc').value;
        const image = document.getElementById('image').value;
        const qty = document.getElementById('qty').value;

        const product = { title, price, description: desc, image, quantity: qty };
        let existing = JSON.parse(localStorage.getItem('products')) || [];
        existing.push(product);
        localStorage.setItem('products', JSON.stringify(existing));

        alert('Yayyy product added! You’re unstoppable 💅');
        loadPage('products');
      });
      break;

    default:
      mainContent.innerHTML = `<div class="card"><h3>Oopsie page not found </h3></div>`;
  }
}

// show dashboard by default when queen arrives 👑
loadPage('dashboard');
