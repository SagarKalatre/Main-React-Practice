import React, { useState } from 'react'
import { BsStarFill } from 'react-icons/bs'


export default function Rating1() {

    const [rating, setRating] = useState(0)
    
    return (
        <div>
            <h2></h2>
            {[1, 2, 3, 4, 5].map((star) => {
                return (
                    <BsStarFill
                        key={star}
                        size={60}
                        color={star <= rating ? 'yellow' : 'black'}
                        onClick={() => { setRating(star === rating ? 0 : star)
                            // if (star === rating) {
                            //     setRating(0)
                            // } else {
                            //     setRating(star)
                            // }
                        }}
                    />
                )
            })}
        </div>
    )
}
