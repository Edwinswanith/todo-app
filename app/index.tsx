
import { FlatList, Keyboard, Pressable, SafeAreaView, Text, View } from "react-native";
import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button, ButtonText } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { MaterialIcons } from "@expo/vector-icons";

type Todo = {
  id: string;
  task: string;
  completed: boolean;
};

const App = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [task, setTask] = useState("");

  const addTodo = () => {
    if (task.trim().length > 0) {
      setTodos([
        ...todos,
        { id: Date.now().toString(), task, completed: false },
      ]);
      setTask("");
      Keyboard.dismiss();
    }
  };

  const toggleCompletion = (id: string) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id: string) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#F5F5F5" }}>
      <View style={{ padding: 20 }}>
        <Text
          style={{
            fontSize: 24,
            fontWeight: "bold",
            marginBottom: 20,
            color: "#333",
          }}
        >
          Advanced To-Do
        </Text>
        <View style={{ flexDirection: "row", marginBottom: 20 }}>
          <Input
            value={task}
            onChangeText={setTask}
            placeholder="Add a new task"
            style={{ flex: 1, marginRight: 10, backgroundColor: "white" }}
          />
          <Button onPress={addTodo} style={{ backgroundColor: "#007BFF" }}>
            <ButtonText>Add</ButtonText>
          </Button>
        </View>
        <FlatList
          data={todos}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                padding: 15,
                backgroundColor: "white",
                borderRadius: 8,
                marginBottom: 10,
                elevation: 2,
              }}
            >
              <Checkbox
                checked={item.completed}
                onPress={() => toggleCompletion(item.id)}
              />
              <Text
                style={{
                  flex: 1,
                  marginLeft: 15,
                  fontSize: 16,
                  textDecorationLine: item.completed ? "line-through" : "none",
                  color: item.completed ? "#999" : "#333",
                }}
              >
                {item.task}
              </Text>
              <Pressable onPress={() => deleteTodo(item.id)}>
                <MaterialIcons name="delete" size={24} color="#FF6347" />
              </Pressable>
            </View>
          )}
        />
      </View>
    </SafeAreaView>
  );
};

export default App;
