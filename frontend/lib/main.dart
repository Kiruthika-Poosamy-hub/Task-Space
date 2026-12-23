import 'package:flutter/material.dart';

import 'screens/todo_list_screen.dart';

import 'package:flutter_native_splash/flutter_native_splash.dart';

void main() async {
  // Keeps the native splash screen locked on screen
  WidgetsBinding widgetsBinding = WidgetsFlutterBinding.ensureInitialized();
  FlutterNativeSplash.preserve(widgetsBinding: widgetsBinding);

  // Set your timer here (e.g., 3 seconds)
  await Future.delayed(const Duration(seconds: 2));

  // Removes the splash screen and reveals the app
  FlutterNativeSplash.remove();

  runApp(const TaskSpaceApp()); // This launches your root widget
}

class TaskSpaceApp extends StatelessWidget {
  const TaskSpaceApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Task Space',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        colorScheme: ColorScheme.fromSeed(seedColor: Colors.indigo),
        useMaterial3: true,
      ),
      home: TodoListScreen(),
    );
  }
}
