import jwt from 'jsonwebtoken'
import bcrypt from 'bcrypt'
import User from '../../Models/User.js'

const SECRET_KEY = "sygazka"

export const index = async (req, res) => {
    const input = await req.body
    const user = await User.findOne({
        email: input.email
    })
    if (!user) {
        return res.json({
            message: "Akun tidak ditemukan"
        })
    }
    const match = await bcrypt.compare(input.password, user.password)
    if (!match) {
        return res.json({
            message: "Password salah."
        })
    }
    const token = jwt.sign(
        {name: user.name, email: user.email},
        SECRET_KEY,
        {expiresIn: "2h"}
    )
    res.json({
        status: true,
        token
    })
}