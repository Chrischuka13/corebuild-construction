const express = require("express")
const router = express.Router()
const Corebuild_user = require("../models/CoreBuildContactForm")

router.post("/contact", async(req, res) =>{
    try {
        const {name, email, phone, company} = req.body
        if (!name || !email || !phone) {
            res.status(400).json({message: "Please enter vital credentials", success: true})
        }

        const corebuild_user = await Corebuild_user.create({
            name, email, phone, company
        })
        return res.status(201).json({
            success: true,
            data: corebuild_user
        });
        
    } catch (error) {
        console.error("failed to send credentials", error)
        res.status(500).json({
            message: "failed to send"
        });
    }
})

module.exports = router