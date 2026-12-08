
// Sales Order JSON Data

let aSalesOrders = [
    {
        SalesOrder: "SO1001",
        CustomerId: "C1001",
        CustomerName: "ABC Technologies",
        OrderDate: "2026-12-01",
        Material: "Laptop",
        Quantity: 5,
        UnitPrice: 55000,
        Status: "Pending"
    },
    // Added by Prabhu
    {
        SalesOrder: "SO1002",
        CustomerId: "C1002",
        CustomerName: "Global Solutions",
        OrderDate: "2026-12-02",
        Material: "Monitor",
        Quantity: 10,
        UnitPrice: 12000,
        Status: "Processing"
    },
    {
        SalesOrder: "SO1003",
        CustomerId: "C1003",
        CustomerName: "Tech World",
        OrderDate: "2026-12-03",
        Material: "Keyboard",
        Quantity: 20,
        UnitPrice: 1500,
        Status: "Delivered"
    },
    {
        SalesOrder: "SO1004",
        CustomerId: "C1004",
        CustomerName: "Smart Systems",
        OrderDate: "2026-12-04",
        Material: "Mouse",
        Quantity: 15,
        UnitPrice: 800,
        Status: "Cancelled"
    },
    {
        SalesOrder: "SO1005",
        CustomerId: "C1005",
        CustomerName: "Digital India",
        OrderDate: "2026-12-05",
        Material: "Printer",
        Quantity: 8,
        UnitPrice: 18000,
        Status: "Delivered"
    }
];


// Display Sales Order Data

function displaySalesOrders(aOrders) {

    let oTable = document.getElementById("salesOrderTable");

    oTable.innerHTML = "";

    document.getElementById("noRecords").textContent =
        aOrders.length === 0 ? "No Sales Orders Found" : "";

    aOrders.forEach(function(oOrder) {

        let fTotalAmount = oOrder.Quantity * oOrder.UnitPrice;

        let oRow = document.createElement("tr");

        oRow.innerHTML = `
            <td>${oOrder.SalesOrder}</td>
            <td>${oOrder.CustomerId}</td>
            <td>${oOrder.CustomerName}</td>
            <td>${oOrder.OrderDate}</td>
            <td>${oOrder.Material}</td>
            <td>${oOrder.Quantity}</td>
            <td>${formatCurrency(oOrder.UnitPrice)}</td>
            <td>${formatCurrency(fTotalAmount)}</td>
            <td>
                <span class="status ${oOrder.Status}">
                    ${oOrder.Status}
                </span>
            </td>
            <td>
                <button onclick="viewOrder('${oOrder.SalesOrder}')">
                    View
                </button>
            </td>
        `;

        oTable.appendChild(oRow);

    });

}


// Format Indian Currency

function formatCurrency(fAmount) {

    return "₹" + Number(fAmount).toLocaleString("en-IN");

}


// Dashboard Calculation

function updateDashboard() {

    let iTotalOrders = aSalesOrders.length;

    let fTotalSales = 0;

    let iPending = 0;

    let iDelivered = 0;

    aSalesOrders.forEach(function(oOrder) {

        fTotalSales += oOrder.Quantity * oOrder.UnitPrice;

        if (oOrder.Status === "Pending") {
            iPending++;
        }

        if (oOrder.Status === "Delivered") {
            iDelivered++;
        }

    });

    document.getElementById("totalOrders").textContent =
        iTotalOrders;

    document.getElementById("totalSales").textContent =
        formatCurrency(fTotalSales);

    document.getElementById("pendingOrders").textContent =
        iPending;

    document.getElementById("deliveredOrders").textContent =
        iDelivered;

}


// Search Sales Orders

function searchSalesOrders() {

    let sSearch = document.getElementById("searchInput")
        .value.toLowerCase();

    let sStatus = document.getElementById("statusFilter").value;

    let aFilteredOrders = aSalesOrders.filter(function(oOrder) {

        let bSearchMatch =
            oOrder.SalesOrder.toLowerCase().includes(sSearch) ||
            oOrder.CustomerName.toLowerCase().includes(sSearch);

        let bStatusMatch =
            sStatus === "All" || oOrder.Status === sStatus;

        return bSearchMatch && bStatusMatch;

    });

    displaySalesOrders(aFilteredOrders);

}


// View Sales Order Details

function viewOrder(sSalesOrder) {

    let oOrder = aSalesOrders.find(function(oOrder) {

        return oOrder.SalesOrder === sSalesOrder;

    });

    if (oOrder) {

        let fAmount = oOrder.Quantity * oOrder.UnitPrice;

        alert(
            "Sales Order Details\n\n" +
            "Order ID: " + oOrder.SalesOrder + "\n" +
            "Customer: " + oOrder.CustomerName + "\n" +
            "Material: " + oOrder.Material + "\n" +
            "Quantity: " + oOrder.Quantity + "\n" +
            "Net Amount: " + formatCurrency(fAmount) + "\n" +
            "Status: " + oOrder.Status
        );

    }

}


// Event Listeners

document.getElementById("searchInput")
    .addEventListener("input", searchSalesOrders);

document.getElementById("statusFilter")
    .addEventListener("change", searchSalesOrders);


// Initial Application Loading

displaySalesOrders(aSalesOrders);

updateDashboard();
