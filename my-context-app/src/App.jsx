import Button from "./Button";

import Parent from "./context/GrandChild";
import { AppProvider } from "./context/AppContext";

// function App() {
//   function showMessage() {
//     alert("Кнопку натиснуто");
//   }

//   return (
//     <Button
//       text="Натисни мене"
//       color="red"
//       type="button"
//       onClick={showMessage}
//     />



    
//   );
// }



function App() {
  return (
    <AppProvider>
      <div>
        <h1>Context API Example</h1>
        <Parent />
      </div>
    </AppProvider>
    
  );
}



export default App;