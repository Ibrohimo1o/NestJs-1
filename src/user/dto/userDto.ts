import { IsEnum, IsNotEmpty, IsNumber, IsString } from 'class-validator';

export enum Gender {
  MALE = 'male',
  FEMALE = 'female',
}

export class UserDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsNumber()
  @IsNotEmpty()
  age: number;

  @IsEnum(Gender)
  @IsNotEmpty()
  gender: Gender;
}
