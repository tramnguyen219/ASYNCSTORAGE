import React, { useState } from "react";
import { View } from "react-native";
import ToDoList from "../components/ToDoList";

const App = () => {
  const [tasks, setTasks] = useState(["Do laundry", "Go to gym", "Walk dog"]);

  return (
    <View style={{ flex: 1, marginTop: 50 }}>
      <ToDoList tasks={tasks} />
    </View>
  );
};

export default App;
