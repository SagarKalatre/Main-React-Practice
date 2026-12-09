import React, { useState } from 'react'
import { BsStarFill } from 'react-icons/bs'

export default function Rating() {
    const [s1, setS1] = useState(false)
    const [s2, setS2] = useState(false)
    const [s3, setS3] = useState(false)
    const [s4, setS4] = useState(false)
    const [s5, setS5] = useState(false)

    const resetate = () => {
        setS1(false)
        setS2(false)
        setS3(false)
        setS4(false)
        setS5(false)
    }

    return (
        <div>
            <h2>Hi</h2>

            <BsStarFill size={60} color={s1 ? 'yellow' : 'black'} onClick={() => {
                if (s1 && !s2) {
                    resetate()
                } else {
                    setS1(true)
                    setS2(false)
                    setS3(false)
                    setS4(false)
                    setS5(false)
                }
            }} />

            <BsStarFill size={60} color={s2 ? 'yellow' : 'black'} onClick={() => {
                if (s2 && !s3) {
                    resetate()
                } else {
                    setS1(true)
                    setS2(true)
                    setS3(false)
                    setS4(false)
                    setS5(false)
                }
            }} />

            <BsStarFill size={60} color={s3 ? 'yellow' : 'black'} onClick={() => {
                if (s3 && !s4) {
                    resetate()
                } else {
                    setS1(true)
                    setS2(true)
                    setS3(true)
                    setS4(false)
                    setS5(false)
                }
            }} />

            <BsStarFill size={60} color={s4 ? 'yellow' : 'black'} onClick={() => {
                if (s4 && !s5) {
                    resetate()
                } else {
                    setS1(true)
                    setS2(true)
                    setS3(true)
                    setS4(true)
                    setS5(false)
                }
            }} />

            <BsStarFill size={60} color={s5 ? 'yellow' : 'black'} onClick={() => {
                if (s5) {
                    resetate()
                } else {
                    setS1(true)
                    setS2(true)
                    setS3(true)
                    setS4(true)
                    setS5(true)
                }
            }} />
        </div>
    )
}
