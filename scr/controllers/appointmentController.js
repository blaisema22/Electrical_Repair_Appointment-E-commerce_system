import { db } from '../cofig/db.js'
export const appointiment = (req, res) => {
    const {
        Name_user,
        Phone,
        Device,
        date,
        Description,
        Status
    } = req.body
    if (!Name_user || !Phone || !Device || !date || !Description || !Status)
        return res.json({ message: "Enter all data fields" })
    db.query("INSERT INTO appointments(Name_user,Phone,Device,date,Description,Status) VALUES(?,?,?,?,?,?)", [Name_user, Phone, Device, date, Description, Status], (err, result) => {
        if (err) return res.json({ message: "Failed to insert" })
        res.json({ message: "Data inserted successfully" })
    })

}