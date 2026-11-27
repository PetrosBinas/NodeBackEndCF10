import { Schema, model, Document, Types } from "mongoose";

export interface IPhone {
    type: string;
    number: string;
};

export interface IUser extends Document {
    username: string;
    password: string;
    firstname: string;
    lastname: string;
    email: string;
    address: {
        area?: string;
        street?: string;
        number?: string;
        po?: string;
        municipality?: string;
    };
    phone: IPhone[];
    roles: Types.ObjectId[];
};

const PhoneSchema = new Schema<IPhone>({
    type: String,
    number: String
});

const UserSchema = new Schema<IUser>({
    username:{
        type: String, 
        required:true, 
        unique:true, 
        maxLength: 20, 
        minLength: 4,
        trim: true, 
        lowercase: true},
    password:{
        type: String, 
        required:[true, "Password is Required"]
    },
    firstname: String,
    lastname: String,
    email:{type: String, index: true},
    address: {
        area: String,
        street: String,
        number: String,
        po: String,
        municipality: String
    },
    phone: [PhoneSchema],
    roles: [{type: Schema.Types.ObjectId, ref:"Role", required:true}]
},{
    collection: "users",
    timestamps:true
});

export default model<IUser>("User", UserSchema);