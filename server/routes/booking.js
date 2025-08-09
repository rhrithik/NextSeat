const express = require('express');
const Booking = require('../models/Booking');
const Event = require('../models/Event');
const router = express.Router();

router.post('/', async (req, res) => {
  try {
    console.log('Received booking request:', req.body); 
    
    const { eventId, customerName, customerEmail, numberOfTickets } = req.body;



    
    if (!eventId) {
      return res.status(400).json({ message: 'Event ID is required' });
    }
    
    if (!customerName || !customerName.trim()) {
      return res.status(400).json({ message: 'Customer name is required' });
    }
    
    if (!customerEmail || !customerEmail.trim()) {
      return res.status(400).json({ message: 'Customer email is required' });
    }
    
    if (!numberOfTickets || numberOfTickets < 1) {
      return res.status(400).json({ message: 'Number of tickets must be at least 1' });
    }
    
    const event = await Event.findById(eventId);
    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }
    
    if (event.availableSeats < numberOfTickets) {
      return res.status(400).json({ 
        message: `Only ${event.availableSeats} seats available` 
      });
    }

    
    const updatedEvent = await Event.findOneAndUpdate(
      {
        _id: eventId,
        availableSeats:{$gte: numberOfTickets}
      },
        {
          $inc:{availableSeats: -numberOfTickets}
        },
        {
          new: true,
          runValidators: true
        }
      
    );

    if(!updatedEvent){
      const currentEvent = await Event.findById(eventId);
      if(!currentEvent){
        return res.status(404).json({message:'Event not found'});
      }

      return res.status(409).json({
        message:`Only ${currentEvent.availableSeats} seats available.` 
      })
    }



    
    const booking = new Booking({
      eventId,
      customerName: customerName.trim(),
      customerEmail: customerEmail.trim(),
      numberOfTickets: parseInt(numberOfTickets),
      totalAmount: event.price * numberOfTickets,
    });

    await booking.save();
    
    
    const populatedBooking = await Booking.findById(booking._id).populate('eventId');
    res.status(201).json(populatedBooking);
    
  } catch (error) {
    console.error('Booking error:', error); 
    res.status(400).json({ message: error.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id).populate('eventId');
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }
    res.json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
