// users.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { User } from './user.interface';
import { CreateUserDto } from './create-user.dto';
import { UpdateUserDto } from './update-user.dto';

@Injectable()
export class UsersService {
  private users: User[] = [];
  private idCounter = 1;

  // CREATE
  createUser(dto: CreateUserDto): User {
    const newUser: User = {
      id: this.idCounter++,
      ...dto,
    };

    this.users.push(newUser);
    return newUser;
  }

  // READ ALL
  getAllUsers(): User[] {
    return this.users;
  }

  // UPDATE
  updateUser(id: number, dto: UpdateUserDto): User {
    const user = this.users.find(u => u.id === id);

    if (!user) {
      throw new NotFoundException(`User with id ${id} not found`);
    }

    Object.assign(user, dto);
    return user;
  }

  // DELETE
  deleteUser(id: number): { message: string } {
    const index = this.users.findIndex(u => u.id === id);

    if (index === -1) {
      throw new NotFoundException(`User with id ${id} not found`);
    }

    this.users.splice(index, 1);

    return { message: `User ${id} deleted successfully` };
  }
}