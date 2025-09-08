import React, {useState} from "react";
import BackIcon from "../../assets/icon/back-arrow.svg";
import braves from "../../assets/icon/product-icon.svg";
import DeleteIcon from "../../assets/icon/deleteicon.svg";
import search from "../../assets/icon/search.svg";
import Cars from "./Cars";

const TablesCars = () => {
    const allColors = [
        "#3c9c19",
        "#FFFF00",
        "rgb(228 143 124)",
        "#3c9c19",
        "#9357CC",
    ];

    const tableItems = {
        2: [
            {id: 1, name: "Espresso", price: 229, quantity: 1},
            {id: 2, name: "Mocha", price: 229, quantity: 1},
        ],
    };

    const [tables, setTables] = useState([]);
    const [selectedTable, setSelectedTable] = useState(null);
    const [items, setItems] = useState([]);
    const [showBillModal, setShowBillModal] = useState(false);

    // New state for tab switching
    const [activeTab, setActiveTab] = useState("tables"); // default tab

    const addTable = () => {
        const index = tables.length;
        if (index >= allColors.length) return;

        const newTable = {
            id: Date.now(),
            name: `Table ${index + 1}`,
            color: allColors[index],
            index: index + 1,
        };
        setTables([...tables, newTable]);
    };

    const openSidebar = (table) => {
        if (table.index === 2) {
            setSelectedTable(table);
            setItems(tableItems[2] || []);
        }
    };

    const closeSidebar = () => {
        setSelectedTable(null);
        setItems([]);
        setShowBillModal(false);
    };

    const changeQuantity = (id, delta) => {
        setItems((prevItems) =>
            prevItems.map((item) =>
                item.id === id
                    ? {...item, quantity: Math.max(1, item.quantity + delta)}
                    : item
            )
        );
    };

    const deleteItem = (id) => {
        setItems((prevItems) => prevItems.filter((item) => item.id !== id));
    };

    // Calculate totals
    const subtotal = items.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );
    const discount = 58;
    const totalAfterDiscount = subtotal - discount;
    const taxes = 60;
    const totalBill = totalAfterDiscount + taxes;

    return (
        <div className="main-layout">
            <div className="manage-container">
                <h2>Manage Tables & Cars</h2>

                {/* Tabs without navigation, using state */}
                <div className="tabs">
                    <button
                        className={`tab ${activeTab === "tables" ? "active" : ""}`}
                        onClick={() => setActiveTab("tables")}
                    >
                        Tables
                    </button>
                    <button
                        className={`tab ${activeTab === "cars" ? "active" : ""}`}
                        onClick={() => setActiveTab("cars")}
                    >
                        Cars
                    </button>
                </div>

                {activeTab === "tables" && (
                    <div className="table-grid">
                        {tables.map((table, index) => (
                            <div
                                key={table.id}
                                className="table-card"
                                style={{
                                    backgroundColor: index === 1 ? "transparent" : table.color,
                                    border: index === 1 ? "2px dashed #ccc" : "none",
                                    cursor: "pointer",
                                }}
                                onClick={() => openSidebar(table)}
                            >
                                <div>{table.name}</div>
                            </div>
                        ))}

                        <div className="add-table" onClick={addTable}>
                            <div className="plus">+</div>
                            <div className="text">Add Table</div>
                        </div>
                    </div>
                )}

                {activeTab === "cars" && (
                    <div style={{padding: "20px"}}>
                        <Cars/>
                    </div>
                )}
            </div>

            {activeTab === "tables" && selectedTable && (
                <div className="right-sidebar">
                    <div className="sidebar-header">
                        <button onClick={closeSidebar} className="back-btn">
                            <img src={BackIcon} alt="Back"/>
                        </button>
                        <h2 className="fs_32 fw_400 pb_20">{selectedTable.name}</h2>
                    </div>

                    <div className="search-box">
                        <img src={search} alt="Search" className="img-fluid"/>
                        <input type="text" className="form-control" placeholder="Search"/>
                    </div>

                    <h3 className="sidebar-title pt_30">
                        Coffee & Beverages ({items.length})
                    </h3>

                    <div className="items-list pt_20">
                        {items.map((item) => (
                            <div className="item-card" key={item.id}>
                                <div className="item-left">
                  <span className="item-icon">
                    <img src={braves} alt="icon"/>
                  </span>
                                    <div>
                                        <div className="item-name">{item.name}</div>
                                        <div className="item-price">₹{item.price}</div>
                                    </div>
                                </div>
                                <div className="item-right">
                                    <button onClick={() => changeQuantity(item.id, -1)}>-</button>
                                    <span>{item.quantity}</span>
                                    <button onClick={() => changeQuantity(item.id, 1)}>+</button>
                                    <a onClick={() => deleteItem(item.id)}>
                                        <img src={DeleteIcon} alt="delete"/>
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="generte-button">
                        <button
                            className="generate-bill-btn"
                            onClick={() => setShowBillModal(true)}
                        >
                            <span className="pr_10">+</span> Generate Bill
                        </button>
                    </div>
                </div>
            )}

            {/* Bill Modal Popup */}
            {showBillModal && (
                <div className="bill-modal" onClick={() => setShowBillModal(false)}>
                    <div className="content" onClick={(e) => e.stopPropagation()}>
                        <button
                            className="close-btn fs_18"
                            onClick={() => setShowBillModal(false)}
                        >
                            ×
                        </button>

                        <h2 className="fs_26 fw_500 p-2  ">Bill Detail</h2>

                        <div className="promo pt_20">
                            <div className="left d-flex gap-3">
                                {/*<img src={promo}/>*/}
                                <div>
                                    <h5 className="fs_12 fw_400">Promo Code (Optional)</h5>
                                    <strong className="fs_18 fw_600">TRYFIRST</strong>
                                </div>
                            </div>

                            <div className="right">
                                {/*<img src={verify}/>*/}
                            </div>
                        </div>

                        <div className="bill-row total-items pt_20 pb_18 ">
                            <strong>Total Items ({items.length})</strong>
                        </div>

                        {items.map((item) => (
                            <div className="bill-row" key={item.id}>
                <span className="">
                  {item.name} ({item.quantity})
                </span>
                                <span>
                  <s>₹{item.price}</s> <strong>{item.price - 29}</strong>
                </span>
                            </div>
                        ))}

                        <div className="bill-row subtotal">
                            <strong>Sub Total</strong>
                            <strong>
                                <s>₹{subtotal}</s> {totalAfterDiscount}
                            </strong>
                        </div>

                        <div className="bill-row taxes align-center">
              <span>
                <strong>Taxes</strong>
              </span>
                            <div className="d-flex align-center gap-2">
                                <span>₹{taxes}</span>
                                <button className="tax-btn">+</button>
                            </div>
                        </div>

                        <button className="pay-btn fs_18 fs_700">
                            Total Bill <span className="fw_900">₹{totalBill}</span>
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default TablesCars;
