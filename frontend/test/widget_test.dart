import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:todo_flutter/models/todo_model.dart';
import 'package:todo_flutter/screens/todo_list_screen.dart';
import 'package:todo_flutter/services/todo_api_service.dart';

class FakeTodoApiService extends TodoApiService {
  @override
  Future<List<TodoModel>> getTodoArray() async {
    return [];
  }
}

void main() {
  testWidgets('Task Space app displays its home screen', (
    WidgetTester tester,
  ) async {
    await tester.pumpWidget(
      MaterialApp(home: TodoListScreen(todoApiService: FakeTodoApiService())),
    );

    await tester.pump();

    expect(find.byType(Image), findsOneWidget);
    expect(find.text('Add Task'), findsOneWidget);

    await tester.pumpWidget(const SizedBox());
  });
}
