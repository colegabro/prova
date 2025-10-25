import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
// CORREÇÃO: Extensões de arquivo alteradas de ".tsx" para ".jsx" para corresponder aos arquivos existentes.
import LoginScreen from "./screens/LoginScreen.jsx";
import RegisterScreen from "./screens/RegisterScreen.jsx";
import HomeScreen from "./screens/HomeScreen.jsx";

const Stack = createStackNavigator();

export default function App() {
  return (
      <NavigationContainer>
        {/* CORREÇÃO: Removida a prop "id" desnecessária e adicionada uma rota inicial */}
        <Stack.Navigator initialRouteName="Login"> 
          {/* CORREÇÃO: "lloginScreen" foi corrigido para "LoginScreen" */}
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="Register" component={RegisterScreen} />
          <Stack.Screen name="Home" component={HomeScreen} />
        </Stack.Navigator>
      </NavigationContainer>
  );
}