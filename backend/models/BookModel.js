import mongoose from "mongoose";

const BookSchema  = mongoose.Schema(
    {
        title: {
            type: String,
            required : true,
        },
        author: {
            type: String,
            required : true,
        },
        publishYear: {
            type: Number,
            required : true,
        },
        price: {
            type: Number,
            required: true,
        },
        soldQuantity: {
            type: Number,
            default: 0,
        },
        remainingQuantity: {
            type: Number,
            required: true,
        },
        description: {
            type: String,
        },
        categoryCode: {
            type: String,
            required: true,
        },
        imageURL: {
            type: String,
            required: true,
        },
    },
    {
        timestamps: true
    }
);

export const Book = mongoose.model("Book",BookSchema)


const employeeSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true
    },
    age: {
      type: Number,
      required: true,
      min: 18
    },
    position: {
      type: String,
      required: true,
      trim: true
    },
    email: {
      type: String,
      required: true,
      unique: true,
      match: [/^\S+@\S+\.\S+$/, 'Please use a valid email address']
    },
    phoneNumber: {
      type: String,
      required: true,
      match: [/^[0-9]{10,11}$/, 'Please enter a valid phone number']
    }
  },
    { timestamps: true }
  );

export const Employee = mongoose.model('Employee', employeeSchema);

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^[a-zA-Z0-9]+$/, 'Tên người dùng không hợp lệ'],
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      match: [/\S+@\S+\.\S+/, 'Email không hợp lệ'],
    },
    password: {
      type: String,
      required: true,
      minlength: 6,
    },
    role: {
      type: String,
      required: true,
      enum: ['admin','employee', 'client'],
      default: 'client', 
    },

  },
  {
    timestamps: true,
  }
);

const cateSchema = new mongoose.Schema(
  {
    cateName: {
      type : String,
      required : true,
      unique: true 
    },
    cateDescript: {
      type : String,
      required : true,
    },
    cateURL : {
      type : String,
      required : true,
    },
  },
  {
    timestamps: true,
  }
);

export const Category = mongoose.model('Category' , cateSchema);

export const Account = mongoose.model('Account', userSchema);
