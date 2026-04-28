const qtyInputs = document.querySelectorAll(".qty");
const rateInputs = document.querySelectorAll(".rate");

function calculateInvoice() {
    let subtotal = 0;

    const rows = document.querySelectorAll("tbody tr");

    rows.forEach(row => {
        const qty = Number(row.querySelector(".qty").value);
        const rate = Number(row.querySelector(".rate").value);
        const amount = qty * rate;

        row.querySelector(".amount").textContent = "$" + amount.toFixed(2);
        subtotal += amount;
    });

    const tax = subtotal * 0.08875;
    const total = subtotal + tax;

    document.getElementById("subtotal").textContent = "$" + subtotal.toFixed(2);
    document.getElementById("tax").textContent = "$" + tax.toFixed(2);
    document.getElementById("total").textContent = "$" + total.toFixed(2);
}

qtyInputs.forEach(input => {
    input.addEventListener("input", calculateInvoice);
});

rateInputs.forEach(input => {
    input.addEventListener("input", calculateInvoice);
});

calculateInvoice();