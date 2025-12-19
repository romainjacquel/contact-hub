import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { HomeScreen } from "../screens/HomeScreen";
import { CreateEventWizardScreen } from "../screens/CreateEventWizardScreen";

export type RootStackParamList = {
  Home: undefined;
  CreateContact: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export function AppNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen
        name="CreateContact"
        component={CreateEventWizardScreen}
        options={{ title: "Créer un fichier contact" }}
      />
    </Stack.Navigator>
  );
}
