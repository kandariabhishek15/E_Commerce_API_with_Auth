import { User } from "../Model/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken"

export const register = async (req, res) => {
    const { name, email, password } = req.body;

    let user = await User.findOne({ email })
    if (user) return res.json({ message: "user already exist..", success: false })

    const hasspass = await bcrypt.hash(password, 10)



    user = await User.create({
        name,
        email,
        password: hasspass,
    })

    res.json({ message: "user created successfully....", user, success: true })


}


export const login = async (req, res) => {
    const { email, password } = req.body;

    let user = await User.findOne({ email })
    if (!user) return res.json({ message: "user not exist..", success: false })

    const vaildpas = await bcrypt.compare(password, user.password)
    if (!vaildpas) return res.json({ message: "invaild pass", success: false });

    const token = jwt.sign({ userId: user._id }, process.env.JWT, {
        expiresIn: '1d'
    })

    res.json({ message: `user login ${user.name}` })
}

