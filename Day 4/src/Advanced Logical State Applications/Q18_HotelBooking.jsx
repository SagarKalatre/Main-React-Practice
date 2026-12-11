import { useState } from "react";

function Q18_HotelBooking() {
    const [available, setAvailable] = useState(20);
    const [rooms, setRooms] = useState(1);
    const [days, setDays] = useState(1);
    const [message, setMessage] = useState("");

    const price = 2000;
    const total = Number(rooms) * Number(days) * price;

    function bookRoom() {
        const roomCount = Number(rooms);
        const dayCount = Number(days);

        if (
            !Number.isInteger(roomCount) ||
            !Number.isInteger(dayCount) ||
            roomCount <= 0 ||
            dayCount <= 0
        ) {
            setMessage("Enter valid room count and days");
        } else if (roomCount > available) {
            setMessage("Not enough rooms available");
        } else {
            setAvailable(available - roomCount);
            setMessage(`Booking successful! Total: ₹${total}`);
        }
    }

    return (
        <div>
            <h2>18. Hotel Room Booking</h2>

            <h3>Available Rooms: {available}</h3>
            <h3>Price Per Room: ₹{price}</h3>

            <input
                type="number"
                min="1"
                value={rooms}
                onChange={(e) => setRooms(e.target.value)}
                placeholder="Number of rooms"
            />

            <input
                type="number"
                min="1"
                value={days}
                onChange={(e) => setDays(e.target.value)}
                placeholder="Number of days"
            />

            <h3>Total Cost: ₹{total}</h3>

            <button onClick={bookRoom}>Book Room</button>

            <p>{message}</p>
        </div>
    );
}

export default Q18_HotelBooking;