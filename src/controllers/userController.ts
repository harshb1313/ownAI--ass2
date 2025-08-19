import { Response } from 'express';
import newAppDataSource from '../config/database';
import { Users } from '../entities/User';
import { AuthRequest } from '../middleware/auth';
import { Like, FindManyOptions } from 'typeorm';

const userRepository = newAppDataSource.getRepository(Users);

export const listUsers = async (req: AuthRequest, res: Response) => {
  try {
    const { search, country, page = 1, limit = 10 } = req.query;
    
    const queryOptions: FindManyOptions<Users> = {
      select: ['id', 'name', 'email', 'role', 'phone', 'city', 'country', 'createdAt'],
      skip: (Number(page) - 1) * Number(limit),
      take: Number(limit),
      order: { createdAt: 'DESC' }
    };

    // Build where conditions
    const whereConditions: any[] = [];
    
    if (search) {
      whereConditions.push(
        { name: Like(`%${search}%`) },
        { email: Like(`%${search}%`) }
      );
    }
    
    if (country) {
      if (search) {
        // If both search and country filter
        whereConditions.length = 0; // Clear previous conditions
        whereConditions.push(
          { name: Like(`%${search}%`), country },
          { email: Like(`%${search}%`), country }
        );
      } else {
        // Only country filter
        whereConditions.push({ country });
      }
    }

    if (whereConditions.length > 0) {
      queryOptions.where = whereConditions;
    }

    const [users, total] = await userRepository.findAndCount(queryOptions);

    res.json({
      success: true,
      message: 'Users retrieved successfully',
      data: {
        users,
        pagination: {
          page: Number(page),
          limit: Number(limit),
          total,
          pages: Math.ceil(total / Number(limit))
        }
      }
    });

  } catch (error: any) {
    console.error('List users error:', error);
    res.status(500).json({ 
      success: false,
      error: 'Internal server error' 
    });
  }
};

export const getUserDetails = async (req: AuthRequest, res: Response) => {
  try {
    const { userId } = req.params;
    const currentUser = req.user!;

    // Validate userId
    if (!userId || isNaN(Number(userId))) {
      return res.status(400).json({ 
        success: false,
        error: 'Invalid user ID' 
      });
    }

    const user = await userRepository.findOne({
      where: { id: parseInt(userId) },
      select: ['id', 'name', 'email', 'role', 'phone', 'city', 'country', 'createdAt', 'updatedAt']
    });

    if (!user) {
      return res.status(404).json({ 
        success: false,
        error: 'User not found' 
      });
    }

    // Access control: Users can only see their own details, Admins can see anyone's
    if (currentUser.role !== 'Admin' && currentUser.id !== user.id) {
      return res.status(403).json({ 
        success: false,
        error: 'Access denied. You can only view your own details.' 
      });
    }

    res.json({
      success: true,
      message: 'User details retrieved successfully',
      data: {
        user
      }
    });

  } catch (error: any) {
    console.error('Get user details error:', error);
    res.status(500).json({ 
      success: false,
      error: 'Internal server error' 
    });
  }
};