function MenuItem({ name, price, nutritionInfo }) {
  return (
    <>
      <p>
        <strong>{name}</strong> | {price}
        <NutritionalInfo nutritionInfo={nutritionInfo} />
      </p>
    </>
  );
}

function Category({ title, foods }) {
  return (
    <div>
      <h2>{title}</h2>
      {foods}
    </div>
  );
}

const Tacos = (
  <>
    <MenuItem name={"3pc Chicken Tacos"} price={"RM 15.00"} nutritionInfo={{ calories: 300, protein: 15, carbs: 25, fat: 10 }} />
    <MenuItem name={"3pc Beef Tacos"} price={"RM 20.00"} nutritionInfo={{ calories: 400, protein: 25, carbs: 30, fat: 15 }} />
  </>
);

const Desserts = (
  <>
    <MenuItem name={"Chocolate Cake"} price={"RM 8.00"} nutritionInfo={{ calories: 250, protein: 5, carbs: 40, fat: 12 }} />
    <MenuItem name={"Ice Cream"} price={"RM 5.00"} nutritionInfo={{ calories: 180, protein: 3, carbs: 25, fat: 8 }} />
  </>
);

function NutritionalInfo({ nutritionInfo }) {
  return (
    <div>
      <p>Calories: {nutritionInfo?.calories} kcal</p>
      <p>Protein: {nutritionInfo?.protein} g</p>
      <p>Carbohydrates: {nutritionInfo?.carbs} g</p>
      <p>Fat: {nutritionInfo?.fat} g</p>
    </div>

  )
}

function App() {
  return (
    <>
      <h1>Uncle Brandons Taco House</h1>
      <Category title={"Tacos"} foods={Tacos} />
      <Category title={"Desserts"} foods={Desserts} />
    </>
  );
}


export default App;
