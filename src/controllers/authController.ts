import { Request, Response } from "express";
import newAppDataSource from "../config/database";
import { Users } from "../entities/User";
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { validate } from "class-validator";

const userRepositry = newAppDataSource.getRepository(Users)

export const Register = async (req: Request, res: Response) => {
    try {
        const { name, email, password, role, phone, city, country } = req.body;
        const exists = await userRepositry.findOne({ where: { email } })
        if (exists) {
            return res.status(401).json({
                success: false,
                message: 'User Exists'
            })
        }

        const user = new Users();
        user.name = name;
        user.email = email;
        user.password = await bcrypt.hash(password, 12);;
        user.role = role;
        user.phone = phone;
        user.city = city;
        user.country = country;

        const errors = await validate(user);
        if (errors.length > 0) {
            const errorMessages = errors
                .map((error) => Object.values(error.constraints || {}).join(", "))
                .join("; ");

            return res.status(400).json({
                success: false,
                error: "Validation failed",
                details: errorMessages,
            });
        }

        const savedUser = await userRepositry.save(user);
        const { password: _, ...userResponse } = savedUser;

        res.status(201).json({
            success: true,
            message: 'User created',
            data: {
                user: userResponse
            }
        })

    } catch (error: any) {
        console.error('Registration error:', error);
        res.status(500).json({
            success: false,
            error: 'Internal server error'
        });
    }

}

export const Login = async (req: Request, res: Response) => {

    try {

        const { email, password } = req.body

        if (!email || !password) {
            return res.status(401).json({
                success: false,
                message: 'Enter Missing Details'
            })
        }

        const found = await userRepositry.findOne({ where: { email } })
        if (!found) {
            return res.status(400).json({
                success: false,
                message: 'Invalid Credentials'
            })
        }

        const isValidPassword = await bcrypt.compare(password, found.password)
        if (!isValidPassword) {
            return res.status(401).json({
                success: false,
                error: 'Invalid credentials'
            });
        }

        const token = jwt.sign(
            {
                id: found.id,
                email: found.email,
                role: found.role
            },
            process.env.JWT_SECRET as string,
            { expiresIn: "1h" }
        );

        res.json({
            success: true,
            message: 'Login successful',
            data: {
                token,
                user: {
                    id: found.id,
                    name: found.name,
                    email: found.email,
                    role: found.role
                }
            }
        });


    } catch (error: any) {
        console.error('Login error:', error);
        res.status(500).json({
            success: false,
            error: 'Internal server error'
        });

    }


}