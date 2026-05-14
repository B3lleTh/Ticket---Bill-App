let itemID = 0;
function addNewItem() {
  itemID++;
  const list = document.getElementById("items-editor-list");
  const div = document.createElement("div");
  div.className = "product-card";
  div.id = `item-node-${itemID}`;
  div.innerHTML = `
            <div class="field"><label>Description</label><input type="text" class="data-name" placeholder="Name" oninput="render()"></div>
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">
                <div class="field"><label>Qty</label><input type="number" class="data-qty" value="1" oninput="render()"></div>
                <div class="field"><label>Price</label><input type="number" class="data-price" value="0" oninput="render()"></div>
            </div>
            <button class="delete-btn" onclick="deleteItem(${itemID})">Remove Item</button>
        `;
  list.appendChild(div);
  render();
}

function deleteItem(id) {
  document.getElementById(`item-node-${id}`).remove();
  render();
}

function render() {
  document.getElementById("out-brand").innerText =
    document.getElementById("in-brand").value;
  document.getElementById("out-client").innerText = document
    .getElementById("in-client")
    .value.toUpperCase();
  document.getElementById("out-date").innerText = new Date().toLocaleDateString(
    "es-MX",
  );

  const names = document.querySelectorAll(".data-name");
  const qties = document.querySelectorAll(".data-qty");
  const prices = document.querySelectorAll(".data-price");
  const tableBody = document.getElementById("out-rows");

  let sub = 0;
  tableBody.innerHTML = "";
  names.forEach((el, i) => {
    const n = el.value || "Producto";
    const q = parseFloat(qties[i].value) || 0;
    const p = parseFloat(prices[i].value) || 0;
    const imp = q * p;
    sub += imp;
    tableBody.innerHTML += `<tr><td>${n}</td><td class="col-qty">${q}</td><td class="col-price">$${p.toFixed(2)}</td><td class="col-total">$${imp.toFixed(2)}</td></tr>`;
  });

  const disc = parseFloat(document.getElementById("in-discount").value) || 0;
  const ship = parseFloat(document.getElementById("in-shipping").value) || 0;
  const final = sub - disc + ship;

  document.getElementById("out-sub").innerText = `$${sub.toFixed(2)}`;
  document.getElementById("out-desc").innerText = `$${disc.toFixed(2)}`;
  const shipRow = document.getElementById("out-shipping-row");
  if (ship > 0) {
    shipRow.style.display = "flex";
    document.getElementById("out-extra").innerText = `$${ship.toFixed(2)}`;
  } else {
    shipRow.style.display = "none";
  }
  document.getElementById("out-total").innerText = `$${final.toFixed(2)}`;
}

function updateQR() {
  const url = document.getElementById("in-qr-url").value;
  const container = document.getElementById("qr-wrap");
  container.innerHTML = "";
  new QRCode(container, {
    text: url,
    width: 140,
    height: 140,
    colorDark: "#000",
    colorLight: "#fff",
    correctLevel: QRCode.CorrectLevel.H,
  });
}

function processLogo(e) {
  const out = document.getElementById("logo-preview");
  out.src = URL.createObjectURL(e.target.files[0]);
  out.style.display = "block";
  document.getElementById("out-brand").style.fontSize = "28px";
}

function exportInvoice() {
  const element = document.getElementById("invoice-paper");
  html2pdf()
    .set({
      margin: 0,
      filename: `Factura_${document.getElementById("in-client").value}.pdf`,
      image: { type: "jpeg", quality: 1 },
      html2canvas: { scale: 3, useCORS: true },
      jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
    })
    .from(element)
    .save();
}

window.onload = () => {
  addNewItem();
  updateQR();
  render();
};