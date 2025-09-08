import React, { useState } from "react";
import rightArrow from "../../assets/icon/back-arrow.svg"; // replace with your actual image path

const Cars = () => {
    const [cars, setCars] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [carNumber, setCarNumber] = useState("");
    const [selectedCar, setSelectedCar] = useState(null);
    const [selectedIndex, setSelectedIndex] = useState(null); // ✅ Track index

    // Background color array
    const bgColors = ["#ccd03f"];

    const handleAddCar = () => {
        if (!carNumber.trim()) return;

        const color = bgColors[cars.length % bgColors.length];

        const newCar = {
            id: Date.now(),
            name: carNumber,
            color,
        };

        setCars([...cars, newCar]);
        setCarNumber("");
        setShowModal(false);
    };

    // ✅ Update to store index
    const handleCardClick = (car, index) => {
        setSelectedCar(car);
        setSelectedIndex(index); // ✅ Save index
    };

    const handleCloseSidebar = () => {
        setSelectedCar(null);
        setSelectedIndex(null); // ✅ Reset
    };

    return (
        <div className="car-wrapper" style={{ display: "flex" }}>
            {/* ==== Left Section ==== */}
            <div className="car-grid">
                {cars.map((car, index) => (
                    <div
                        className="car-box"
                        key={car.id}
                        style={{ backgroundColor: car.color }}
                        onClick={() => handleCardClick(car, index)} // ✅ Pass index
                    >
                        <div className="plus">Table {index + 1}</div>
                        <div className="text">{car.name}</div>
                    </div>
                ))}

                <div
                    className="car-box fs_14 fw_700 add-box"
                    onClick={() => setShowModal(true)}
                >
                    <div className="plus fs_22 fw_700">+</div>
                    <div className="text fs_14 fw_700">Add Car</div>
                </div>
            </div>

            {/* ==== Right Sidebar ==== */}
            {selectedCar && (
                <div className="right-sidebar">
                    <div className="sidebar-header">
                        <button className="back-btn" onClick={handleCloseSidebar}>
                            <img src={rightArrow} alt="Back" />
                        </button>
                        <h2>Table {selectedIndex + 1}</h2> {/* ✅ Show Table X */}
                    </div>

                    <div className="sidebar-content">
                        <p>
                            This is the sidebar for <strong>{selectedCar.name}</strong>.
                        </p>
                        <p>You can list beverages, items, etc. here.</p>
                    </div>
                </div>
            )}

            {/* ==== Modal Popup ==== */}
            {showModal && (
                <div className="modal-backdrop" onClick={() => setShowModal(false)}>
                    <div className="modal-box" onClick={(e) => e.stopPropagation()}>
                        <h2 className="modal-title">Create Car Table</h2>
                        <input
                            type="text"
                            placeholder="Enter Car number"
                            value={carNumber}
                            onChange={(e) => setCarNumber(e.target.value)}
                        />
                        <div className="modal-buttons">
                            <button
                                className="cancel-btn"
                                onClick={() => setShowModal(false)}
                            >
                                Cancel
                            </button>
                            <button className="create-btn" onClick={handleAddCar}>
                                <span className="plus">+</span> Create Table
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Cars;
