import { Injectable } from '@angular/core';
import { Itodo, ItodoRes } from '../models/todo';
import { Observable, of, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TodoService {
todoArr: Array<Itodo> = [
   {
    todoItem: 'Buy Groceries',
    todoId: '201'
  },
  {
    todoItem: 'Pay Electricity Bill',
    todoId: '202'
  },
  {
    todoItem: 'Go for Morning Walk',
    todoId: '203'
  },
  {
    todoItem: 'Book Train Tickets',
    todoId: '204'
  }
  ]

 editTodoSub$ : Subject<Itodo> = new Subject<Itodo>()
 

fetchTodos (): Observable<Itodo[]> {

  return of (this.todoArr)
}

  addTodo(todo : Itodo): Observable<ItodoRes<Itodo>>{
    this.todoArr.push(todo)
    let res = { 
     msg : `New todo item with id ${todo.todoId} created successfully`,
     data : todo

    }
    return of (res)
  }

  removeTodo(id:string):Observable<ItodoRes<Itodo>>{
    let GET_INDEX = this.todoArr.findIndex(t => t.todoId === id);
    let removeTodo = this.todoArr.splice(GET_INDEX, 1)
    return of ({
      msg : `The todo with id ${id} removed successfully !!!`,
      data: removeTodo[0]
    })
  }


 updateTodo(updatedTodo : Itodo): Observable<ItodoRes<Itodo>>{
    let GET_INDEX = this.todoArr.findIndex(t => t.todoId === updatedTodo.todoId)
    this.todoArr[GET_INDEX] = updatedTodo

    return of ({
      msg : `The todo item with id ${updatedTodo.todoId} is updated successfully !!!`,
      data : updatedTodo
    })
  }


  constructor() { }

}