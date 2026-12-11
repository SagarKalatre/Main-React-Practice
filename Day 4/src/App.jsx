import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Q1_DigitalCounter from './Basic State Logic/Q1_DigitalCounter'
import Q2_LikeDislike from './Basic State Logic/Q2_LikeDislike'
import Q3_ShowHidePassword from './Basic State Logic/Q3_ShowHidePassword'
import Q4_LightDarkMode from './Basic State Logic/Q4_LightDarkMode'
import Q5_TrafficLight from './Basic State Logic/Q5_TrafficLight'
import Q6_ATMWithdrawal from './Logical State Applications/Q6_ATMWithdrawal'
import Q7_ShoppingCart from './Logical State Applications/Q7_ShoppingCart'
import Q8_AttendanceManager from './Logical State Applications/Q8_AttendanceManager'
import Q9_MobileRecharge from './Logical State Applications/Q9_MobileRecharge'
import Q10_Calculator from './Logical State Applications/Q10_Calculator'
import Q11_EmployeeSalary from './Multiple State Variables/Q11_EmployeeSalary'
import Q12_ExamTimer from './Multiple State Variables/Q12_ExamTimer'
import Q13_RestaurantOrder from './Multiple State Variables/Q13_RestaurantOrder'
import Q14_BankTransaction from './Multiple State Variables/Q14_BankTransaction'
import Q15_PasswordStrength from './Multiple State Variables/Q15_PasswordStrength'
import Q16_MovieBooking from './Advanced Logical State Applications/Q16_MovieBooking'
import Q17_Wishlist from './Advanced Logical State Applications/Q17_Wishlist'
import Q18_HotelBooking from './Advanced Logical State Applications/Q18_HotelBooking'
import Q19_ShoppingDiscount from './Advanced Logical State Applications/Q19_ShoppingDiscount'
import Q20_LibraryManagement from './Advanced Logical State Applications/Q20_LibraryManagement'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div>
      <h1>Day 4 - ReactJS State Practice</h1>

            <h2>Level 1: Basic State Logic</h2>
            <div className="question-container">
                <Q1_DigitalCounter />
                <Q2_LikeDislike />
                <Q3_ShowHidePassword />
                <Q4_LightDarkMode />
                <Q5_TrafficLight />
            </div>

            <h2>Level 2: Logical State Applications</h2>
            <div className="question-container">
                <Q6_ATMWithdrawal />
                <Q7_ShoppingCart />
                <Q8_AttendanceManager />
                <Q9_MobileRecharge />
                <Q10_Calculator />
            </div>

            <h2>Level 3: Multiple State Variables</h2>
            <div className="question-container">
                <Q11_EmployeeSalary />
                <Q12_ExamTimer />
                <Q13_RestaurantOrder />
                <Q14_BankTransaction />
                <Q15_PasswordStrength />
            </div>

            <h2>Level 4: Advanced Logical State Applications</h2>
            <div className="question-container">
                <Q16_MovieBooking />
                <Q17_Wishlist />
                <Q18_HotelBooking />
                <Q19_ShoppingDiscount />
                <Q20_LibraryManagement />
            </div>
    </div>
    {/* <Q1_DigitalCounter/>
    <hr />
    <Q2_LikeDislike/>
    <hr />
    <Q3_ShowHidePassword/>
    <hr />
    <Q4_LightDarkMode/>
    <hr />
    <Q5_TrafficLight/> */}
    {/* <Q6_ATMWithdrawal/>
    <hr />
    <Q7_ShoppingCart/>
    <hr />
    <Q8_AttendanceManager/>
    <hr />
    <Q9_MobileRecharge/>
    <hr />
    <Q10_Calculator/>
    <hr /> */}
    {/* <Q11_EmployeeSalary/>
    <Q12_ExamTimer/>
    <Q13_RestaurantOrder/>
    <Q14_BankTransaction/>
    <Q15_PasswordStrength/> */}
      {/* <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        <div>
          <h1>Get started</h1>
          <p>
            Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
          </p>
        </div>
        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>
      </section>

      <div className="ticks"></div>

      <section id="next-steps">
        <div id="docs">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon"></use>
          </svg>
          <h2>Documentation</h2>
          <p>Your questions, answered</p>
          <ul>
            <li>
              <a href="https://vite.dev/" target="_blank">
                <img className="logo" src={viteLogo} alt="" />
                Explore Vite
              </a>
            </li>
            <li>
              <a href="https://react.dev/" target="_blank">
                <img className="button-icon" src={reactLogo} alt="" />
                Learn more
              </a>
            </li>
          </ul>
        </div>
        <div id="social">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2>Connect with us</h2>
          <p>Join the Vite community</p>
          <ul>
            <li>
              <a href="https://github.com/vitejs/vite" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#github-icon"></use>
                </svg>
                GitHub
              </a>
            </li>
            <li>
              <a href="https://chat.vite.dev/" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#discord-icon"></use>
                </svg>
                Discord
              </a>
            </li>
            <li>
              <a href="https://x.com/vite_js" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#x-icon"></use>
                </svg>
                X.com
              </a>
            </li>
            <li>
              <a href="https://bsky.app/profile/vite.dev" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#bluesky-icon"></use>
                </svg>
                Bluesky
              </a>
            </li>
          </ul>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section> */}
    </>
  )
}

export default App
