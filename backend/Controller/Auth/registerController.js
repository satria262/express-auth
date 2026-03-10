import jwt from 'jsonwebtoken'
import User from '../../Models/User.js'
import bcrypt from 'bcrypt'

const SECRET_KEY = "sygazka"
export const store = async (req, res) => {
    const user = await req.body;
    const hashed = await bcrypt.hash(user.password, 12)
    User.insertOne({
        name: user.name,
        email: user.email,
        password: hashed
    }).then((result) => {
        console.log(result)
    }).catch((err) => {
        console.log(err)
    });
    const token = jwt.sign(
        {id: user.id, name: user.name},
        SECRET_KEY,
        {expiresIn: "1h"}
    )
    res.json({
        message: "Success",
        token: token
    })
}