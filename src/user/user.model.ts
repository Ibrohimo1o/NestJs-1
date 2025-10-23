import { HydratedDocument } from 'mongoose';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose'
import { Gender } from './dto/userDto'

export type userDocument = HydratedDocument<User>

@Schema()
export class User {
	@Prop()
	name: string

	@Prop()
	age: number

	@Prop({enum: Gender, required: true})
	gender: Gender
}

export const UserSchema = SchemaFactory.createForClass(User)