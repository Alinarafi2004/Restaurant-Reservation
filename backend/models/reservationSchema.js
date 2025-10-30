import mongoose from "mongoose";
//this package is used to validate emails
import validator from "validator";

const reservationSchema = new mongoose.Schema({
    firstName:{
        type:String,
        required:true,
        minLength:[3,"First name must contain at least 3 characters"],
        maxLength:[20,"First name cannot exceed 30 characters"],

    },
    lastName:{
        type:String,
        required:true,
        minLength:[3,"Last name must contain at least 3 characters"],
        maxLength:[20,"Last name cannot exceed 30 characters"],
    },
    email:{
        type:String,
        required:true,
        //agr true howa to thik hae(validator.isEmail) agr false howa to error show krega ("Please enter a valid email")
        validate:[validator.isEmail,"Please enter a valid email"],
    },
    phone:{
        type:String,
        required:true,
        minLength:[11,"Phone number must contain only 11 digits"],
        maxLength:[11,"Phone number must contain only 11 digits"],
    },
    time:{
        type:String,
        required:true,
    },
    date:{
        type:String,
        required:true,
    },
})
export const Reservation = mongoose.model("Reservation", reservationSchema);


// import mongoose from "mongoose";
// import validator from "validator";

// const reservationSchema = new mongoose.Schema({
//   firstName: {
//     type: String,
//     required: true,
//     minLength: [3, "First name must be of at least 3 Characters."],
//     maxLength: [30, "First name cannot exceed 30 Characters."],
//   },
//   lastName: {
//     type: String,
//     required: true,
//     minLength: [3, "Last name must be of at least 3 Characters."],
//     maxLength: [30, "Last name cannot exceed 30 Characters."],
//   },
//   date: {
//     type: String,
//     required: true,
//   },
//   time: {
//     type: String,
//     required: true,
//   },
//   email: {
//     type: String,
//     required: true,
//     validate: [validator.isEmail, "Provide a valid email"],
//   },
//   phone: {
//     type: String,
//     required: true,
//     minLength: [11, "Phone number must contain 11 Digits."],
//     maxLength: [11, "Phone number must contain 11 Digits."],
//   },
// });

// export const Reservation = mongoose.model("Reservation", reservationSchema);



