import Students from "./Multiple Components and Props/Students";
import Products from "./Multiple Components and Props/Products";
import BankAccount from "./Multiple Components and Props/BankAccount";
import FoodBill from "./Multiple Components and Props/FoodBill";
import Vehicle from "./Multiple Components and Props/Vehicle";

function App() {


  return (
    <div>
      <h2>Task 3 : Multiple Components and Props</h2>

      <hr />

      <Students name="Sagar" rollNumber={101} percentage={85} />
      <Students name="vishal" rollNumber={102} percentage={75} />
      <Students name="Rahul" rollNumber={103} percentage={89} />

      <hr />

      <Products
        productName="Laptop"
        price={56000}
      />

      <hr />

      <BankAccount
        accountHolder="Sagar"
        accountNumber="0315"
        balance={190000}
      />

      <hr />

      <FoodBill
        foodName="Panir Masala"
        foodPrice={120}
        quantity={4}
        gstPercentage={2}
      />

      <hr />

      <Vehicle
        vehicleName="BMW M5"
        company="BMW"
        // price = {₹ 2,11,50,000}
        price={21150000}
        fuelType = {"Petrol"}
      />
    </div>
  );
}

export default App;
