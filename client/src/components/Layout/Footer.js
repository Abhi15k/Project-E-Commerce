import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
    return (
        <>
            <div className="footer">
                <div className="pages text-center">
                    <p>Conditions of Use Privacy Notice Your Ads Privacy Choices</p>
                </div>
                <div className="copyright text-center">
                    © 1996-2023, Ecommerce.com, Inc. or its affiliates
                </div>
                <p className="text-center mt-3">
                    <Link to="/about">About</Link>|
                    <Link to="/contact">Contact</Link>|
                    <Link to='/policy'>Privacy Policy</Link>
                </p>
            </div>
        </>
    )
}

export default Footer