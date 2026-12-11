import React, { useState } from 'react'

export default function Q2_LikeDislike() {
    const [likes, setLikes] = useState(0);
    const [dislikes, setDisLikes] = useState(0);

    return (
        <div>
            <h2>2. Like and DisLike</h2>

            <h3>Likes : {likes}</h3>
            <h3>DisLikes : {dislikes}</h3>

            <button onClick={() => setLikes(likes + 1)}>
                Like 👍
            </button>
            <button onClick={() => setDisLikes(dislikes - 1)}>
                DisLike 👎
            </button>
        </div>
    )
}
