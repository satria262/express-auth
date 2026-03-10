import jwt from 'jsonwebtoken'
import User from '../Models/User.js';

export const auth = async (req, res, next) => {
    try {
        console.log('masuk')
        // console.log(req.headers.authorization)
        const authHeader = await req.headers.authorization
        if (!authHeader || !authHeader.startsWith('Bearer')) {
            console.log('gagal')
            return res.status(401).json({message: "unautorized"})
        }
        const token = authHeader.split(' ')[1];
        const payload = jwt.verify(token, "sygazka")
        const user = await User.findOne({email: payload.email})
        if (!user) {
            return res.status(404).json({message: "error 404"});
        }

        req.user = user
        next()
    } catch (err) {
    }
}