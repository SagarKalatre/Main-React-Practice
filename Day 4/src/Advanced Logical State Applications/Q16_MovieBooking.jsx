import { useState } from "react";

function Q16_MovieBooking() {
    const [available, setAvailable] = useState(50);
    const [booked, setBooked] = useState(0);

    const [tickets, setTickets] = useState(1);

    const price = 150;
    const amount = booked * price;

    function bookTicket() {
        const count = Number(tickets);

        if (!Number.isInteger(count) || count <= 0) {
            alert("Enter valid ticket quantity");
        } else if (count > available) {
            alert("No sufficient seats available");
        } else {
            setAvailable(available - count);
            setBooked(booked + count);
        }
    }

    function cancelTicket() {
        const count = Number(tickets);

        if (!Number.isInteger(count) || count <= 0) {
            alert("Enter valid ticket quantity");
        } else if (count > booked) {
            alert("You have not booked that many tickets");
        } else {
            setAvailable(available + count);
            setBooked(booked - count);
        }
    }

    return (
        <div>
            <h2>16. Movie Ticket Booking</h2>

            <h3>Available Seats: {available}</h3>
            <h3>Booked Tickets: {booked}</h3>
            <h3>Total Amount: ₹{amount}</h3>

            <input
                type="number"
                min="1"
                value={tickets}
                onChange={(e) => setTickets(e.target.value)}
            />

            <button onClick={bookTicket}>Book Ticket</button>
            <button onClick={cancelTicket}>Cancel Ticket</button>
        </div>
    );
}

export default Q16_MovieBooking;