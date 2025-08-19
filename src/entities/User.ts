import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from "typeorm";
import { IsEmail, IsNotEmpty, IsIn, MinLength, Matches, isNotEmpty } from "class-validator";

@Entity('users')
export class Users {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    @IsNotEmpty({ message: 'Name is Required' })
    name: string

    @Column({ unique: true })
    @IsEmail({}, { message: 'Required' })
    email: string

    @Column()
    @IsNotEmpty({ message: 'Passsword Required' })
    @MinLength(6, { message: 'Password should be atleast 6 characters' })
    password: string

    @Column()
    @IsIn(['Admin', 'Staff'], { message: 'User should be one of these' })
    role: string

    @Column()
    @IsNotEmpty({ message: 'Phone number is required' })
    @Matches(/^[\+]?[1-9][\d]{0,15}$/, { message: 'Please provide a valid phone number' })
    phone: string;

    @Column()
    @IsNotEmpty({ message: 'City Required' })
    city: string

    @Column()
    @IsNotEmpty({ message: 'Country Required' })
    country: string

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;
}