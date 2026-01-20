function addItem() {
    const tbody = document.getElementById("itemsBody");
    const row = document.createElement("tr");
  
    row.innerHTML = `
      <td><input type="text" placeholder="Item name" /></td>
      <td><input type="number" class="qty" value="1" min="1" onchange="updateTotals()" /></td>
      <td><input type="number" class="price" value="0" min="0" onchange="updateTotals()" /></td>
      <td class="itemTotal">0.00</td>
      <td><button onclick="this.closest('tr').remove(); updateTotals()">🗑️</button></td>
    `;
  
    tbody.appendChild(row);
    updateTotals();
  }
  
  function updateTotals() {
    const rows = document.querySelectorAll("#itemsBody tr");
    let subtotal = 0;
  
    rows.forEach(row => {
      const qty = parseFloat(row.querySelector(".qty").value) || 0;
      const price = parseFloat(row.querySelector(".price").value) || 0;
      const total = qty * price;
      row.querySelector(".itemTotal").textContent = total.toFixed(2);
      subtotal += total;
    });
  
    const taxRate = parseFloat(document.getElementById("taxRate").value) || 0;
    const discount = parseFloat(document.getElementById("discount").value) || 0;
    const taxAmount = subtotal * (taxRate / 100);
    const grandTotal = subtotal + taxAmount - discount;
  
    document.getElementById("subtotal").textContent = subtotal.toFixed(2);
    document.getElementById("taxAmount").textContent = taxAmount.toFixed(2);
    document.getElementById("discountAmount").textContent = discount.toFixed(2);
    document.getElementById("grandTotal").textContent = grandTotal.toFixed(2);
  }
  
  function loadLogo(event) {
    const logo = document.getElementById("companyLogo");
    logo.src = URL.createObjectURL(event.target.files[0]);
    logo.style.display = "block";
  }
  
  async function downloadPDF() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
  
    const invoice = document.querySelector('.invoice');
    const canvas = await html2canvas(invoice);
    const imgData = canvas.toDataURL('image/png');
    doc.addImage(imgData, 'PNG', 10, 10, 190, 0);
    doc.save('invoice.pdf');
  }
  
  // Add a default row
  addItem();
  