import React from 'react';
import { NavLink } from 'react-router-dom';
import { FaShoppingCart } from 'react-icons/fa';
import logo from "../Images/logo.jpg";
export default function Header() {
    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
            <div className="container">

                {/* Logo */}
                <img
                    src={logo}
                    alt="logo"
                    style={{ width: "180px", height: "70px", objectFit: "contain" }}
                />

                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarNav"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div
                    className="collapse navbar-collapse justify-content-between"
                    id="navbarNav"
                >

                    {/* Menu ở giữa */}
                    <ul className="navbar-nav mx-auto">
                        <li className="nav-item">
                            <NavLink className="nav-link" to="/home">
                                Home
                            </NavLink>
                        </li>

                        <li className="nav-item">
                            <NavLink className="nav-link" to="/products">
                                Products
                            </NavLink>
                        </li>

                        <li className="nav-item">
                            <NavLink className="nav-link" to="/men">
                                Men
                            </NavLink>
                        </li>

                        <li className="nav-item">
                            <NavLink className="nav-link" to="/women">
                                Women
                            </NavLink>
                        </li>

                        <li className="nav-item">
                            <NavLink className="nav-link" to="/contact">
                                Contact
                            </NavLink>
                        </li>
                    </ul>

                    {/* Giỏ hàng */}
                    <div className="text-white d-flex align-items-center">
                        <FaShoppingCart size={22} />
                        <span className="ms-2">Quantity: 0</span>
                    </div>

                </div>
            </div>
        </nav>
    );
}
