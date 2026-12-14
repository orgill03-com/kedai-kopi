const WHATSAPP_TOKO="6282195501569"; // Ganti dengan nomor toko, format 62 tanpa 0 di depan.
const products=[
{id:1,name:"Kopi Arabika",cat:"Kopi",price:75000,img:"https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=700&q=85"},
{id:2,name:"Kopi Robusta",cat:"Kopi",price:55000,img:"https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=700&q=85"},
{id:3,name:"Roti Cokelat",cat:"Makanan",price:15000,img:"https://images.unsplash.com/photo-1608198093002-ad4e005484b5?w=700&q=85"},
{id:4,name:"Kue Premium",cat:"Makanan",price:25000,img:"https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=700&q=85"},
{id:5,name:"Es Kopi Susu",cat:"Minuman",price:18000,img:"https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=700&q=85"},
{id:6,name:"Teh Premium",cat:"Minuman",price:20000,img:"https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=700&q=85"},
{id:7,name:"Gelas Kopi",cat:"Aksesoris",price:35000,img:"https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=700&q=85"},
{id:8,name:"Tumbler",cat:"Aksesoris",price:45000,img:"https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=700&q=85"}];
let cart=[];try{cart=JSON.parse(localStorage.getItem("orgill_cart"))||[]}catch{cart=[]}
const rupiah=n=>new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}).format(n);
function showProducts(){let q=document.getElementById("search").value.toLowerCase(),c=document.getElementById("category").value;let a=products.filter(p=>(p.name.toLowerCase().includes(q)||p.cat.toLowerCase().includes(q))&&(c==="Semua"||p.cat===c));document.getElementById("products").innerHTML=a.length?a.map(p=>`<article class="card"><img src="${p.img}" alt="${p.name}" loading="lazy" onerror="this.src='https://placehold.co/600x400/253246/ffffff?text=Produk'"><div class="info"><span class="cat">${p.cat}</span><h3>${p.name}</h3><p class="price">${rupiah(p.price)}</p><button class="add" onclick="add(${p.id})">+ Tambah ke keranjang</button></div></article>`).join(""):'<p class="muted">Produk tidak ditemukan.</p>'}
function save(){localStorage.setItem("orgill_cart",JSON.stringify(cart));showCart()}
function add(id){let x=cart.find(p=>p.id===id);if(x)x.qty++;else cart.push({...products.find(p=>p.id===id),qty:1});save();openCart()}
function qty(id,d){let x=cart.find(p=>p.id===id);if(!x)return;x.qty+=d;if(x.qty<1)cart=cart.filter(p=>p.id!==id);save()}
function removeProduct(id){cart=cart.filter(p=>p.id!==id);save()}
function showCart(){document.getElementById("count").textContent=cart.reduce((s,p)=>s+p.qty,0);document.getElementById("total").textContent=rupiah(cart.reduce((s,p)=>s+p.price*p.qty,0));document.getElementById("items").innerHTML=cart.length?cart.map(p=>`<div class="row"><div><b>${p.name}</b><small>${rupiah(p.price)} × ${p.qty}</small><button class="remove" onclick="removeProduct(${p.id})">Hapus</button></div><div class="qty"><button onclick="qty(${p.id},-1)">−</button>${p.qty}<button onclick="qty(${p.id},1)">+</button></div></div>`).join(""):'<p class="empty">Keranjang masih kosong. Pilih produk dari katalog.</p>'}
function openCart(){document.getElementById("drawer").classList.add("open");document.getElementById("shade").classList.add("show")}
function closeCart(){document.getElementById("drawer").classList.remove("open");document.getElementById("shade").classList.remove("show")}
function validWA(){return /^628\\d{8,13}$/.test(WHATSAPP_TOKO)}
function validWA() {
  const nomor = String(WHATSAPP_TOKO).trim();
  return /^628\d{7,12}$/.test(nomor);
}

function contact() {
  if (!validWA()) {
    alert(
      "Nomor WhatsApp toko belum benar. Silakan periksa nomor di script.js.",
    );
    return;
  }

  const pesan =
    "Halo Admin Orgill'03.com - Toko kedai kopi saya ingin bertanya tentang produk yang tersedia. Mohon informasi harga dan cara pemesanan. Terima kasih.";

  const link =
    "https://wa.me/" + WHATSAPP_TOKO + "?text=" + encodeURIComponent(pesan);

  window.open(link, "_blank");
}
document.getElementById("search").addEventListener("input",showProducts);document.getElementById("category").addEventListener("change",showProducts);
document.getElementById("open-cart").onclick=openCart;document.getElementById("close-cart").onclick=closeCart;document.getElementById("shade").onclick=closeCart;
document.getElementById("menu").onclick=()=>document.getElementById("nav").classList.toggle("show");document.querySelectorAll("#nav a").forEach(a=>a.onclick=()=>document.getElementById("nav").classList.remove("show"));
document.getElementById("whatsapp").onclick=contact;
document.getElementById("checkout").onclick=()=>{if(!cart.length){alert("Keranjang masih kosong.");return}closeCart();document.getElementById("modal").classList.add("show")};
document.getElementById("close-modal").onclick=()=>document.getElementById("modal").classList.remove("show");
document.getElementById("form").onsubmit=e=>{e.preventDefault();if(!validWA()){alert("Atur nomor WhatsApp toko pada script.js.");return}let n=document.getElementById("name").value.trim(),ph=document.getElementById("phone").value.trim(),ad=document.getElementById("address").value.trim(),note=document.getElementById("note").value.trim();if(!n||!ph||!ad)return;let total=cart.reduce((s,p)=>s+p.price*p.qty,0),msg="PESANAN ORGILL'03.COM - TOKO KEDAI KOPI\\n\\n"+`Nama: ${n}\\nWhatsApp: ${ph}\\nAlamat: ${ad}\\n\\nPRODUK:\\n`;cart.forEach(p=>msg+=`- ${p.name} x ${p.qty}: ${rupiah(p.price*p.qty)}\\n`);msg+=`\\nTOTAL: ${rupiah(total)}\\nCatatan: ${note||"-"}\\nMohon konfirmasi ketersediaan dan ongkos kirim.`;window.open("https://wa.me/"+WHATSAPP_TOKO+"?text="+encodeURIComponent(msg),"_blank","noopener");cart=[];save();e.target.reset();document.getElementById("modal").classList.remove("show")};
showProducts();showCart();