const mongoose = require("mongoose");

const EventSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    date: {
      type: Date,
      required: true,
    },
    venue: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    totalSeats: {
      type: Number,
      required: true,
    },
    availableSeats: {
      type: Number,
      required: true,
    },
    image: {
      type: String,
      default: "",
    },
    __v:{
      type:Number,
      select:false
    }
  },
  {
    timestamps: true,
    optimisticConcurrency:true
  }
);

module.exports = mongoose.model('Event', EventSchema);
